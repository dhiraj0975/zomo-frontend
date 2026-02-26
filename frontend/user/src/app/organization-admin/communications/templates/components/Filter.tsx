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
import SearchInput from '@/components/Input/searchInput';
import { ORG_ROUTE } from '@/utils/routeConstant';
import { useRouter, useSearchParams } from 'next/navigation';
import { communicationCheckList } from '@common/mocks/communication';
import _find from 'lodash/find';

const Filter = () => {
  const router = useRouter();
  const searchParams = useSearchParams();
  const searchStr: any = searchParams.get('search');
  const type: any = searchParams.get('type');
  const status: any = searchParams.get('status');
  const templateType: any = searchParams.get('templateType');

  const formik = useFormik({
    initialValues: {
      searchValue: EMPTY_STRING,
      searchStatus: NULL,
      templateType: NULL,
      type: NULL,
    },
    onSubmit: (values) => {
      router.replace(
        `${ORG_ROUTE.TEMPLATES}${`?search=${encodeURIComponent(
          values.searchValue
        )}&status=${
          values.searchStatus ? values.searchStatus?.['id'] : EMPTY_STRING
        }&type=${
          values.type ? values.type?.['id'] : EMPTY_STRING
        }&templateType=${
          values.templateType ? values.templateType?.['id'] : EMPTY_STRING
        }`}`
      );
    },
  });

  useEffect(() => {
    formik.setFieldValue('searchValue', searchStr || EMPTY_STRING);
    formik.setFieldValue(
      'type',
      type ? _find(communicationCheckList.typeList, { id: Number(type) }) : NULL
    );
    formik.setFieldValue(
      'searchStatus',
      status
        ? _find(communicationCheckList.statusList, { id: Number(status) })
        : NULL
    );
    formik.setFieldValue(
      'templateType',
      templateType
        ? _find(communicationCheckList.templateTypeList, {
            id: Number(templateType),
          })
        : NULL
    );
  }, [searchStr, type, status, templateType]);

  const handleFilterReset = () => {
    formik.resetForm();
    router.replace(ORG_ROUTE.TEMPLATES);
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
      <SelectBox
        list={communicationCheckList.statusList}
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
        list={communicationCheckList.typeList}
        formik={formik}
        name={`type`}
        value={formik?.values?.type}
        label='Type'
        placeHolder='Type'
        optionKey='name'
        mb={'0'}
        ltop={-5}
        height={46}
        maxWidth={useMediaQuery(SCREEN_SOLUTION.MOBILE) ? '100%' : '200px'}
      />
      <SelectBox
        list={communicationCheckList.templateTypeList}
        formik={formik}
        name={`templateType`}
        value={formik?.values?.templateType}
        label='Template Type'
        placeHolder='Template Type'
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
