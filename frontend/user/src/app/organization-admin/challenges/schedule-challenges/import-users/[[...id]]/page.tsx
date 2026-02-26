'use client';

import Button from '@/components/Button';
import PageContainer from '@/components/Container/pageContainer';
import FileUpload from '@/components/FileUplaod';
import { useTranslation } from '@/contexts/LangContext';
import Typography from '@mui/material/Typography';
import { BUTTON_TYPE, EMPTY_STRING, NULL } from '@common/constants/defaults';
import {
  downloadUserTemplate,
  importUsers,
} from '@/redux/actions/oragnizationActions/Challenges';
import { ORG_ROUTE } from '@/utils/routeConstant';
import Stack from '@mui/material/Stack';
import { useFormik } from 'formik';
import { useParams, useRouter, useSearchParams } from 'next/navigation';
import React, { useState } from 'react';
import WithRole from '@/utils/withRole';
import IconButtonStyled from '@/components/IconButton';
import { BackSvg } from '@/images/module';
import Link from 'next/link';
import { modulesAccess } from '@/utils/allowRoles';
import { RootState, useSelector } from '@/redux/store';
import { downloadXLSXFile } from '@common/helpers/document';
import { useErrorToast, useServerToast } from '@/utils/serverError';
import useAuth from '@/contexts/useAuth';
import { useApiQueries } from '@/api';
import _size from 'lodash/size';
import clsx from 'clsx';

const ImportNewUsers = () => {
  const { id } = useParams<any>();
  const scheduleId: any = _size(id) > 0 ? parseInt(id[0]) : NULL;

  const { getOneQuery } = useApiQueries();
  const { t } = useTranslation();
  const { user } = useAuth();
  const router = useRouter();
  const serverErrorToast = useServerToast();
  const successToast = useErrorToast('success');

  const searchParams = useSearchParams();
  const challengeName: any = searchParams.get('challengeName');

  const { tableFilter } = useSelector((state: RootState) => state.commonSlice);

  const [loading, setLoading] = useState(false);
  const [downloadTemplateLoading, setDownloadTemplateLoading] = useState(false);
  const [rejectedFile, setRejectedFile] = useState<any>(NULL);

  const handleImportUsers = async (values: any) => {
    setLoading(true);
    const formData = new FormData();
    formData.append('schedule_id', scheduleId);
    formData.append('org_id', user?.org_id);
    formData.append('file', values?.employeeimport?.file);
    const response = await importUsers(getOneQuery, formData);
    if (response?.success === 1) {
      successToast(response?.message);
    } else {
      serverErrorToast(response);
      setRejectedFile(response?.response?.data?.data || NULL);
    }
    formik.resetForm();
    setLoading(false);
  };

  const formik = useFormik({
    initialValues: {
      employeeimport: NULL,
    },
    onSubmit: (values) => {
      handleImportUsers(values);
    },
  });

  const downloadTemplate = async () => {
    setDownloadTemplateLoading(true);
    const response = await downloadUserTemplate(getOneQuery, {
      schedule_id: scheduleId,
      org_id: user?.org_id,
    });
    if (response?.success === 1) {
      downloadXLSXFile(
        response?.data?.excel_data,
        response?.data?.sheet_name,
        response?.data?.extension
      );
    } else {
      serverErrorToast(response);
    }
    setDownloadTemplateLoading(false);
  };

  return (
    <PageContainer
      moduleTitle='Challenges'
      pageTitle={`${t('Import Users for')} ${challengeName}`}
      plugin='Challenge'
      startIcon={
        <IconButtonStyled
          onClick={() => {
            router.back();
          }}
          sx={{ mr: 1 }}
        >
          <BackSvg fillColor='var(--icon-opacity)' />
        </IconButtonStyled>
      }
    >
      <Typography>
        {t('Upload sheet for register users in scheduled challenge')}
      </Typography>
      <Typography>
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
        </Typography>
      </Typography>
      <Typography>
        {t(
          'If you experience any issues during the upload of the spreadsheet, please refer to the'
        )}{' '}
        <Link
          href={`${ORG_ROUTE.ERROR_REPORTING}?from=challenge`}
          color={'var(--link-color)'}
        >
          {t('Error Reporting Manager')}
        </Link>{' '}
        {t('for a list of possible reasons')}
      </Typography>
      <FileUpload
        label='Attach Document'
        accept={['.xls', '.xlsx', '.csv']}
        helperText='(.xls, .xlsx and .csv spreadsheet file only)'
        uploadedFile={formik.values.employeeimport}
        uploadFile={(file: any) => {
          formik.setFieldValue('employeeimport', file);
          setRejectedFile(NULL);
        }}
        fileTypeError='Invalid file extension.'
      />
      <Stack direction={'row'} mt={'8px'} gap={'14px'} flexWrap={'wrap'}>
        {formik.values.employeeimport && (
          <Button
            type={BUTTON_TYPE.SUBMIT}
            onClick={formik.handleSubmit}
            formik={formik}
            loading={loading}
            effect='progress'
            text='Save'
            width={119}
          />
        )}
        {rejectedFile && (
          <Button
            type={BUTTON_TYPE.SUBMIT}
            onClick={() =>
              downloadXLSXFile(
                rejectedFile?.excel_data,
                rejectedFile?.sheet_name,
                rejectedFile?.extension
              )
            }
            formik={formik}
            effect='progress'
            text='Download Rejected File'
            width='auto'
          />
        )}
        <Button
          className='outline-primary'
          text='Cancel'
          onClick={() => {
            router.push(
              `${ORG_ROUTE.SCHEDULE_CHALLENGES}/${
                tableFilter.scheduleChallenge || EMPTY_STRING
              }`
            );
          }}
        />
      </Stack>
    </PageContainer>
  );
};

export default WithRole(ImportNewUsers, modulesAccess.challenges);
