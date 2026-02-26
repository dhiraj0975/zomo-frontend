'use client';

// Libraries
import * as Yup from 'yup';
import { useState } from 'react';
import { useFormik } from 'formik';
import Box from '@mui/material/Box';
import Grid from '@mui/material/Grid';
import Typography from '@mui/material/Typography';
import _size from 'lodash/size';

// Common Components
import SelectBox from '@/components/SelectBox';
import Button from '@/components/Button';
import { Form, StatusSectionStyled } from '@/styles/common';

// Utils
import { modulesAccess } from '@/utils/allowRoles';
import withRole from '@/utils/withRole';
import {
  BUTTON_TYPE,
  BUTTON_VARIANT_TYPE,
  EMPTY_ARRAY,
  NULL,
} from '@common/constants/defaults';
import Meta from '@/utils/meta';
import { emotionalWellBeingCopy } from '@/utils/breadcrumbList';
import { useServerToast, useErrorToast } from '@/utils/serverError';
import { useBreadcrumb } from '@/utils/useBreadcrumb';

// Redux
import { useDispatch } from '@/redux/store';
import { setOrganizationsList } from '@/redux/slices/commonSlice';

// API
import { useApiQueries } from '@/api';

const CopyData = () => {
  const { getListQuery, addUpdateQuery } = useApiQueries();

  useBreadcrumb('Emotional Assessments', emotionalWellBeingCopy);
  const dispatch = useDispatch();
  const serverErrorToast = useServerToast();
  const successToast = useErrorToast('success');

  const [loading, setLoading] = useState(false);
  const [fromOrganizationsListLoading, setFromOrganizationsListLoading] =
    useState(false);
  const [toOrganizationsListLoading, setToOrganizationsListLoading] =
    useState(false);
  const [fromOrganizationsList, setFromOrganizationsList] =
    useState(EMPTY_ARRAY);
  const [toOrganizationsList, setToOrganizationsList] = useState(EMPTY_ARRAY);
  const [initialValues] = useState<any>({
    fromOrganization: NULL,
    toOrganization: NULL,
  });

  const getFromOrganizations = async () => {
    setFromOrganizationsListLoading(true);
    try {
      const response: any = await getListQuery(
        '/organization/assessment-copy',
        {
          is_emo_health_asssessments: 1,
        }
      );
      if (response?.data?.success) {
        setFromOrganizationsList(response?.data?.data);
        return setFromOrganizationsListLoading(false);
      }
      setFromOrganizationsListLoading(false);
      serverErrorToast(response);
    } catch (error) {
      setFromOrganizationsListLoading(false);
      return serverErrorToast(error);
    }
  };

  const getToOrganizations = async () => {
    setToOrganizationsListLoading(true);
    try {
      const response: any = await getListQuery('/organization/assessment-copy');
      if (response?.data?.success) {
        setToOrganizationsList(response?.data?.data);
        return setToOrganizationsListLoading(false);
      }
      setToOrganizationsListLoading(false);
      serverErrorToast(response);
    } catch (error) {
      setToOrganizationsListLoading(false);
      return serverErrorToast(error);
    }
  };

  const validationSchema = Yup.object().shape({
    fromOrganization: Yup.object().required('From organization is required.'),
    toOrganization: Yup.object().required('To organization is required.'),
  });

  const formik = useFormik({
    initialValues,
    validationSchema,
    onSubmit: async (values) => {
      setLoading(true);
      try {
        const response: any = await addUpdateQuery(
          '/health-assessment/settings/copy',
          {
            from_org: values?.fromOrganization?.id,
            to_org: values?.toOrganization?.id,
          }
        );
        if (response?.data?.success) {
          formik.resetForm();
          successToast(
            'Emotional health assessment has been copied successfully.'
          );
          return setLoading(false);
        }
        setLoading(false);
        serverErrorToast(response);
      } catch (error) {
        setLoading(false);
        return serverErrorToast(error);
      }
    },
  });

  return (
    <Box>
      <Meta title='Emotional Assessments' description='' />
      <Form onSubmit={formik.handleSubmit} noValidate>
        <Grid container alignItems='center' spacing={2} marginBottom={2.5}>
          <Grid size={{ xs: 12, sm: 12, md: 6, lg: 6 }}>
            <Typography variant='h2'>EHA Copy</Typography>
          </Grid>
          <Grid
            size={{ xs: 12, sm: 12, md: 6, lg: 6 }}
            gap={1.3}
            sx={StatusSectionStyled}
          >
            <Button
              type={BUTTON_TYPE.SUBMIT}
              variant={BUTTON_VARIANT_TYPE.CONTAINED}
              text='Copy'
              backgroundColor='var(--color-button-background-alt)'
              borderColor='var(--color-button-background-alt)'
              loading={loading}
              width={75}
            />
          </Grid>
        </Grid>
        <Box maxWidth={{ lg: '90%', xl: '80%' }}>
          <SelectBox
            list={fromOrganizationsList}
            formik={formik}
            name='fromOrganization'
            label='From Organization'
            placeHolder='-Select Organization-'
            onDropdownOpen={getFromOrganizations}
            optionKey='company_name'
            loading={fromOrganizationsListLoading}
            marginBottom={15}
            required
          />
          <SelectBox
            list={toOrganizationsList}
            formik={formik}
            name='toOrganization'
            label='To Organization'
            placeHolder='-Select Organization-'
            onDropdownOpen={getToOrganizations}
            optionKey='company_name'
            loading={toOrganizationsListLoading}
            required
          />
        </Box>
      </Form>
    </Box>
  );
};

export default withRole(CopyData, modulesAccess?.hra?.eha?.copy);
