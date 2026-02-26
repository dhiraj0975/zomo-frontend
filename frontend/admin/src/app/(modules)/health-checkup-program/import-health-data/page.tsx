'use client';

// Libraries
import * as Yup from 'yup';
import { useState, useEffect } from 'react';
import { useFormik } from 'formik';
import { useRouter } from 'next/navigation';
import { useSearchParams } from 'next/navigation';
import Typography from '@mui/material/Typography';
import Grid from '@mui/material/Grid';
import Box from '@mui/material/Box';
import clsx from 'clsx';

// Common Components
import File from '@/components/Input/file';
import SingleButton from '@/components/CheckBox/singleButton';
import Button from '@/components/Button';
import { Form, StatusSectionStyled } from '@/styles/common';
import Table from './table';

// Utils
import { modulesAccess } from '@/utils/allowRoles';
import withRole from '@/utils/withRole';
import {
  BUTTON_TYPE,
  BUTTON_VARIANT_TYPE,
  NULL,
} from '@common/constants/defaults';
import Meta from '@/utils/meta';
import { importUsers } from '@/utils/breadcrumbList';
import { useServerToast, useErrorToast } from '@/utils/serverError';
import { useBreadcrumb } from '@/utils/useBreadcrumb';
import { windowOpen } from '@common/helpers/defaults';

// Redux
import { useDispatch } from '@/redux/store';
import { setTableFilter } from '@/redux/slices/commonSlice';

// API
import { useApiQueries } from '@/api';
import { endpoints } from '@/api/endpoints';

const ImportHealthData = () => {
  const { addUpdateQuery } = useApiQueries();

  useBreadcrumb('Health Checkup Program', importUsers);

  const dispatch = useDispatch();
  const searchParams = useSearchParams();
  const router = useRouter();
  const serverErrorToast = useServerToast();
  const successToast = useErrorToast('success');

  const [buttonLoading, setButtonLoading] = useState(false);
  const [downloadTemplateLoading, setDownloadTemplateLoading] = useState(false);
  const [initialValues] = useState<any>({
    usersFile: NULL,
    emailNotification: false,
  });

  const downloadTemplate = async () => {
    setDownloadTemplateLoading(true);
    try {
      windowOpen(
        `${process.env.NEXT_PUBLIC_FRONT_END_BUCKET_URL}/user/health-data/Import_Users_And_Health_Data.xlsx`
      );
      return setDownloadTemplateLoading(false);
    } catch (error) {
      setDownloadTemplateLoading(false);
      return serverErrorToast(error);
    }
  };

  useEffect(() => {
    dispatch(setTableFilter({ importUsers: `?${searchParams.toString()}` }));
  }, [searchParams]);

  const validationSchema = Yup.object().shape({
    usersFile: Yup.object().required('File is required.'),
  });

  const formik = useFormik({
    initialValues,
    validationSchema,
    onSubmit: async (values) => {
      setButtonLoading(true);
      let data: any = new FormData();
      data.append('file', values?.usersFile?.file);
      data.append('mail_status', values?.emailNotification ? 1 : 0);
      try {
        const response: any = await addUpdateQuery(
          endpoints?.healthCheckupProgram?.importUsers?.healthUpload,
          data
        );
        if (response?.data?.success) {
          successToast(response?.data?.message);
          return router.push(
            `/health-checkup-program/import-health-data/mapping/${response?.data?.data?.id}?type=mapping_data`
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
      <Meta title='Import Users' description='' />
      <Form onSubmit={formik.handleSubmit} noValidate>
        <Grid container alignItems='center' spacing={2} marginBottom={2.5}>
          <Grid size={{ xs: 12, sm: 12, md: 4, lg: 4 }}>
            <Typography variant='h2'>Import Users</Typography>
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
                text='Submit'
                backgroundColor='var(--color-button-background-alt)'
                borderColor='var(--color-button-background-alt)'
                loading={buttonLoading}
                width={88}
              />
            </Box>
            <Box>
              <Button
                variant={BUTTON_VARIANT_TYPE.CONTAINED}
                text='Cancel'
                backgroundColor='var(--color-button-background-secondary)'
                textColor='var(--color-button-text-secondary)'
                borderColor='var(--color-button-background-secondary)'
                onClick={() => router.push('/dashboard')}
                width={85}
              />
            </Box>
          </Grid>
        </Grid>
        <Typography marginBottom={2.5}>
          Pre-register a large group at once by uploading a Census Spreadsheet.
          This spreadsheet will contain user information necessary to create an
          account.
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
            onClick={() => !downloadTemplateLoading && downloadTemplate()}
          >
            {downloadTemplateLoading
              ? 'Downloading Template'
              : 'Download a Census Spreadsheet Sample.'}
          </Typography>{' '}
          In the sample, the column headers in red text are required fields.
        </Typography>
        <Typography marginBottom={3.75}>
          If you experience any issues during the upload of the spreadsheet,
          please refer to the{' '}
          <Typography
            variant='caption'
            className='cursor-pointer'
            color='var(--color-button-background-alt)'
            onClick={() =>
              router.push(
                '/health-checkup-program/import-health-data/error-code'
              )
            }
          >
            Error Reporting Manager
          </Typography>{' '}
          for a list of possible reasons
        </Typography>
        <File
          formik={formik}
          name='usersFile'
          label='Upload Users'
          acceptFile={['.csv', '.xlsx']}
          fileSize={10}
          marginBottom={15}
          required
        />
        <SingleButton
          title='Please click on the check box if you want to send email notification to users.'
          checked={formik?.values?.emailNotification}
          onClick={() =>
            formik.setFieldValue(
              'emailNotification',
              !formik?.values?.emailNotification
            )
          }
        />
      </Form>
      <Table />
    </Box>
  );
};

export default withRole(
  ImportHealthData,
  modulesAccess?.healthCheckupProgram?.importHealthData?.add
);
