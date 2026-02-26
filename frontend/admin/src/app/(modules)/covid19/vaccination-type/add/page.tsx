'use client';

// Libraries
import * as Yup from 'yup';
import { useState } from 'react';
import { useFormik } from 'formik';
import { useRouter } from 'next/navigation';
import Typography from '@mui/material/Typography';
import Box from '@mui/material/Box';
import Grid from '@mui/material/Grid';
import _size from 'lodash/size';

// Common Components
import Input from '@/components/Input';
import SelectBox from '@/components/SelectBox';
import Button from '@/components/Button';
import { Form, StatusSectionStyled } from '@/styles/common';
import { vaccinationTypeAdd } from '@/utils/breadcrumbList';

// Utils
import { modulesAccess } from '@/utils/allowRoles';
import withRole from '@/utils/withRole';
import {
  BUTTON_TYPE,
  BUTTON_VARIANT_TYPE,
  EMPTY_STRING,
  EMPTY_ARRAY,
} from '@common/constants/defaults';
import Meta from '@/utils/meta';
import { useServerToast, useErrorToast } from '@/utils/serverError';
import { getMultipleSelectBoxIds } from '@common/helpers/defaults';
import { useBreadcrumb } from '@/utils/useBreadcrumb';

// Redux
import { useDispatch, useSelector, RootState } from '@/redux/store';
import { setOrganizationsList } from '@/redux/slices/commonSlice';
import { setCovid19ListRefetch } from '@/redux/slices/covid19Slice';

// API
import { useApiQueries } from '@/api';

const AddVaccinationType = () => {
  const { getListQuery, addUpdateQuery } = useApiQueries();

  useBreadcrumb('Covid', vaccinationTypeAdd);
  const dispatch = useDispatch();
  const { isLoading, organizationsList, tableFilter } = useSelector(
    (state: RootState) => state.commonReducer
  );

  const router = useRouter();
  const serverErrorToast = useServerToast();
  const successToast = useErrorToast('success');

  const [buttonLoading, setButtonLoading] = useState(false);
  const [initialValues] = useState<any>({
    organizations: EMPTY_ARRAY,
    title: EMPTY_STRING,
  });

  const validationSchema = Yup.object().shape({
    title: Yup.string().required('Title is required.'),
  });

  const formik = useFormik({
    initialValues,
    validationSchema,
    onSubmit: async (values) => {
      setButtonLoading(true);
      try {
        const response: any = await addUpdateQuery(
          '/covid/vaccination-type/create',
          {
            org_id: getMultipleSelectBoxIds(values?.organizations),
            title: values?.title,
          }
        );
        if (response?.data?.success) {
          successToast('Vaccination type has been created successfully.');
          dispatch(setCovid19ListRefetch(true));
          return router.push(
            `/covid19/vaccination-type${
              tableFilter?.vaccinationType || EMPTY_STRING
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

  return (
    <Box>
      <Meta title='Add Vaccination Type' description='' />
      <Form onSubmit={formik.handleSubmit} noValidate>
        <Grid container alignItems='center' spacing={2} marginBottom={2.5}>
          <Grid size={{ xs: 12, sm: 12, md: 4, lg: 4 }}>
            <Typography variant='h2'>Add Vaccination Type</Typography>
          </Grid>
          <Grid
            size={{ xs: 12, sm: 12, md: 8, lg: 8 }}
            gap={1.3}
            sx={StatusSectionStyled}
          >
            <Button
              type={BUTTON_TYPE.SUBMIT}
              variant={BUTTON_VARIANT_TYPE.CONTAINED}
              text='Create'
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
                  `/covid19/vaccination-type${
                    tableFilter?.vaccinationType || EMPTY_STRING
                  }`
                )
              }
              width={85}
            />
          </Grid>
        </Grid>
        <Box maxWidth={{ lg: '90%', xl: '80%' }}>
          <SelectBox
            list={organizationsList}
            formik={formik}
            name='organizations'
            label='Organizations'
            placeHolder='-Select Organizations-'
            onDropdownOpen={() => dispatch(setOrganizationsList(getListQuery))}
            optionKey='company_name'
            loading={isLoading === 'organizations'}
            marginBottom={15}
            multiple
          />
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

export default withRole(
  AddVaccinationType,
  modulesAccess?.covid19?.vaccinationType?.add
);
