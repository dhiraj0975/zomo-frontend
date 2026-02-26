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
import _find from 'lodash/find';
import _isEmpty from 'lodash/isEmpty';

// Common Components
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
  EMPTY_STRING,
  NO_CHANGES_FOUND,
  UNDEFINED,
  NULL,
} from '@common/constants/defaults';
import Meta from '@/utils/meta';
import { insurancePlansAdd } from '@/utils/breadcrumbList';
import { useServerToast, useErrorToast } from '@/utils/serverError';
import { useBreadcrumb } from '@/utils/useBreadcrumb';
import { getUpdatedFields } from '@common/helpers/defaults';

// Redux
import { useDispatch, useSelector, RootState } from '@/redux/store';
import { setOrganizationsList } from '@/redux/slices/commonSlice';
import { setInsurancePlansListRefetch } from '@/redux/slices/campaignSlice';

// API
import { useApiQueries } from '@/api';

const AddInsurancePlan = () => {
  const params = useParams<{ id: string[] }>();
  const insurancePlanId = params?.id?.[0] ? parseInt(params.id[0]) : NULL;

  const { getOneQuery, getListQuery, addUpdateQuery } = useApiQueries();

  useBreadcrumb(
    'Campaign',
    insurancePlansAdd(
      insurancePlanId ? 'Edit Insurance Plan' : 'Add Insurance Plan'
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
  const [initialValues, setInitialValues] = useState<any>({
    organization: NULL,
    insurancePlanName: EMPTY_STRING,
  });

  const setDefaultValue = async () => {
    setLoading(true);
    try {
      const response: any = await getOneQuery(
        '/incentive/insurance-plan/get-one',
        {
          id: insurancePlanId,
        }
      );
      if (response?.data?.success) {
        const newInitialValues = {
          insurancePlanName: response?.data?.data?.plan_name || EMPTY_STRING,
          organization: response?.data?.data?.company || NULL,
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
    if (insurancePlanId) setDefaultValue();
  }, []);

  const validationSchema = Yup.object().shape({
    organization: Yup.object().required('Organization is required.'),
    insurancePlanName: Yup.string().required(
      'Insurance plan name is required.'
    ),
  });

  const formik = useFormik({
    initialValues,
    validationSchema,
    enableReinitialize: insurancePlanId ? true : false,
    onSubmit: async (values) => {
      const updatedFields = getUpdatedFields(initialValues, values);
      if (_isEmpty(updatedFields)) return errorToast(NO_CHANGES_FOUND);
      setButtonLoading(true);
      try {
        const response: any = await addUpdateQuery(
          insurancePlanId
            ? '/incentive/insurance-plan/update'
            : '/incentive/insurance-plan/create',
          {
            id: insurancePlanId ? insurancePlanId : UNDEFINED,
            organization_id: values?.organization?.id,
            plan_name: updatedFields?.insurancePlanName,
          },
          insurancePlanId ? 'put' : UNDEFINED
        );
        if (response?.data?.success) {
          successToast(
            insurancePlanId
              ? 'Insurance plan has been updated successfully.'
              : 'Insurance plan has been created successfully.'
          );
          dispatch(setInsurancePlansListRefetch(true));
          return router.push(
            `/campaign/insurance-plan-list${
              tableFilter?.insurancePlans || EMPTY_STRING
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
        title={insurancePlanId ? 'Edit Insurance Plan' : 'Add Insurance Plan'}
        description=''
      />
      <Form onSubmit={formik.handleSubmit} noValidate>
        <Grid container alignItems='center' spacing={2} marginBottom={2.5}>
          <Grid size={{ xs: 12, sm: 12, md: 4, lg: 4 }}>
            <Typography variant='h2'>
              {insurancePlanId ? 'Edit' : 'Add'} Insurance Plan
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
              text={insurancePlanId ? 'Update' : 'Create'}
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
                  `/campaign/insurance-plan-list${
                    tableFilter?.insurancePlans || EMPTY_STRING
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
            name='organization'
            label='Organization'
            placeHolder='-Select Organization-'
            onDropdownOpen={() => dispatch(setOrganizationsList(getListQuery))}
            optionKey='company_name'
            loading={isLoading === 'organizations'}
            marginBottom={15}
            required
          />
          <Input
            formik={formik}
            type='text'
            name='insurancePlanName'
            label='Insurance Plan Name'
            required
          />
        </Box>
      </Form>
    </Box>
  );
};

export default withRole(
  AddInsurancePlan,
  modulesAccess?.campaign?.insurancePlanList?.add
);
