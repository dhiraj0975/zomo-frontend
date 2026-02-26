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
import { standardsCareAdd } from '@/utils/breadcrumbList';
import { getUpdatedFields } from '@common/helpers/defaults';

// Utils
import { modulesAccess } from '@/utils/allowRoles';
import withRole from '@/utils/withRole';
import {
  BUTTON_TYPE,
  BUTTON_VARIANT_TYPE,
  EMPTY_STRING,
  EMPTY_FIELD,
  NO_CHANGES_FOUND,
  UNDEFINED,
  NULL,
} from '@common/constants/defaults';
import Meta from '@/utils/meta';
import { useServerToast, useErrorToast } from '@/utils/serverError';
import { useBreadcrumb } from '@/utils/useBreadcrumb';

// Redux
import { useDispatch, useSelector, RootState } from '@/redux/store';
import { setBreadcrumb } from '@/redux/slices/commonSlice';
import { setStandardsCareListRefetch } from '@/redux/slices/diseaseManagementSlice';

// API
import { useApiQueries } from '@/api';

const AddStandardCare = () => {
  const params = useParams<{ diseaseId: string; id: string[] }>();
  const diseaseId = params?.diseaseId ? parseInt(params.diseaseId) : NULL;
  const standardsCareId = params?.id?.[0] ? parseInt(params.id[0]) : NULL;

  const { tableFilter } = useSelector(
    (state: RootState) => state.commonReducer
  );

  const { getOneQuery, addUpdateQuery } = useApiQueries();

  const dispatch = useDispatch();
  const router = useRouter();
  const serverErrorToast = useServerToast();
  const errorToast = useErrorToast('error');
  const successToast = useErrorToast('success');

  const [loading, setLoading] = useState(false);
  const [buttonLoading, setButtonLoading] = useState(false);
  const [diseaseName, setDiseaseName] = useState<string>(EMPTY_FIELD);
  const [initialValues, setInitialValues] = useState<any>({
    standardCare: NULL,
    description: EMPTY_STRING,
  });

  useBreadcrumb(
    'Disease Management',
    standardsCareAdd(
      diseaseId,
      `${diseaseName}`,
      standardsCareId ? 'Edit Standards of Care' : 'Add Standards of Care'
    )
  );

  const setDefaultValue = async () => {
    setLoading(true);
    try {
      const response: any = await getOneQuery(
        '/disease-management/standard-care/get-one',
        {
          id: standardsCareId,
        }
      );
      if (response?.data?.success) {
        const newInitialValues = {
          standardCare: response?.data?.data?.title || EMPTY_STRING,
          description: response?.data?.data?.desc || EMPTY_STRING,
        };
        setInitialValues(newInitialValues);
        setDiseaseName(response?.data?.data?.disease?.title || EMPTY_STRING);
        dispatch(
          setBreadcrumb({
            title: 'Disease Management',
            list: standardsCareAdd(
              diseaseId,
              `${response?.data?.data?.disease?.title || EMPTY_FIELD}`,
              standardsCareId
                ? 'Edit Standards of Care'
                : 'Add Standards of Care'
            ),
          })
        );
        return setLoading(false);
      }
      setLoading(false);
      serverErrorToast(response);
    } catch (error) {
      setLoading(false);
      return serverErrorToast(error);
    }
  };

  useEffect(() => {
    if (!diseaseId) {
      setLoading(true);
      return errorToast('Disease id is required.');
    }
    if (standardsCareId) setDefaultValue();
  }, []);

  const validationSchema = Yup.object().shape({
    standardCare: Yup.string().required('Standard of care is required.'),
    description: Yup.string().required('Description is required.'),
  });

  const formik = useFormik({
    initialValues,
    validationSchema,
    enableReinitialize: standardsCareId ? true : false,
    onSubmit: async (values) => {
      const updatedFields = getUpdatedFields(initialValues, values);
      if (_isEmpty(updatedFields)) return errorToast(NO_CHANGES_FOUND);
      setButtonLoading(true);
      try {
        const response: any = await addUpdateQuery(
          standardsCareId
            ? '/disease-management/standard-care/update'
            : '/disease-management/standard-care/create',
          {
            id: standardsCareId ? standardsCareId : UNDEFINED,
            disease_id: diseaseId,
            title: updatedFields?.standardCare,
            desc: updatedFields?.description,
          },
          standardsCareId ? 'put' : UNDEFINED
        );
        if (response?.data?.success) {
          successToast(
            standardsCareId
              ? 'Standards care has been updated successfully.'
              : 'Standards care has been created successfully.'
          );
          dispatch(setStandardsCareListRefetch(true));
          return router.push(
            `/disease-management/diseases/${diseaseId}/standards-care${
              tableFilter?.standardsCare || EMPTY_STRING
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
          standardsCareId ? 'Edit Standards of Care' : 'Add Standards of Care'
        }
        description=''
      />
      <Form onSubmit={formik.handleSubmit} noValidate>
        <Grid container alignItems='center' spacing={2} marginBottom={2.5}>
          <Grid size={{ xs: 12, sm: 12, md: 4, lg: 4 }}>
            <Typography variant='h2'>
              {standardsCareId ? 'Edit' : 'Add'} Standards of Care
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
              text={standardsCareId ? 'Update' : 'Create'}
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
                  `/disease-management/diseases/${diseaseId}/standards-care${
                    tableFilter?.standardsCare || EMPTY_STRING
                  }`
                )
              }
              width={85}
            />
          </Grid>
        </Grid>
        <Typography fontSize={18} marginBottom={2.5}>
          Disease Type :
          <Typography
            variant='caption'
            fontSize={18}
            marginLeft={0.625}
            color='var(--color-button-background-alt)'
          >
            {diseaseName}
          </Typography>
        </Typography>
        <Box maxWidth={{ lg: '90%', xl: '80%' }}>
          <Input
            formik={formik}
            type='text'
            name='standardCare'
            label='Standard of Care'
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
  AddStandardCare,
  modulesAccess?.diseaseManagement?.diseases?.standardsCare?.add
);
