import useMediaQuery from '@mui/material/useMediaQuery';
import Stack from '@mui/material/Stack';
import { useFormik } from 'formik';
import React, { useEffect, useState } from 'react';
import Button from '@/components/Button';
import IconButton from '@mui/material/IconButton';
import InfoRoundedIcon from '@mui/icons-material/InfoRounded';
import {
  BUTTON_TYPE,
  EMPTY_ARRAY,
  LIMIT,
  SCREEN_SOLUTION,
  UNDEFINED,
} from '@common/constants/defaults';
import SelectBox from '@/components/SelectBox';
import ROLE from '@common/constants/roles';
import useAuth from '@/contexts/useAuth';
import { BROKER_ADMIN_ROUTE, ORG_ROUTE } from '@/utils/routeConstant';
import { dispatch } from '@/redux/store';
import { setReportDownloadPaginate } from '@/redux/slices/organizationSlices/reportSlice';
import { useRouter, useSearchParams } from 'next/navigation';
import { useTranslation } from '@/contexts/LangContext';
import CustomTooltip from '@/components/Tooltip';
import _includes from 'lodash/includes';
import * as Yup from 'yup';
import _slice from 'lodash/slice';
import _find from 'lodash/find';

const reportOptions = [
  { id: 20, name: 'campaignannual', label: 'Annual Cohort' },
  { id: 1, name: 'incentive', label: 'Incentive' },
  { id: 2, name: 'myplan', label: 'My Plan' },
];

interface FilterProps {
  handleSubmit: (values: any) => void;
  setFiltersData: (data: any) => void;
}

const RequestedReportFilter = ({
  setFiltersData,
  handleSubmit,
}: FilterProps) => {
  const { t } = useTranslation();
  const searchParams = useSearchParams();
  const report: any = searchParams.get('report');
  const router = useRouter();
  const { userRole } = useAuth();
  const isMobile = useMediaQuery(SCREEN_SOLUTION.MOBILE); // ✅ hook always at top
  const [sortingData] = useState({
    order: 'DESC',
    order_by: '',
  });

  const validationSchema = Yup.object().shape({
    searchReportOption: Yup.object()
      .nullable()
      .required('Select a report option'),
  });

  const formik = useFormik({
    initialValues: {
      searchReportOption: '',
    },
    validationSchema: validationSchema,
    onSubmit: (values) => {
      handleSubmit(values);
    },
  });

  const handleFilterReset = () => {
    formik.resetForm();
    setFiltersData(UNDEFINED);
    router.replace(ORG_ROUTE.REPORT_DOWNLOAD);
    dispatch(
      setReportDownloadPaginate({
        list: EMPTY_ARRAY,
        paginate: {
          page: 1,
          pages: 0,
          limit: LIMIT,
          total: 0,
        },
        filters: false,
        sorting: sortingData,
        refetch: false,
      })
    );
  };
  useEffect(() => {
    if (report) {
      formik.setFieldValue(
        'searchReportOption',
        _find(reportOptions, (item) => item.id == report)
      );
    } else {
      formik.resetForm();
    }
  }, [report]);

  return (
    <Stack component='form' onSubmit={formik.handleSubmit} gap='16px'>
      <Stack direction='row' flexWrap='wrap'>
        <Stack direction='row' flex={1} flexWrap='wrap' gap='24px'>
          <SelectBox
            list={reportOptions}
            formik={formik}
            name='searchReportOption'
            value={formik?.values?.searchReportOption}
            label='Report'
            placeHolder='select report'
            optionKey='label'
            ltop={-5}
            disableClearable
            mb='0'
            height={46}
            onChange={(option: any) => {
              router.replace(
                `${
                  _includes(
                    [ROLE.BROKER_ADMIN, ROLE.BROKER, ROLE.REGIONAL_ADMIN],
                    userRole
                  )
                    ? BROKER_ADMIN_ROUTE.REPORT_DOWNLOAD
                    : ORG_ROUTE.REPORT_DOWNLOAD
                }?report=${option?.id || ''}`
              );
            }}
            maxWidth={isMobile ? '100%' : '280px'} // ✅ using isMobile
          />

          <Stack direction='row' flexWrap='wrap' gap='14px'>
            <Button type={BUTTON_TYPE.SUBMIT} text='Filter' width={75} />
            <Button
              className='outline-primary'
              text='Reset'
              width={79}
              onClick={handleFilterReset}
            />
          </Stack>
        </Stack>
        <Stack direction='row' flexWrap='wrap' gap='14px'>
          <Stack direction='row' alignItems='center'>
            <CustomTooltip
              title={t(
                'Only the reports that go to the report request will appear here. All other reports can be downloaded directly by clicking “Download Report.”'
              )}
              bgColor='var(--card-background-color)'
              placement='left'
            >
              <IconButton>
                <InfoRoundedIcon sx={{ color: 'var(--light-icon-color)' }} />
              </IconButton>
            </CustomTooltip>
          </Stack>
          <Button
            onClick={() => {
              if (
                _includes(
                  [ROLE.BROKER_ADMIN, ROLE.BROKER, ROLE.REGIONAL_ADMIN],
                  userRole
                )
              ) {
                router.push(BROKER_ADMIN_ROUTE.DOWNLOAD_REQUEST);
              } else {
                router.push(ORG_ROUTE.DOWNLOAD_REQUEST);
              }
            }}
            width={'auto'}
            text='Download Report'
          />
        </Stack>
      </Stack>
    </Stack>
  );
};

export default RequestedReportFilter;
