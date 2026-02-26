'use client';

// Libraries
import * as Yup from 'yup';
import { useState, useEffect } from 'react';
import { useFormik } from 'formik';
import { useRouter, useParams } from 'next/navigation';
import Typography from '@mui/material/Typography';
import Box from '@mui/material/Box';
import Grid from '@mui/material/Grid';
import Stack from '@mui/material/Stack';
import _size from 'lodash/size';
import _isEmpty from 'lodash/isEmpty';

// Common Components
import Switch from '@/components/Switch';
import Input from '@/components/Input';
import SelectBox from '@/components/SelectBox';
import Button from '@/components/Button';
import { Form, StatusSectionStyled } from '@/styles/common';
import LoadingScreen from '@/components/Loader';

// Utils
import { modulesAccess } from '@/utils/allowRoles';
import withRole from '@/utils/withRole';
import {
  BUTTON_TYPE,
  BUTTON_VARIANT_TYPE,
  NO_CHANGES_FOUND,
  EMPTY_STRING,
  UNDEFINED,
  NULL,
} from '@common/constants/defaults';
import Meta from '@/utils/meta';
import { vaccinationTypeViewAdd } from '@/utils/breadcrumbList';
import { useServerToast, useErrorToast } from '@/utils/serverError';
import { useBreadcrumb } from '@/utils/useBreadcrumb';
import { getUpdatedFields } from '@common/helpers/defaults';

// Redux
import { useDispatch, useSelector, RootState } from '@/redux/store';
import { setOrganizationsList } from '@/redux/slices/commonSlice';
import { setVaccinationTypesListRefetch } from '@/redux/slices/covid19Slice';

// API
import { useApiQueries } from '@/api';
import { endpoints } from '@/api/endpoints';

