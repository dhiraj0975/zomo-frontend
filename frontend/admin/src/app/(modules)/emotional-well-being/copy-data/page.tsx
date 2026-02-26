'use client';

// Libraries
import * as Yup from 'yup';
import { useState } from 'react';
import { useFormik } from 'formik';
import Typography from '@mui/material/Typography';
import Box from '@mui/material/Box';
import Grid from '@mui/material/Grid';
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
  NULL,
} from '@common/constants/defaults';
import Meta from '@/utils/meta';
import { copyDataAdd } from '@/utils/breadcrumbList';
import { useServerToast, useErrorToast } from '@/utils/serverError';
import { useBreadcrumb } from '@/utils/useBreadcrumb';

// Redux
import { useDispatch, useSelector, RootState } from '@/redux/store';
import { setOrganizationsList } from '@/redux/slices/commonSlice';

// API
import { useApiQueries } from '@/api';

const CopyData = () => {
  const { getListQuery, addUpdateQuery } = useApiQueries();

  useBreadcrumb('Emotional Well-Being', copyDataAdd);
  const serverErrorToast = useServerToast();
  const successToast = useErrorToast('success');

  const dispatch = useDispatch();
  const { isLoading, organizationsList } = useSelector(
    (state: RootState) => state.commonReducer
  );

  const [loading, setLoading] = useState(false);
  const [initialValues] = useState<any>({
    fromOrganization: NULL,
    toOrganization: NULL,
  });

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
          '/emotional-wellbeing/copy-data',
          {
            from_organization: values?.fromOrganization?.id,
            to_organization: values?.toOrganization?.id,
          }
        );
        if (response?.data?.success) {
          formik.resetForm();
          successToast('Data has been copied successfully.');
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
      <Meta title='Emotional Well-Being' description='' />
      <Form onSubmit={formik.handleSubmit} noValidate>
        <Grid container alignItems='center' spacing={2} marginBottom={2.5}>
          <Grid size={{ xs: 12, sm: 12, md: 6, lg: 6 }}>
            <Typography variant='h2'>Copy data</Typography>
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
            list={organizationsList}
            formik={formik}
            name='fromOrganization'
            label='From Organization'
            placeHolder='-Select Organization-'
            onDropdownOpen={() => dispatch(setOrganizationsList(getListQuery))}
            optionKey='company_name'
            loading={isLoading === 'organizations'}
            marginBottom={15}
            required
          />
          <SelectBox
            list={organizationsList}
            formik={formik}
            name='toOrganization'
            label='To Organization'
            placeHolder='-Select Organization-'
            onDropdownOpen={() => dispatch(setOrganizationsList(getListQuery))}
            optionKey='company_name'
            loading={isLoading === 'organizations'}
            required
          />
        </Box>
      </Form>
    </Box>
  );
};

export default withRole(CopyData, modulesAccess?.emotionalWellBeing?.copyData);
