'use client';

// Libraries
import { useState, useEffect } from 'react';
import { useFormik } from 'formik';
import { useRouter, useParams } from 'next/navigation';
import Typography from '@mui/material/Typography';
import Box from '@mui/material/Box';
import Grid from '@mui/material/Grid';
import _isEmpty from 'lodash/isEmpty';

// Common Components
import Input from '@/components/Input';
import FocusError from '@/components/FocusError';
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
} from '@common/constants/defaults';
import Meta from '@/utils/meta';
import { addSupportInfo } from '@/utils/breadcrumbList';
import { useServerToast, useErrorToast } from '@/utils/serverError';
import { useBreadcrumb } from '@/utils/useBreadcrumb';
import { getUpdatedFields } from '@common/helpers/defaults';

// Redux
import { useDispatch, useSelector, RootState } from '@/redux/store';
import {
  setOrganizationsList,
  setGlobalCoachOrganizationsList,
  setInterLinksList,
} from '@/redux/slices/commonSlice';
import { setActivitiesListRefetch } from '@/redux/slices/myPlanSlice';

// API
import { useApiQueries } from '@/api';

const SupportInfo = () => {
  const params: { organizationId: string } = useParams();
  const organizationId = !params?.organizationId
    ? 0
    : parseInt(params?.organizationId);

  const { getOneQuery, addUpdateQuery } = useApiQueries();
  const { tableFilter } = useSelector(
    (state: RootState) => state.commonReducer
  );

  useBreadcrumb('Support Info', addSupportInfo);

  const router = useRouter();
  const serverErrorToast = useServerToast();
  const successToast = useErrorToast('success');
  const errorToast = useErrorToast('error');

  const [loading, setLoading] = useState(false);
  const [buttonLoading, setButtonLoading] = useState(false);
  const [initialValues, setInitialValues] = useState<any>({
    programEligibility: EMPTY_STRING,
    supportTeamAuthorizedCreateUserAccounts: EMPTY_STRING,
    hrTeamDepartmentName: EMPTY_STRING,
    hrTeamDepartmentEmail: EMPTY_STRING,
    redirectToHrTeamConditions: EMPTY_STRING,
    spouseParticipationRequiredForIncentive: EMPTY_STRING,
    programDeadlineDate: EMPTY_STRING,
    silentDeadlineDate: EMPTY_STRING,
    acceptedPhysicianForms: EMPTY_STRING,
    supportTeamAuthorizedAwardPoints: EMPTY_STRING,
    other: EMPTY_STRING,
  });

  const setDefaultValue = async () => {
    setLoading(true);
    try {
      const response: any = await getOneQuery(
        '/company/company-support/get-one',
        {
          org_id: organizationId,
        }
      );
      if (response?.data?.success) {
        const newInitialValues = {
          programEligibility: response?.data?.data?.program_eligibility,
          supportTeamAuthorizedCreateUserAccounts:
            response?.data?.data?.support_team_authorized_create_user_accounts,
          hrTeamDepartmentName: response?.data?.data?.hr_team_department_name,
          hrTeamDepartmentEmail: response?.data?.data?.hr_team_department_email,
          redirectToHrTeamConditions:
            response?.data?.data?.redirect_to_hr_team_conditions,
          spouseParticipationRequiredForIncentive:
            response?.data?.data?.spouse_participation_required_for_incentive,
          programDeadlineDate: response?.data?.data?.program_deadline_date,
          silentDeadlineDate: response?.data?.data?.silent_deadline_date,
          acceptedPhysicianForms:
            response?.data?.data?.accepted_physician_forms,
          supportTeamAuthorizedAwardPoints:
            response?.data?.data?.support_team_authorized_award_points,
          other: response?.data?.data?.other,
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
          '/company/company-support/create',
          {
            id: organizationId ? organizationId : UNDEFINED,
            org_id: organizationId,
            program_eligibility: updatedFields?.programEligibility,
            support_team_authorized_create_user_accounts:
              updatedFields?.supportTeamAuthorizedCreateUserAccounts,
            hr_team_department_name: updatedFields?.hrTeamDepartmentName,
            hr_team_department_email: updatedFields?.hrTeamDepartmentEmail,
            redirect_to_hr_team_conditions:
              updatedFields?.redirectToHrTeamConditions,
            spouse_participation_required_for_incentive:
              updatedFields?.spouseParticipationRequiredForIncentive,
            program_deadline_date: updatedFields?.programDeadlineDate,
            silent_deadline_date: updatedFields?.silentDeadlineDate,
            accepted_physician_forms: updatedFields?.acceptedPhysicianForms,
            support_team_authorized_award_points:
              updatedFields?.supportTeamAuthorizedAwardPoints,
            other: updatedFields?.other,
          }
        );
        if (response?.data?.success) {
          successToast('Support info has been saved successfully.');
          return router.push(
            `/organizations${tableFilter?.organizations || EMPTY_STRING}`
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
      <Meta title='Support Info' description='' />
      <Form onSubmit={formik.handleSubmit} noValidate>
        <FocusError formik={formik} />
        <Grid container alignItems='center' spacing={2} marginBottom={2.5}>
          <Grid size={{ xs: 12, sm: 12, md: 4, lg: 4 }}>
            <Typography variant='h2'>Support Info</Typography>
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
                    `/organizations${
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
            type='textarea'
            name='programEligibility'
            label='PROGRAM ELIGIBILITY'
            maxRows={5}
            height={100}
            marginBottom={15}
            multiline
          />
          <Input
            formik={formik}
            type='textarea'
            name='supportTeamAuthorizedCreateUserAccounts'
            label='IS SUPPORT TEAM AUTHORIZED TO CREATE USER ACCOUNTS WITHOUT CONTACTING CEM?'
            maxRows={5}
            height={100}
            marginBottom={15}
            multiline
          />
          <Input
            formik={formik}
            type='textarea'
            name='hrTeamDepartmentName'
            label='HR TEAM DEPARTMENT NAME'
            maxRows={5}
            height={100}
            marginBottom={15}
            multiline
          />
          <Input
            formik={formik}
            type='textarea'
            name='hrTeamDepartmentEmail'
            label='HR TEAM DEPARTMENT EMAIL'
            maxRows={5}
            height={100}
            marginBottom={15}
            multiline
          />
          <Input
            formik={formik}
            type='textarea'
            name='redirectToHrTeamConditions'
            label='WHEN CAN PARTICIPANTS BE REDIRECTED TO HR TEAM?'
            maxRows={5}
            height={100}
            marginBottom={15}
            multiline
          />
          <Input
            formik={formik}
            type='textarea'
            name='spouseParticipationRequiredForIncentive'
            label='ARE SPOUSES REQUIRED TO PARTICIPATE FOR EMPLOYEE TO EARN INCENTIVE?'
            maxRows={5}
            height={100}
            marginBottom={15}
            multiline
          />
          <Input
            formik={formik}
            type='textarea'
            name='programDeadlineDate'
            label='PROGRAM DEADLINE (date)'
            maxRows={5}
            height={100}
            marginBottom={15}
            multiline
          />
          <Input
            formik={formik}
            type='textarea'
            name='silentDeadlineDate'
            label='SILENT DEADLINE (date)'
            maxRows={5}
            height={100}
            marginBottom={15}
            multiline
          />
          <Input
            formik={formik}
            type='textarea'
            name='acceptedPhysicianForms'
            label='ACCEPTED PHYSICIAN FORMS (ex: EOB, After Visit Summaries, ect)'
            maxRows={5}
            height={100}
            marginBottom={15}
            multiline
          />
          <Input
            formik={formik}
            type='textarea'
            name='supportTeamAuthorizedAwardPoints'
            label='IS SUPPORT TEAM AUTHORIZED TO AWARD POINTS WITHOUT CONTACTING CEM?'
            maxRows={5}
            height={100}
            marginBottom={15}
            multiline
          />
          <Input
            formik={formik}
            type='textarea'
            name='other'
            label='OTHER'
            maxRows={5}
            height={100}
            multiline
          />
        </Box>
      </Form>
    </Box>
  );
};

export default withRole(SupportInfo, modulesAccess?.organizations?.supportInfo);
