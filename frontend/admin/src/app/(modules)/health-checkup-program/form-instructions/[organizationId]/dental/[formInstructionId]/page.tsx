'use client';

// Libraries
import { useState, useEffect } from 'react';
import { useFormik } from 'formik';
import { useRouter, useParams } from 'next/navigation';
import Typography from '@mui/material/Typography';
import Stack from '@mui/material/Stack';
import Box from '@mui/material/Box';
import Grid from '@mui/material/Grid';
import _find from 'lodash/find';

// Common Components
import Button from '@/components/Button';
import SingleButton from '@/components/CheckBox/singleButton';
import RadioGroupButtons from '@/components/RadioButton/groupButtons';
import TextFormatter from '@/components/TextFormatter';
import { Form, StatusSectionStyled } from '@/styles/common';
import LoadingScreen from '@/components/Loader';

// Utils
import { modulesAccess } from '@/utils/allowRoles';
import withRole from '@/utils/withRole';
import {
  BUTTON_TYPE,
  BUTTON_VARIANT_TYPE,
  EMPTY_STRING,
  NULL,
} from '@common/constants/defaults';
import Meta from '@/utils/meta';
import { formInstructionsDental } from '@/utils/breadcrumbList';
import { useErrorToast, useServerToast } from '@/utils/serverError';
import { useBreadcrumb } from '@/utils/useBreadcrumb';
import { healthCheckupProgramCheckList } from '@common/mocks/healthCheckupProgram';

// Redux
import { useDispatch, useSelector, RootState } from '@/redux/store';
import { setOrganizationDetails } from '@/redux/slices/commonSlice';
import { setFormInstructionsListRefetch } from '@/redux/slices/healthCheckupProgramSlice';

// API
import { useApiQueries } from '@/api';

const Dental = () => {
  const params = useParams<{
    organizationId: string;
    formInstructionId: string;
  }>();
  const organizationId = params?.organizationId
    ? parseInt(params?.organizationId)
    : NULL;
  const formInstructionId = params?.formInstructionId
    ? parseInt(params?.formInstructionId)
    : NULL;

  const { getOneQuery, addUpdateQuery } = useApiQueries();
  const dispatch = useDispatch();
  const { tableFilter } = useSelector(
    (state: RootState) => state.commonReducer
  );
  const { organizationDetails } = useSelector(
    (state: RootState) => state.commonReducer
  );

  useBreadcrumb('Form Instructions', formInstructionsDental);
  const router = useRouter();
  const serverErrorToast = useServerToast();
  const successToast = useErrorToast('success');
  const errorToast = useErrorToast('error');

  const [loading, setLoading] = useState(false);
  const [buttonLoading, setButtonLoading] = useState(false);
  const [initialValues] = useState({
    coverPageText: EMPTY_STRING,
    dentures: false,
    yearlyVisits:
      healthCheckupProgramCheckList?.formInstructions?.yearlyVisits[0],
  });

  const setDefaultValue = async () => {
    setLoading(true);
    try {
      const response: any = await getOneQuery(
        '/health-checkup/form-instructions/get-one',
        {
          id: formInstructionId,
          company_id: organizationId,
          form_type: 'Dentist',
        }
      );
      if (response?.data?.success) {
        formik.setFieldValue(
          'coverPageText',
          response?.data?.data?.dentists_text || EMPTY_STRING
        );
        formik.setFieldValue(
          'dentures',
          response?.data?.data?.dentures ? true : false
        );
        formik.setFieldValue(
          'yearlyVisits',
          _find(healthCheckupProgramCheckList?.formInstructions?.yearlyVisits, {
            value: response?.data?.data?.yearly_opts,
          }) || healthCheckupProgramCheckList?.formInstructions?.yearlyVisits[0]
        );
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
    if (!organizationId || !formInstructionId) {
      setLoading(true);
      return errorToast('Organization and form instruction id is required.');
    }
    setDefaultValue();
    dispatch(setOrganizationDetails(organizationId, getOneQuery));
  }, []);

  const formik = useFormik({
    initialValues,
    onSubmit: async (values) => {
      setButtonLoading(true);
      try {
        const response: any = await addUpdateQuery(
          '/health-checkup/form-instructions/update',
          {
            id: formInstructionId,
            company_id: organizationId,
            dentists_text: values?.coverPageText,
            dentures: values?.dentures ? 1 : 0,
            yearly_opts: values?.yearlyVisits?.value,
          },
          'put'
        );
        if (response?.data?.success) {
          successToast(
            'Dental form customization has been saved successfully.'
          );
          dispatch(setFormInstructionsListRefetch(true));
          return router.push(
            `/health-checkup-program/form-instructions${
              tableFilter?.formInstructions || EMPTY_STRING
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
      <Meta title='Form Instructions' description='' />
      <Form onSubmit={formik.handleSubmit} noValidate>
        <Grid container alignItems='center' spacing={2} marginBottom={2.5}>
          <Grid size={{ xs: 12, sm: 12, md: 4, lg: 4 }}>
            <Typography variant='h2'>Form Customization</Typography>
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
                text='Save'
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
                    `/health-checkup-program/form-instructions${
                      tableFilter?.formInstructions || EMPTY_STRING
                    }`
                  )
                }
                width={85}
              />
            </Box>
          </Grid>
        </Grid>
        <Stack direction='row' spacing={2} marginBottom={2.5}>
          <Box minWidth={115}>
            <Typography
              fontSize={18}
              color='var(--color-button-background-alt)'
            >
              Organization :
            </Typography>
          </Box>
          <Box width='100%'>
            <Typography fontSize={18}>
              {organizationDetails?.company_name}
            </Typography>
          </Box>
        </Stack>
        <Box maxWidth={{ lg: '90%', xl: '80%' }}>
          <TextFormatter
            formik={formik}
            name='coverPageText'
            label='Cover Page Text'
            marginBottom={3}
          />
          <SingleButton
            title='Please check to enable the PDF forms to display the checkbox for dentures.'
            checked={formik?.values?.dentures}
            onClick={() =>
              formik.setFieldValue('dentures', !formik?.values?.dentures)
            }
            marginBottom={2}
          />
          <RadioGroupButtons
            label='Please select the number of yearly visits you would like to verify from the dentist'
            list={healthCheckupProgramCheckList?.formInstructions?.yearlyVisits}
            checked={formik?.values?.yearlyVisits}
            onClick={(value: any) =>
              formik.setFieldValue('yearlyVisits', value)
            }
            marginBottom={2}
          />
        </Box>
      </Form>
    </Box>
  );
};

export default withRole(
  Dental,
  modulesAccess?.healthCheckupProgram?.formInstructions?.dental
);
