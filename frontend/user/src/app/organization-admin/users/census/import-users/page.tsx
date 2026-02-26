'use client';
import Button from '@/components/Button';
import CheckBoxGroup from '@/components/CheckBox/groupButtons';
import RadioButton from '@/components/RadioButton';
import { useTranslation } from '@/contexts/LangContext';
import Alert from '@mui/material/Alert';
import { BUTTON_TYPE, NULL } from '@common/constants/defaults';
import { ORG_ROUTE } from '@/utils/routeConstant';
import Box from '@mui/material/Box';
import AlertTitle from '@mui/material/AlertTitle';
import Stack from '@mui/material/Stack';
import Typography from '@mui/material/Typography';
import { useFormik } from 'formik';
import { useRouter } from 'next/navigation';
import { useState } from 'react';
import WithRole from '@/utils/withRole';
import {
  downloadCensusTemplate,
  uploadCensusSheet,
} from '@/redux/actions/oragnizationActions/users';
import { downloadXLSXFile } from '@common/helpers/document';
import useAuth from '@/contexts/useAuth';
import { useErrorToast, useServerToast } from '@/utils/serverError';
import _map from 'lodash/map';
import { useApiQueries } from '@/api';
import Link from 'next/link';
import { modulesAccess } from '@/utils/allowRoles';
import clsx from 'clsx';
import StyledDropZone from '@/components/DropZone';

