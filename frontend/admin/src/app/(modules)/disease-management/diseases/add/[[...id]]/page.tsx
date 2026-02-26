'use client';

// Libraries
import * as Yup from 'yup';
import { useState, useEffect } from 'react';
import { useFormik } from 'formik';
import { useRouter, useParams } from 'next/navigation';
import Typography from '@mui/material/Typography';
import Box from '@mui/material/Box';
import Grid from '@mui/material/Grid';
import _size from 'lodash/size';
import _isEmpty from 'lodash/isEmpty';

// Common Components
import Input from '@/components/Input';
import TextFormatter from '@/components/TextFormatter';
import Button from '@/components/Button';
import { Form, StatusSectionStyled } from '@/styles/common';
import LoadingScreen from '@/components/Loader';

// Utils
import { modulesAccess } from '@/utils/allowRoles';
import withRole from '@/utils/withRole';
import {
  BUTTON_TYPE,
  BUTTON_VARIANT_TYPE,
  EMPTY_STRING,
  NO_CHANGES_FOUND,
  UNDEFINED,
  NULL,
} from '@common/constants/defaults';
import Meta from '@/utils/meta';
import { diseasesAdd } from '@/utils/breadcrumbList';
import { useServerToast, useErrorToast } from '@/utils/serverError';
import { useBreadcrumb } from '@/utils/useBreadcrumb';
import { getUpdatedFields } from '@common/helpers/defaults';

// Redux
import { useDispatch, useSelector, RootState } from '@/redux/store';
import {
  setDiseasesListRefetch,
  setChangeDiseasesOrderListRefetch,
} from '@/redux/slices/diseaseManagementSlice';

// API
import { useApiQueries } from '@/api';

const AddDisease = () => {
  const params = useParams<{ id: string[] }>();
  const diseaseId = params?.id?.[0] ? parseInt(params.id[0]) : NULL;

  const { getOneQuery, addUpdateQuery } = useApiQueries();
  const dispatch = useDispatch();
  const { tableFilter } = useSelector(
    (state: RootState) => state.commonReducer
  );

  useBreadcrumb(
    'Disease Management',
    diseasesAdd(diseaseId ? 'Edit Disease' : 'Add Disease')
  );
  const router = useRouter();
  const serverErrorToast = useServerToast();
  const successToast = useErrorToast('success');
  const errorToast = useErrorToast('error');

  const [loading, setLoading] = useState(false);
  const [buttonLoading, setButtonLoading] = useState(false);
  const [initialValues, setInitialValues] = useState({
    diseaseName: EMPTY_STRING,
    description: EMPTY_STRING,
  });

  const setDefaultValue = async () => {
    setLoading(true);
    try {
      const response: any = await getOneQuery(
        '/disease-management/diseases/get-one',
        {
          id: diseaseId,
        }
      );
      if (response?.data?.success) {
        const newInitialValues = {
          diseaseName: response?.data?.data?.title || EMPTY_STRING,
          description: response?.data?.data?.desc || EMPTY_STRING,
        };
        setInitialValues(newInitialValues);
        return setLoading(false);
      }
      serverErrorToast(response);
    } catch (error) {
      setLoading(false);
      return serverErrorToast(error);
    }
  };

  useEffect(() => {
    if (diseaseId) setDefaultValue();
  }, []);

  const validationSchema = Yup.object().shape({
    diseaseName: Yup.string().required('Disease name is required.'),
    description: Yup.string().required('Description is required.'),
  });

  const formik = useFormik({
    initialValues,
    validationSchema,
    enableReinitialize: diseaseId ? true : false,
    onSubmit: async (values) => {
      const updatedFields = getUpdatedFields(initialValues, values);
      if (_isEmpty(updatedFields)) return errorToast(NO_CHANGES_FOUND);
      setButtonLoading(true);
      try {
        const response: any = await addUpdateQuery(
          diseaseId
            ? '/disease-management/diseases/update'
            : '/disease-management/diseases/create',
          {
            id: diseaseId ? diseaseId : UNDEFINED,
            title: updatedFields?.diseaseName,
            desc: updatedFields?.description,
          },
          diseaseId ? 'put' : UNDEFINED
        );
        if (response?.data?.success) {
          successToast(
            diseaseId
              ? 'Disease has been updated successfully.'
              : 'Disease has been created successfully.'
          );
          dispatch(setDiseasesListRefetch(true));
          dispatch(setChangeDiseasesOrderListRefetch(true));
          return router.push(
            `/disease-management/diseases${
              tableFilter?.diseases || EMPTY_STRING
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
      <Meta title={diseaseId ? 'Edit Disease' : 'Add Disease'} description='' />
      <Form onSubmit={formik.handleSubmit} noValidate>
        <Grid container alignItems='center' spacing={2} marginBottom={2.5}>
          <Grid size={{ xs: 12, sm: 12, md: 4, lg: 4 }}>
            <Typography variant='h2'>
              {diseaseId ? 'Edit' : 'Add'} Disease
            </Typography>
          </Grid>
          <Grid
            size={{ xs: 12, sm: 12, md: 8, lg: 8 }}
            gap={1.3}
            sx={StatusSectionStyled}
          >
            <Button
              type={BUTTON_TYPE.SUBMIT}
              variant={BUTTON_VARIANT_TYPE.CONTAINED}
              text={diseaseId ? 'Update' : 'Create'}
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
                  `/disease-management/diseases${
                    tableFilter?.diseases || EMPTY_STRING
                  }`
                )
              }
              width={85}
            />
          </Grid>
        </Grid>
        <Box maxWidth={{ lg: '90%', xl: '80%' }}>
          <Input
            formik={formik}
            type='text'
            name='diseaseName'
            label='Disease Name'
            marginBottom={15}
            required
          />
          <TextFormatter
            formik={formik}
            name='description'
            label='Description'
            required
          />
        </Box>
      </Form>
    </Box>
  );
};

export default withRole(
  AddDisease,
  modulesAccess?.diseaseManagement?.diseases?.add
);
