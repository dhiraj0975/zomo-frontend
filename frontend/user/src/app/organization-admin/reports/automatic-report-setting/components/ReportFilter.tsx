import useMediaQuery from '@mui/material/useMediaQuery';
import Stack from '@mui/material/Stack';
import { useFormik } from 'formik';
import { useEffect, useState } from 'react';
import Button from '@/components/Button';
import { BUTTON_TYPE, NULL, SCREEN_SOLUTION } from '@common/constants/defaults';
import useAuth from '@/contexts/useAuth';
import {
  frequencyTypeOptions,
  reportSearchByStatusOptions,
} from '@common/mocks/reports';
import SelectBox from '@/components/SelectBox';
import { useSearchParams } from 'next/navigation';
import _find from 'lodash/find';
import _map from 'lodash/map';
import _snakeCase from 'lodash/snakeCase';
import _toNumber from 'lodash/toNumber';
import _size from 'lodash/size';
import { useServerToast } from '@/utils/serverError';
import { useApiQueries } from '@/api';
import { RootState, useDispatch, useSelector } from '@/redux/store';
import { automaticReportPreLoadedContent } from '@/redux/actions/oragnizationActions/report';
import { setPreloadedContent } from '@/redux/slices/organizationSlices/reportSlice';

interface FilterProps {
  handleSubmit: any;
  handleReset: any;
}

const ReportFilter = ({ handleSubmit, handleReset }: FilterProps) => {
  const { getOneQuery } = useApiQueries();
  const { user } = useAuth();
  const serverErrorToast = useServerToast();

  const searchParams = useSearchParams();
  const report: any = searchParams.get('report');
  const frequency: any = searchParams.get('frequency');
  const status: any = searchParams.get('status');

  const dispatch = useDispatch();
  const { preloadedContent } = useSelector((state: RootState) => state.report);

  const [loading, setLoading] = useState(false);
  const defaultReport = { id: '', name: 'all', label: 'All' };

  const getReportsList = async () => {
    if (_size(preloadedContent?.reports) > 0) return;
    setLoading(true);
    const payload = {
      org_id: user.org_id,
    };
    const res = await automaticReportPreLoadedContent(getOneQuery, payload);
    if (res?.success === 1) {
      const reportList = _map(res?.data?.report_list, (label, id) => ({
        id: _toNumber(id),
        name: _snakeCase(label),
        label,
      }));
      formik.setFieldValue(
        'report',
        _find(reportList, (item) => String(item.id) === report) || defaultReport
      );
      dispatch(
        setPreloadedContent({
          ...res?.data,
          reports: [defaultReport, ...reportList],
        })
      );
    } else {
      dispatch(setPreloadedContent(NULL));
      serverErrorToast(res);
    }
    setLoading(false);
  };

  const formik = useFormik({
    initialValues: {
      report: defaultReport,
      frequency: frequencyTypeOptions[0],
      status: reportSearchByStatusOptions[0],
    },
    onSubmit: (values) => {
      handleSubmit(values);
    },
  });

  useEffect(() => {
    formik.setFieldValue(
      'frequency',
      _find(frequencyTypeOptions, (item) => String(item.id) === frequency) ||
        frequencyTypeOptions[0]
    );
    formik.setFieldValue(
      'status',
      _find(
        reportSearchByStatusOptions,
        (item) => String(item.id) === status
      ) || reportSearchByStatusOptions[0]
    );
    getReportsList();
  }, []);

  return (
    <Stack
      component={'form'}
      onSubmit={formik.handleSubmit}
      direction={'row'}
      width={'100%'}
      flexWrap={'wrap'}
      gap={'16px'}
    >
      <SelectBox
        list={preloadedContent?.reports}
        formik={formik}
        name={`report`}
        value={formik?.values?.report}
        label='Reports'
        placeHolder='Select Report'
        optionKey='label'
        mb={'0'}
        ltop={-5}
        height={46}
        maxWidth={useMediaQuery(SCREEN_SOLUTION.MOBILE) ? '100%' : '200px'}
        disableClearable
        loading={loading}
      />
      <SelectBox
        list={frequencyTypeOptions}
        formik={formik}
        name={`frequency`}
        value={formik?.values?.frequency}
        label='Frequency'
        placeHolder='Select Frequency'
        optionKey='name'
        mb={'0'}
        ltop={-5}
        height={46}
        maxWidth={useMediaQuery(SCREEN_SOLUTION.MOBILE) ? '100%' : '200px'}
        disableClearable
      />
      <SelectBox
        list={reportSearchByStatusOptions}
        formik={formik}
        name={`status`}
        value={formik?.values?.status}
        label='Status'
        placeHolder='Select Status'
        optionKey='name'
        mb={'0'}
        ltop={-5}
        height={46}
        maxWidth={useMediaQuery(SCREEN_SOLUTION.MOBILE) ? '100%' : '200px'}
        disableClearable
      />
      <Stack direction={'row'} flexWrap={'wrap'} gap={'14px'}>
        <Button type={BUTTON_TYPE.SUBMIT} text='Filter' width={75} />
        <Button
          className='outline-primary'
          text='Clear'
          width={79}
          onClick={() => {
            formik.resetForm({
              values: {
                report: defaultReport,
                frequency: frequencyTypeOptions[0],
                status: reportSearchByStatusOptions[0],
              },
            });
            handleReset();
          }}
        />
      </Stack>
    </Stack>
  );
};

export default ReportFilter;
