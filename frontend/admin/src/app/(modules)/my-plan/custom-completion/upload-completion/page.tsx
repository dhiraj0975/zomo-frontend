'use client';

// Libraries
import * as Yup from 'yup';
import { useState, useRef } from 'react';
import { useFormik } from 'formik';
import { useRouter } from 'next/navigation';
import Typography from '@mui/material/Typography';
import Box from '@mui/material/Box';
import Grid from '@mui/material/Grid';
import clsx from 'clsx';
import _size from 'lodash/size';
import _find from 'lodash/find';
import _debounce from 'lodash/debounce';
import _includes from 'lodash/includes';
import _noop from 'lodash/noop';

// Common Components
import File from '@/components/Input/file';
import SelectBox from '@/components/SelectBox';
import SingleButton from '@/components/CheckBox/singleButton';
import { StatusSectionStyled } from '@/styles/common';
import Button from '@/components/Button';
import { Form } from '@/styles/common';

// Utils
import ROLE from '@common/constants/roles';
import { modulesAccess } from '@/utils/allowRoles';
import withRole from '@/utils/withRole';
import {
  BUTTON_TYPE,
  BUTTON_VARIANT_TYPE,
  EMPTY_ARRAY,
  NULL,
  UNDEFINED,
} from '@common/constants/defaults';
import Meta from '@/utils/meta';
import { importActivitiesUsers } from '@/utils/breadcrumbList';
import { useServerToast, useErrorToast } from '@/utils/serverError';
import { downloadXLSXFile } from '@common/helpers/document';
import { useBreadcrumb } from '@/utils/useBreadcrumb';

// Hook
import useAuth from '@/contexts/useAuth';

// Redux
import { useDispatch, useSelector, RootState } from '@/redux/store';
import {
  setOrganizationsList,
  setGlobalCoachOrganizationsList,
} from '@/redux/slices/commonSlice';

// API
import { useApiQueries } from '@/api';

