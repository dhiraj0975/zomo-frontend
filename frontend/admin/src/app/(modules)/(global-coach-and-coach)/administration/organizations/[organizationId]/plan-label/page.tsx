'use client';

// Libraries
import * as Yup from 'yup';
import { useEffect, useState } from 'react';
import { useFormik } from 'formik';
import { useRouter, useParams } from 'next/navigation';
import Box from '@mui/material/Box';
import Grid from '@mui/material/Grid';
import Typography from '@mui/material/Typography';
import _size from 'lodash/size';
import _find from 'lodash/find';
import _includes from 'lodash/includes';
import _isEmpty from 'lodash/isEmpty';

// Common Components
import Input from '@/components/Input';
import { StatusSectionStyled } from '@/styles/common';
import LoadingScreen from '@/components/Loader';
import Button from '@/components/Button';
import { Form } from '@/styles/common';

// Utils
import ROLE from '@common/constants/roles';
import { modulesAccess } from '@/utils/allowRoles';
import withRole from '@/utils/withRole';
import {
  BUTTON_TYPE,
  BUTTON_VARIANT_TYPE,
  NO_CHANGES_FOUND,
  EMPTY_STRING,
  NULL,
  UNDEFINED,
} from '@common/constants/defaults';
import Meta from '@/utils/meta';
import { getUpdatedFields } from '@common/helpers/defaults';
import { planLabelEdit } from '@/utils/breadcrumbList';
import { useServerToast, useErrorToast } from '@/utils/serverError';
import { useBreadcrumb } from '@/utils/useBreadcrumb';

// Hook
import useAuth from '@/contexts/useAuth';

// Redux
import { useSelector, RootState } from '@/redux/store';

// API
import { useApiQueries } from '@/api';

const PlanLabel = () => {
  const params = useParams<{ organizationId: string }>();
  const organizationId = params?.organizationId
    ? parseInt(params.organizationId)
    : NULL;

  const { getOneQuery, addUpdateQuery } = useApiQueries();
  const { userRole }: any = useAuth();
  const { tableFilter } = useSelector(
    (state: RootState) => state.commonReducer
  );

  const isCoach = _includes([ROLE.COACH], userRole);
  useBreadcrumb('Organization', planLabelEdit(isCoach));

  const router = useRouter();
  const serverErrorToast = useServerToast();
  const successToast = useErrorToast('success');
  const errorToast = useErrorToast('error');

  const [loading, setLoading] = useState(false);
  const [buttonLoading, setButtonLoading] = useState(false);
  const [initialValues, setInitialValues] = useState<any>({
    completionText: EMPTY_STRING,
    requiredLabel: EMPTY_STRING,
    optionalLabel: EMPTY_STRING,
    incompleteLabel: EMPTY_STRING,
    planText: EMPTY_STRING,
  });

  const setDefaultValue = async () => {
    setLoading(true);
    try {
      const response: any = await getOneQuery('/company/meta/get-one', {
        org_id: organizationId,
      });
      if (response?.data?.success) {
        const planLabel = response?.data?.data?.plan_label
          ? JSON.parse(response?.data?.data?.plan_label)
          : UNDEFINED;
        const newInitialValues = {
          completionText: planLabel?.completion,
          requiredLabel: planLabel?.required,
          optionalLabel: planLabel?.optional,
          incompleteLabel: planLabel?.incomplete,
          planText: planLabel?.plantext,
        };
        setInitialValues(newInitialValues);
        setLoading(false);
        return;
      }
      serverErrorToast(response);
    } catch (error) {
      setLoading(false);
      return serverErrorToast(error);
    }
  };

  useEffect(() => {
    if (!organizationId) {
      setLoading(true);
      return errorToast('Organization id is required.');
    }
    setDefaultValue();
  }, []);

  const formik = useFormik({
    initialValues,
    enableReinitialize: true,
    onSubmit: async (values) => {
      const updatedFields = getUpdatedFields(initialValues, values);
      if (_isEmpty(updatedFields)) return errorToast(NO_CHANGES_FOUND);
      setButtonLoading(true);
      try {
        const response: any = await addUpdateQuery(
          '/company/meta/update',
          {
            org_id: organizationId,
            completion: values?.completionText,
            required: values?.requiredLabel,
            optional: values?.optionalLabel,
            incomplete: values?.incompleteLabel,
            plantext: values?.planText,
          },
          'put'
        );
        if (response?.data?.success) {
          successToast('Plan label has been updated successfully.');
          router.push(
            `/administration/organizations${
              tableFilter?.organizations || EMPTY_STRING
            }`
          );
          return setButtonLoading(false);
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
      <Meta title='Organization' description='' />
      <Form onSubmit={formik.handleSubmit} noValidate>
        <Grid container alignItems='center' spacing={2} marginBottom={2.5}>
          <Grid size={{ xs: 12, sm: 12, md: 4, lg: 4 }}>
            <Typography variant='h2'>Edit Plan Label</Typography>
          </Grid>
          <Grid
            size={{ xs: 12, sm: 12, md: 8, lg: 8 }}
            gap={1.3}
            sx={StatusSectionStyled}
          >
            <Box>
              <Button
                type={BUTTON_TYPE.SUBMIT}
                variant={BUTTON_VARIANT_TYPE.CONTAINED}
                text='Update'
                backgroundColor='var(--color-button-background-alt)'
                borderColor='var(--color-button-background-alt)'
                loading={buttonLoading}
                width={85}
              />
            </Box>
            <Box>
              <Button
                variant={BUTTON_VARIANT_TYPE.CONTAINED}
                text='Cancel'
                backgroundColor='var(--color-button-background-secondary)'
                textColor='var(--color-button-text-secondary)'
                borderColor='var(--color-button-background-secondary)'
                onClick={() =>
                  router.push(
                    `/administration/organizations${
                      tableFilter?.organizations || EMPTY_STRING
                    }`
                  )
                }
                width={85}
              />
            </Box>
          </Grid>
        </Grid>
        <Box maxWidth={{ lg: '90%', xl: '80%' }}>
          <Input
            formik={formik}
            type='text'
            name='completionText'
            label='Completion Text'
            marginBottom={15}
          />
          <Input
            formik={formik}
            type='text'
            name='requiredLabel'
            label='Required Label'
            marginBottom={15}
          />
          <Input
            formik={formik}
            type='text'
            name='optionalLabel'
            label='Optional Label'
            marginBottom={15}
          />
          <Input
            formik={formik}
            type='text'
            name='incompleteLabel'
            label='Incomplete Label'
            marginBottom={15}
          />
          <Input
            formik={formik}
            type='text'
            name='planText'
            label='Plan Text'
            note={`Max Characters : ${
              80 - _size(formik?.values?.planText)
            } / 80`}
            maxLength={80}
          />
        </Box>
      </Form>
    </Box>
  );
};

export default withRole(
  PlanLabel,
  modulesAccess?.globalCoachAndCoach?.administration?.organizations?.planLabel
);