const ImportNewUsers = () => {
  const { getOneQuery } = useApiQueries();
  const { user } = useAuth();
  const serverErrorToast = useServerToast();
  const { t } = useTranslation();
  const router = useRouter();
  const successToast = useErrorToast('success');
  const [loading, setLoading] = useState(false);
  const [downloadTemplateLoading, setDownloadTemplateLoading] = useState(false);

  const censusUploadTypeRadio = [
    {
      value: 0,
      name: 'Partial Upload',
    },
    {
      value: 1,
      name: 'Full Upload',
    },
  ];

  const fullUploadOnRadio = [
    {
      value: 0,
      name: 'All',
    },
    {
      value: 1,
      name: 'Users',
    },
    {
      value: 2,
      name: 'Spouses',
    },
  ];

  const formik = useFormik({
    initialValues: {
      origional_file: NULL,
      census_upload_type: censusUploadTypeRadio[0]?.value,
      census_upload_type_on: fullUploadOnRadio[0]?.value,
      reset_password: 0,
      cuser_notify: 0,
      user_notify: 0,
    },
    onSubmit: (values) => {
      handleUploadCensus(values);
    },
  });

  const importUserOptions = [
    {
      key: 'reset_password',
      name: 'Reset Deactivated Users Passwords.',
      isCheck: formik.values.reset_password,
    },
    {
      key: 'cuser_notify',
      name: 'Please click on the check box if you want to send an email notification to the new created users.',
      isCheck: formik.values.cuser_notify,
    },
    {
      key: 'user_notify',
      name: 'Please click on the check box if you want to send an email notification to the updated users.',
      isCheck: formik.values.user_notify,
    },
  ];

  const handleUploadCensus = async (values: any) => {
    setLoading(true);
    const formData = new FormData();
    formData.append('origional_file', values.origional_file.file);
    formData.append('census_upload_type', values.census_upload_type);
    formData.append('census_upload_type_on', values.census_upload_type_on);
    formData.append('reset_password', values.reset_password);
    formData.append('cuser_notify', values.cuser_notify);
    formData.append('user_notify', values.user_notify);

    const response = await uploadCensusSheet(getOneQuery, formData);
    if (response?.success === 1) {
      successToast(response?.message);
      router.push(
        `${ORG_ROUTE.IMPORT_USERS_HISTORY}/${response?.data?.id}?type=${response?.data?.status}`
      );
    } else {
      serverErrorToast(response);
    }
    setLoading(false);
  };

  const downloadTemplate = async () => {
    setDownloadTemplateLoading(true);
    const res = await downloadCensusTemplate(getOneQuery, {
      org_id: user.org_id,
    });
    if (res?.success === 1) {
      downloadXLSXFile(
        res?.data?.excel_data,
        res?.data?.sheet_name,
        res?.data?.extension
      );
    } else {
      serverErrorToast(res);
    }
    setDownloadTemplateLoading(false);
  };

  return (
    <Box
      component='form'
      onSubmit={formik.handleSubmit}
      noValidate
      sx={{
        display: 'flex',
        flexDirection: 'column',
        gap: '16px',
        maxWidth: { lg: '75%' },
      }}
    >
      <Typography fontWeight={400}>
        {t(
          'Pre-register a large group at once by uploading a Census Spreadsheet. This spreadsheet will contain user information necessary to create an account.'
        )}
      </Typography>
      <Typography fontWeight={400}>
        {t('To do this now')}{' '}
        <Typography
          component={'span'}
          className={clsx(
            'cursor-pointer',
            downloadTemplateLoading && 'loading-text'
          )}
          color={'var(--link-color)'}
          onClick={() => !downloadTemplateLoading && downloadTemplate()}
        >
          {t(
            downloadTemplateLoading
              ? 'Downloading Template'
              : 'Download A Census Spreadsheet Template.'
          )}
        </Typography>{' '}
        {t(
          'In the template, the column headers in red text are required fields.'
        )}
      </Typography>
      <Typography fontWeight={400}>
        {t(
          'If you experience any issues during the upload of the spreadsheet, please refer to the'
        )}{' '}
        <Link href={ORG_ROUTE.ERROR_REPORTING} color={'var(--link-color)'}>
          {t('Error Reporting Manager')}
        </Link>{' '}
        {t('for a list of possible reasons')}
      </Typography>

      <StyledDropZone
        formik={formik}
        fileView={true}
        label='Attach Document'
        error={
          formik.touched.origional_file && Boolean(formik.errors.origional_file)
        }
        height={126}
        borderRadius={8}
        width={'100%'}
        uploadedFile={formik.values.origional_file}
        name='origional_file'
        isDragActive={true}
        uploadFile={(file: any) => formik.setFieldValue('origional_file', file)}
        maxSize={10}
        errorMsg={t('Please select a file in .xls, .xlsx or .csv format only')}
        accept={['.xls', '.xlsx', '.csv']}
        helperText={'(.xls, .xlsx and .csv spreadsheet file only)'}
        disabled={loading}
        fileTypeError={
          'Only .xls, .xlsx and .csv files are accepted, please try again.'
        }
      />

      <RadioButton
        formik={formik}
        name='census_upload_type'
        label='Upload Type'
        list={censusUploadTypeRadio}
        size={'small'}
      />

      {formik?.values?.census_upload_type == 1 && (
        <RadioButton
          formik={formik}
          name='census_upload_type_on'
          label='Full Upload On'
          list={fullUploadOnRadio}
          size={'small'}
        />
      )}

      <CheckBoxGroup
        list={importUserOptions}
        onClick={(newList: any) => {
          _map(newList, (item: any) => {
            formik.setFieldValue(item.key, item.isCheck);
          });
        }}
        gap={'0'}
      />
      <Stack direction={'row'} mt={'8px'} gap={'14px'} flexWrap={'wrap'}>
        {formik.values.origional_file && (
          <Button
            type={BUTTON_TYPE.SUBMIT}
            loading={loading}
            formik={formik}
            effect='progress'
            text='Upload'
            width={119}
          />
        )}
        <Button
          className='outline-primary'
          text='Cancel'
          onClick={() => {
            formik.resetForm();
          }}
        />
      </Stack>
      {loading && (
        <Stack>
          <Alert
            severity='warning'
            sx={{ backgroundColor: '#fff8e1', color: '#5d4037' }}
          >
            <AlertTitle>Warning Alert block</AlertTitle>
            <Typography variant='body2'>
              Please note while importing / updating large no of records these
              could take time.
            </Typography>
            <Typography variant='body2' sx={{ mt: 1 }}>
              For ex: <strong>1000 of records</strong> will take nearly{' '}
              <strong>{`20–25 mins`}</strong> for complete process to be done.
            </Typography>
          </Alert>
        </Stack>
      )}
    </Box>
  );
};

export default WithRole(ImportNewUsers, modulesAccess.users.census);
