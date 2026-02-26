import useMediaQuery from '@mui/material/useMediaQuery';
import {
  BUTTON_TYPE,
  EMPTY_STRING,
  NULL,
  SCREEN_SOLUTION,
} from '@common/constants/defaults';
import Stack from '@mui/material/Stack';
import { useFormik } from 'formik';
import { useEffect } from 'react';
import Button from '@/components/Button';
import SelectBox from '@/components/SelectBox';
import DatePicker from '@/components/DatePicker';
import SearchInput from '@/components/Input/searchInput';
import { ORG_ROUTE } from '@/utils/routeConstant';
import { useRouter, useSearchParams } from 'next/navigation';
import { communicationCheckList } from '@common/mocks/communication';
import _find from 'lodash/find';
import { getCampaignStore } from '@/utils/localStorage';
import { getDateFormat, setDatePicker } from '@common/helpers/date';

const Filter = () => {
  const router = useRouter();
  const searchParams = useSearchParams();
  const searchStr: any = searchParams.get('search');
  const date: any = searchParams.get('date');
  const status: any = searchParams.get('status');
  const createdby: any = searchParams.get('created_by');

  const formik = useFormik({
    initialValues: {
      searchValue: '',
      dateValue: NULL,
      searchStatus: NULL,
      created_by: NULL,
    },
    onSubmit: (values) => {
      router.replace(
        `${ORG_ROUTE.CAMPAIGN}${`?search=${encodeURIComponent(
          values.searchValue
        )}&date=${getDateFormat(values.dateValue, 'YYYY-MM-DD')}&status=${
          values.searchStatus ? values.searchStatus?.['id'] : EMPTY_STRING
        }&created_by=${
          values.created_by ? values.created_by?.['id'] : EMPTY_STRING
        }`}`
      );
    },
  });

  useEffect(() => {
    formik.setFieldValue('searchValue', searchStr || EMPTY_STRING);
    formik.setFieldValue('dateValue', setDatePicker(date));
    formik.setFieldValue(
      'searchStatus',
      status
        ? _find(
            communicationCheckList.campaignStatusList,
            (item) => item.id == status
          )
        : NULL
    );
    formik.setFieldValue(
      'created_by',
      createdby
        ? _find(getCampaignStore(), (item) => item.id == createdby)
        : NULL
    );
  }, [searchStr, date, status, createdby]);

  const handleFilterReset = () => {
    formik.resetForm();
    router.replace(ORG_ROUTE.CAMPAIGN);
  };

  return (
    <Stack
      component={'form'}
      direction={'row'}
      flexWrap={'wrap'}
      width={'100%'}
      gap={'14px'}
      onSubmit={formik.handleSubmit}
    >
      <SearchInput
        formik={formik}
        name={`searchValue`}
        value={formik?.values?.searchValue}
        placeholder='Search'
        closeIcon={false}
        width={useMediaQuery(SCREEN_SOLUTION.MOBILE) ? '100%' : '200px'}
      />
      <DatePicker
        formik={formik}
        name='dateValue'
        height={46}
        label='Schedule Date (UTC)'
        placeHolder='Schedule Date (UTC)'
        ltop={-5}
        maxWidth={useMediaQuery(SCREEN_SOLUTION.MOBILE) ? '100%' : '200px'}
      />
      <SelectBox
        list={communicationCheckList.campaignStatusList}
        formik={formik}
        name={`searchStatus`}
        value={formik?.values?.searchStatus}
        label='Status'
        placeHolder='Status'
        optionKey='name'
        mb={'0'}
        ltop={-5}
        height={46}
        maxWidth={useMediaQuery(SCREEN_SOLUTION.MOBILE) ? '100%' : '200px'}
      />

      <SelectBox
        list={getCampaignStore()}
        formik={formik}
        name={`created_by`}
        value={formik?.values?.created_by}
        label='Created By'
        placeHolder='Created By'
        optionKey='name'
        mb={'0'}
        ltop={-5}
        height={46}
        maxWidth={useMediaQuery(SCREEN_SOLUTION.MOBILE) ? '100%' : '200px'}
      />
      <Stack direction={'row'} flexWrap={'wrap'} gap={'14px'}>
        <Button type={BUTTON_TYPE.SUBMIT} text='Filter' width={'auto'} />
        <Button
          className='outline-primary'
          text={'Clear'}
          onClick={handleFilterReset}
          width={'auto'}
        />
      </Stack>
    </Stack>
  );
};

export default Filter;
