'use client';

import Button from '@/components/Button';
import FileUpload from '@/components/FileUplaod';
import { useTranslation } from '@/contexts/LangContext';
import Typography from '@mui/material/Typography';
import { BUTTON_TYPE, NULL } from '@common/constants/defaults';
import { ORG_ROUTE } from '@/utils/routeConstant';
import Box from '@mui/material/Box';
import Alert from '@mui/material/Alert';
import Stack from '@mui/material/Stack';
import { useFormik } from 'formik';
import { useRouter } from 'next/navigation';
import { Fragment, useState } from 'react';
import SelectBox from '@/components/SelectBox';
import WithRole from '@/utils/withRole';
import { RootState, useDispatch, useSelector } from '@/redux/store';
import {
  downloadCustomPointTemplate,
  getCampaignsList,
  UploadCustomPointTemplate,
} from '@/redux/actions/oragnizationActions/incentive';
import useAuth from '@/contexts/useAuth';
import {
  setCampaignList,
  setImportedPointPaginateRefetch,
} from '@/redux/slices/organizationSlices/incentiveSlice';
import { useErrorToast, useServerToast } from '@/utils/serverError';
import { downloadXLSXFile } from '@common/helpers/document';
import * as Yup from 'yup';
import { useApiQueries } from '@/api';
import Link from 'next/link';
import { modulesAccess } from '@/utils/allowRoles';

const UploadPointCensus = () => {
  const { addUpdateQuery, getListQuery } = useApiQueries();
  const { user } = useAuth();
  const { t } = useTranslation();
  const router = useRouter();
  const dispatch = useDispatch();
  const { campaignsList } = useSelector((state: RootState) => state.incentive);
  const [campaignLoading, setCampaignLoading] = useState(false);
  const [loading, setLoading] = useState(false);
  const serverErrorToast = useServerToast();
  const errorToast = useErrorToast('error');
  const successToast = useErrorToast('success');

  const handleSheetUpload = async (values: any) => {
    setLoading(true);
    const data = new FormData();

    data.append('org_id', user.org_id);
    values.campaign_id?.['id'] &&
      data.append('campaign_id', values.campaign_id?.['id']);
    values.employeeimport.file &&
      data.append('file', values.employeeimport.file);
    const res = await UploadCustomPointTemplate(addUpdateQuery, data);
    if (res?.success === 1) {
      successToast(res?.message);
      dispatch(setImportedPointPaginateRefetch(true));
      router.push(
        `${ORG_ROUTE.UPLOAD_POINT_CENSUS}/${res?.data?.id}?type=mapping_data`
      );
    } else {
      serverErrorToast(res);
    }
    setLoading(false);
  };

  const formik = useFormik({
    initialValues: {
      employeeimport: NULL,
      campaign_id: NULL,
    },
    validationSchema: Yup.object().shape({
      employeeimport: Yup.mixed().required('File is required.'),
      campaign_id: Yup.object().required('Campaign is required.'),
    }),
    onSubmit: handleSheetUpload,
  });

  const getCampaignList = async () => {
    setCampaignLoading(true);
    const res = await getCampaignsList(getListQuery, {
      company_id: user.org_id,
      status: 1,
    });
    if (res?.success === 1) {
      dispatch(setCampaignList(res?.data));
    } else {
      serverErrorToast(res);
    }
    setCampaignLoading(false);
  };

  const downloadTemplate = async () => {
    if (!formik.values.campaign_id?.['id']) {
      errorToast('Please select campaign');
      return;
    }
    const res = await downloadCustomPointTemplate(getListQuery, {
      org_id: user.org_id,
      campaign_id: formik.values.campaign_id?.['id'],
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
  };

  return (
    <Fragment>
      <Stack
        component={'form'}
        onSubmit={formik.handleSubmit}
        direction={'column'}
        gap={2}
      >
        <SelectBox
          list={campaignsList}
          loading={campaignLoading}
          onDropdownOpen={getCampaignList}
          formik={formik}
          name={`campaign_id`}
          value={formik?.values?.campaign_id}
          label='Select Campaign'
          optionKey='campaign_name'
          required
          mb={'0'}
        />
        <Typography>
          {t(
            'Upload a points for users. This spreadsheet will contain user and point information necessary to give a point for specific activity.'
          )}
        </Typography>
        <Typography>
          {t('To do this now')}{' '}
          <Box
            component={'span'}
            className='cursor-pointer'
            onClick={downloadTemplate}
            color={'var(--link-color)'}
          >
            {t('Download A Point Census Spreadsheet Template.')}
          </Box>
        </Typography>
        <Typography>
          {t(
            'If you experience any issues during the upload of the spreadsheet, please refer to the'
          )}{' '}
          <Link
            href={`${ORG_ROUTE.ERROR_REPORTING}?from=incentive`}
            color={'var(--link-color)'}
            target='_blank'
          >
            {t('Error Reporting Manager')}
          </Link>{' '}
          {t('for a list of possible reasons')}
        </Typography>
        <FileUpload
          label='Upload Points'
          accept={['.xls', '.xlsx', '.csv']}
          helperText='(.xls, .xlsx and .csv spreadsheet file only)'
          uploadedFile={formik.values.employeeimport}
          uploadFile={(file: any) =>
            formik.setFieldValue('employeeimport', file)
          }
          fileTypeError='Invalid file extension.'
          error={formik.touched.employeeimport && formik.errors.employeeimport}
        />
        <Stack direction={'row'} mt={'8px'} gap={'14px'} flexWrap={'wrap'}>
          {formik.values.employeeimport && (
            <Button
              type={BUTTON_TYPE.SUBMIT}
              loading={loading || campaignLoading}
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
              router.push(ORG_ROUTE.DASHBOARD);
            }}
          />
        </Stack>
      </Stack>
      <Alert
        variant='standard'
        severity='info'
        sx={{
          padding: '12px 16px',
        }}
      >
        <Typography variant='h3' fontWeight={500} mb={1}>
          {t('Note')}
        </Typography>
        <Typography>
          {t(
            'Please note while importing / updating large no of records these could take time.'
          )}
        </Typography>

        <Typography>
          {t(
            'For ex: 1000 of records will take nearly 20-25 mins for complete process to be done.'
          )}
        </Typography>
      </Alert>
    </Fragment>
  );
};

export default WithRole(
  UploadPointCensus,
  modulesAccess.incentive.uploadCustomPoints
);