const AddVaccinationType = () => {
  const params = useParams<{ organizationId: string; id: string[] }>();
  const organizationId = params?.organizationId
    ? parseInt(params?.organizationId)
    : NULL;
  const vaccinationTypeId = params?.id?.[0] ? parseInt(params.id[0]) : NULL;

  const { getOneQuery, getListQuery, addUpdateQuery } = useApiQueries();

  useBreadcrumb(
    'Covid',
    vaccinationTypeViewAdd(
      organizationId,
      vaccinationTypeId ? 'Edit Vaccination Type' : 'Add Vaccination Type'
    )
  );
  const dispatch = useDispatch();
  const { isLoading, organizationsList, tableFilter } = useSelector(
    (state: RootState) => state.commonReducer
  );

  const router = useRouter();
  const serverErrorToast = useServerToast();
  const successToast = useErrorToast('success');
  const errorToast = useErrorToast('error');

  const [loading, setLoading] = useState(false);
  const [buttonLoading, setButtonLoading] = useState(false);
  const [status, setStatus] = useState(true);
  const [initialValues, setInitialValues] = useState<any>({
    organization: NULL,
    title: EMPTY_STRING,
  });

  const setDefaultOrganizationValue = async () => {
    setLoading(true);
    try {
      const response: any = await getOneQuery(
        endpoints?.organizations?.getOne,
        {
          id: organizationId,
        }
      );
      if (response?.data?.success) {
        const newInitialValues = {
          diseaseName: response?.data?.data?.title || EMPTY_STRING,
          description: response?.data?.data?.desc || EMPTY_STRING,
        };
        setInitialValues(newInitialValues);
        formik.setFieldValue('organization', response?.data?.data || NULL);
        return setLoading(false);
      }
      serverErrorToast(response);
    } catch (error) {
      setLoading(false);
      return serverErrorToast(error);
    }
  };

  const setDefaultValue = async () => {
    setLoading(true);
    try {
      const response: any = await getOneQuery(endpoints?.covid19?.getOne, {
        id: vaccinationTypeId,
      });
      if (response?.data?.success) {
        const newInitialValues = {
          organization: response?.data?.data?.company || NULL,
          title: response?.data?.data?.title || EMPTY_STRING,
        };
        setInitialValues(newInitialValues);
        setStatus(response?.data?.data?.status ? true : false);
        return setLoading(false);
      }
      serverErrorToast(response);
    } catch (error) {
      setLoading(false);
      return serverErrorToast(error);
    }
  };

  useEffect(() => {
    if (vaccinationTypeId) {
      setDefaultValue();
    } else {
      if (organizationId !== 0) setDefaultOrganizationValue();
    }
  }, []);

  const validationSchema = Yup.object().shape({
    title: Yup.string().required('Title is required.'),
  });

  const formik = useFormik({
    initialValues,
    validationSchema,
    enableReinitialize: vaccinationTypeId ? true : false,
    onSubmit: async (values) => {
      const updatedFields = getUpdatedFields(initialValues, values);
      if (_isEmpty(updatedFields)) return errorToast(NO_CHANGES_FOUND);
      setButtonLoading(true);
      try {
        const response: any = await addUpdateQuery(
          vaccinationTypeId
            ? endpoints?.covid19?.update
            : endpoints?.covid19?.create,
          {
            id: vaccinationTypeId ? vaccinationTypeId : UNDEFINED,
            org_id: organizationId,
            title: updatedFields?.title,
            status: status ? 1 : 0,
          },
          vaccinationTypeId ? 'put' : UNDEFINED
        );
        if (response?.data?.success) {
          successToast(
            vaccinationTypeId
              ? 'Vaccination type has been updated successfully.'
              : 'Vaccination type has been created successfully.'
          );
          dispatch(setVaccinationTypesListRefetch(true));
          return router.push(
            `/covid19/vaccination-type/${organizationId}/view${
              tableFilter?.vaccinationTypeView || EMPTY_STRING
            }`
          );
        }
        setButtonLoading(false);
        serverErrorToast(response);
      } catch (error) {
        setButtonLoading(false);
        return serverErrorToast(error);
      }
    },
  });

  if (loading) return <LoadingScreen />;

  return (
    <Box>
      <Meta
        title={
          vaccinationTypeId ? 'Edit Vaccination Type' : 'Add Vaccination Type'
        }
        description=''
      />
      <Form onSubmit={formik.handleSubmit} noValidate>
        <Grid container alignItems='center' spacing={2} marginBottom={2.5}>
          <Grid size={{ xs: 12, sm: 12, md: 4, lg: 4 }}>
            <Typography variant='h2'>
              {vaccinationTypeId ? 'Edit' : 'Add'} Vaccination Type
            </Typography>
          </Grid>
          <Grid
            size={{ xs: 12, sm: 12, md: 8, lg: 8 }}
            gap={1.3}
            sx={StatusSectionStyled}
          >
            {vaccinationTypeId && (
              <Stack
                direction='row'
                alignItems='center'
                spacing={1.3}
                className='cursor-pointer'
              >
                <Switch
                  defaultChecked={status}
                  onChange={() => setStatus(!status)}
                />
                <Typography color='var(--color-title)'>Status</Typography>
              </Stack>
            )}
            <Button
              type={BUTTON_TYPE.SUBMIT}
              variant={BUTTON_VARIANT_TYPE.CONTAINED}
              text={vaccinationTypeId ? 'Update' : 'Create'}
              backgroundColor='var(--color-button-background-alt)'
              borderColor='var(--color-button-background-alt)'
              loading={buttonLoading}
              width={85}
            />
            <Button
              variant={BUTTON_VARIANT_TYPE.CONTAINED}
              text='Cancel'
              backgroundColor='var(--color-button-background-secondary)'
              textColor='var(--color-button-text-secondary)'
              borderColor='var(--color-button-background-secondary)'
              onClick={() =>
                router.push(
                  `/covid19/vaccination-type/${organizationId}/view${
                    tableFilter?.vaccinationTypeView || EMPTY_STRING
                  }`
                )
              }
              width={85}
            />
          </Grid>
        </Grid>
        <Box maxWidth={{ lg: '90%', xl: '80%' }}>
          {organizationId !== 0 && (
            <SelectBox
              list={organizationsList}
              formik={formik}
              name='organization'
              label='Organization'
              placeHolder='-Select Organization-'
              onDropdownOpen={() =>
                dispatch(setOrganizationsList(getListQuery))
              }
              optionKey='company_name'
              loading={isLoading === 'organizations'}
              marginBottom={15}
              disabled
            />
          )}
          <Input
            formik={formik}
            type='text'
            name='title'
            label='Vaccination Type Title'
            required
          />
        </Box>
      </Form>
    </Box>
  );
};

export default withRole(AddVaccinationType, modulesAccess?.covid19?.view?.add);