const UploadCompletion = () => {
  const router = useRouter();
  const serverErrorToast = useServerToast();
  const successToast = useErrorToast('success');
  const errorToast = useErrorToast('error');

  const { getListQuery, addUpdateQuery } = useApiQueries();
  const dispatch = useDispatch();
  const { user, userRole }: any = useAuth();
  const { isLoading, organizationsList } = useSelector(
    (state: RootState) => state.commonReducer
  );

  const isGlobalCoach = _includes([ROLE.GLOBAL_COACH], userRole);
  useBreadcrumb('My Plan', importActivitiesUsers(isGlobalCoach));

  const [buttonLoading, setButtonLoading] = useState(false);
  const [downloadTemplateLoading, setDownloadTemplateLoading] = useState(false);
  const [plansListLoading, setPlansListLoading] = useState(false);
  const [plansList, setPlansList] = useState(EMPTY_ARRAY);
  const [initialValues] = useState<any>({
    organizations: NULL,
    plan: NULL,
    uploadActivities: NULL,
    completionCredit: false,
  });

  const resetMultipleSelectBoxValues = () => {
    setPlansList(EMPTY_ARRAY);
    formik.setFieldValue('plan', NULL);
  };

  const delayedQuery = useRef(
    _debounce((org: any) => {
      if (!org) {
        return resetMultipleSelectBoxValues();
      }
      resetMultipleSelectBoxValues();
      getPlansList(org);
    }, 1000)
  ).current;

  const getPlansList = async (org: any) => {
    setPlansListLoading(true);
    try {
      const response: any = await getListQuery('/my-plan/plans/list', {
        org_id: `${org?.id}`,
        order: 'ASC',
        order_by: 'id',
      });
      if (response?.data?.success) {
        setPlansList(response?.data?.data);
        return setPlansListLoading(false);
      }
      setPlansListLoading(false);
      serverErrorToast(response);
    } catch (error) {
      setPlansListLoading(false);
      return serverErrorToast(error);
    }
  };

  const validationSchema = Yup.object().shape({
    organization: Yup.object().required('Organization is required.'),
    plan: Yup.object().required('Plan is required.'),
    uploadActivities: Yup.object().required('Upload activities is required.'),
  });

  const formik = useFormik({
    initialValues,
    validationSchema,
    onSubmit: async (values) => {
      setButtonLoading(true);
      let data: any = new FormData();
      data.append('org_id', values?.organization?.id);
      data.append('plan_id', values?.plan?.id);
      data.append('file', values?.uploadActivities?.file);
      data.append('aftercompletestatus', values?.completionCredit ? 1 : 0);
      data.append('flag', 1);
      try {
        const response: any = await addUpdateQuery(
          '/my-plan/complete-activity/create',
          data
        );
        if (response?.data?.success) {
          formik.resetForm();
          successToast('Import users has been uploaded successfully.');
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

  const downloadTemplate = async (organizationId: number, planId: number) => {
    if (formik?.values?.plan?.id === UNDEFINED)
      return errorToast('Plan is required for download sheet.');
    setDownloadTemplateLoading(true);
    try {
      const response: any = await getListQuery(
        '/my-plan/assign-activity/custom-completion',
        {
          org_id: organizationId,
          plan_id: planId,
        }
      );
      if (response?.data?.success) {
        downloadXLSXFile(
          response?.data?.data?.excel_data,
          response?.data?.data?.sheet_name,
          response?.data?.data?.extension
        );
        return setDownloadTemplateLoading(false);
      }
      setDownloadTemplateLoading(false);
      serverErrorToast(response);
    } catch (error) {
      setDownloadTemplateLoading(false);
      return serverErrorToast(error);
    }
  };

  return (
    <Box>
      <Meta title='My Plan' description='' />
      <Form onSubmit={formik.handleSubmit} noValidate>
        <Grid container alignItems='center' spacing={2} marginBottom={2.5}>
          <Grid size={{ xs: 12, sm: 12, md: 4, lg: 4 }}>
            <Typography variant='h2'>Census Upload</Typography>
          </Grid>
          <Grid
            size={{ xs: 12, sm: 12, md: 8, lg: 8 }}
            gap={1.3}
            sx={StatusSectionStyled}
          >
            {formik?.values?.uploadActivities && (
              <Box>
                <Button
                  type={BUTTON_TYPE.SUBMIT}
                  variant={BUTTON_VARIANT_TYPE.CONTAINED}
                  text='Upload'
                  backgroundColor='var(--color-button-background-alt)'
                  borderColor='var(--color-button-background-alt)'
                  loading={buttonLoading}
                  width={88}
                />
              </Box>
            )}
            <Box>
              <Button
                variant={BUTTON_VARIANT_TYPE.CONTAINED}
                text='Cancel'
                backgroundColor='var(--color-button-background-secondary)'
                textColor='var(--color-button-text-secondary)'
                borderColor='var(--color-button-background-secondary)'
                onClick={_noop}
                width={85}
              />
            </Box>
          </Grid>
        </Grid>
        <Box maxWidth={{ lg: '90%', xl: '80%' }}>
          <SelectBox
            list={organizationsList}
            formik={formik}
            name='organization'
            label='Organization Name'
            placeHolder='-Select Organization-'
            onDropdownOpen={() => {
              if (isGlobalCoach) {
                dispatch(
                  setGlobalCoachOrganizationsList(user?.id, getListQuery)
                );
              } else {
                dispatch(setOrganizationsList(getListQuery));
              }
            }}
            onChange={(value: any) => delayedQuery(value)}
            optionKey='company_name'
            loading={
              isLoading ===
              (isGlobalCoach ? 'globalCoachOrganizations' : 'organizations')
            }
            marginBottom={15}
            required
          />
          {formik?.values?.organization?.id && (
            <Box>
              <SelectBox
                list={plansList}
                formik={formik}
                name='plan'
                label='Select Plan'
                placeHolder='-Select Plan-'
                optionKey='name'
                loading={plansListLoading}
                marginBottom={15}
                required
              />
              <Typography marginBottom={2}>
                {`Upload a completion for users. This spreadsheet will contain
                user and activity information necessary to give a status "yes"
                for specific activity.`}
              </Typography>
              <Typography marginBottom={2}>
                To do this now{' '}
                <Typography
                  variant='caption'
                  className={clsx(
                    'cursor-pointer',
                    downloadTemplateLoading && 'loading-text'
                  )}
                  color='var(--color-button-background-alt)'
                  onClick={() =>
                    !downloadTemplateLoading &&
                    downloadTemplate(
                      formik?.values?.organization?.id,
                      formik?.values?.plan?.id
                    )
                  }
                >
                  {downloadTemplateLoading
                    ? 'Downloading Template'
                    : 'Download a Completion Spreadsheet template.'}
                </Typography>
              </Typography>
              <Typography marginBottom={3.75}>
                for a list of possible reasons
              </Typography>
              <File
                formik={formik}
                name='uploadActivities'
                label='Upload Activities'
                acceptFile={['.xls', '.xlsx']}
                message='XLS or XLSX spreadsheet file only'
                fileSize={10}
                marginBottom={20}
              />
              <SingleButton
                title='Check to add completion credit to be included in the previous my plans.'
                checked={formik?.values?.completionCredit}
                onClick={() =>
                  formik.setFieldValue(
                    'completionCredit',
                    !formik?.values?.completionCredit
                  )
                }
              />
            </Box>
          )}
        </Box>
      </Form>
    </Box>
  );
};

export default withRole(
  UploadCompletion,
  modulesAccess?.myPlan?.customCompletion?.uploadCompletion
);
