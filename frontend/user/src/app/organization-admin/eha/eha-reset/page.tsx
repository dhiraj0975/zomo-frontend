'use client';

import PageContainer from '@/components/Container/pageContainer';
import { Fragment, useState } from 'react';
import {
  BUTTON_TYPE,
  EMPTY_ARRAY,
  EMPTY_FIELD,
  EMPTY_STRING,
  LIMIT,
  NULL,
  SCREEN_SOLUTION,
  UNDEFINED,
} from '@common/constants/defaults';
import { useFormik } from 'formik';
import { useRouter, useSearchParams } from 'next/navigation';
import useAuth from '@/contexts/useAuth';
import { useErrorToast, useServerToast } from '@/utils/serverError';
import Stack from '@mui/material/Stack';
import TableCell from '@mui/material/TableCell';
import TableRow from '@mui/material/TableRow';
import SelectBox from '@/components/SelectBox';
import Button from '@/components/Button';
import useLangTranslation from '@/contexts/useLangTranslation';
import { ORG_ROUTE } from '@/utils/routeConstant';
import Grid from '@mui/material/Grid';
import {
  getDepartmentsList,
  getLocationsList,
} from '@/redux/actions/oragnizationActions/organization';
import { resetEha } from '@/redux/actions/oragnizationActions/eha';
import {
  getMultipleSelectBoxIds,
  setPageRoute,
} from '@common/helpers/defaults';
import _isEmpty from 'lodash/isEmpty';
import CustomTable from '@/components/Table';
import TableRowsLoader from '@/components/Table/tableRowsLoader';
import EmptyTable from '@/components/Table/EmptyTable';
import _map from 'lodash/map';
import _size from 'lodash/size';
import { ehaResetColumns } from '@/utils/tableColumns';
import useMediaQuery from '@mui/material/useMediaQuery';
import Filter from '@/components/Filter';
import WithRole from '@/utils/withRole';
import RadioButton from '@/components/RadioButton';
import { useApiQueries } from '@/api';
import { modulesAccess } from '@/utils/allowRoles';

const EHAReset = () => {
  const { getListQuery, getPaginationQuery } = useApiQueries();
  useLangTranslation({
    menu: ['OrgAdmin'],
    sub_menu: {
      OrgAdmin: ['Menu', 'Eha'],
    },
  });
  const router = useRouter();
  const { user } = useAuth();
  const isMobile = useMediaQuery(SCREEN_SOLUTION.MOBILE);
  const [loading, setLoading] = useState(false);
  const [departments, setDepartments] = useState(EMPTY_ARRAY);
  const [departmentsLoading, setDepartmentsLoading] = useState(false);
  const [locations, setLocations] = useState(EMPTY_ARRAY);
  const [locationsLoading, setLocationsLoading] = useState(false);
  const serverErrorToast = useServerToast();
  const successToast = useErrorToast('success');
  const errorToast = useErrorToast('error');

  const searchParams = useSearchParams();
  const paramsPage: any = searchParams.get('page');
  const currentPage = paramsPage === NULL ? 1 : parseInt(paramsPage);
  const paramsLimit: any = searchParams.get('limit');
  const currentLimit = paramsLimit === NULL ? LIMIT : parseInt(paramsLimit);
  const searchStr: any = searchParams.get('search');
  const [tableFiltersFlag, setTableFiltersFlag] = useState(false);
  const [paginateLoading, setPaginateLoading] = useState(false);
  const [paginate, setPaginate] = useState<any>({
    total: 0,
    pages: 0,
    page: 1,
    limit: LIMIT,
  });
  const [paginateData, setPaginateData] = useState<any>();

  const terminatedUserRadio = [
    {
      name: 'Include',
      value: 0,
    },
    {
      name: 'Exclude',
      value: 1,
    },
  ];

  const formik = useFormik({
    initialValues: {
      department_id: EMPTY_ARRAY,
      location_id: EMPTY_ARRAY,
      status: terminatedUserRadio[0]?.value,
      reset: false,
    },
    onSubmit: (values) => {
      setTableFiltersFlag(false);
      refreshData(currentPage, values, searchStr, currentLimit);
    },
  });

  const refreshData = async (
    page: any,
    values: any,
    search: any,
    limit: any = paginate.limit,
    tableLoading?: boolean,
    reset?: boolean
  ) => {
    if (tableLoading) {
      setTableFiltersFlag(true);
      setPaginateLoading(true);
    } else {
      setLoading(true);
    }
    const payload = {
      page: page,
      limit: limit,
      order_by: 'id',
      order: 'DESC',
      search_str: search || '',
      reset: reset ? 1 : UNDEFINED, // if data reset then pass 1
      org_id: `${user.org_id}`,
      dept_id: !_isEmpty(values.department_id)
        ? getMultipleSelectBoxIds(values?.department_id)
        : UNDEFINED,
      loc_id: !_isEmpty(values.location_id)
        ? getMultipleSelectBoxIds(values?.location_id)
        : UNDEFINED,
      flag_status: 2,
      status: values?.status || UNDEFINED,
    };
    const res = await resetEha(getPaginationQuery, payload);
    if (res?.success === 1) {
      if (!tableFiltersFlag && _isEmpty(res?.data?.list)) {
        errorToast('No Records Found');
      }
      setPaginateData(res?.data?.list);

      setPaginate({
        ...paginate,
        total: res?.data?.total,
        pages: res?.data?.pages,
        page: res?.data?.page,
        limit: res?.data?.limit,
      });
      if (reset) {
        setTableFiltersFlag(false);
        setPaginateData(EMPTY_ARRAY);
        successToast(res?.message);
      }
    } else {
      serverErrorToast(res);
    }
    setPaginateLoading(false);
    setLoading(false);
  };

  const getDepartments = async () => {
    setDepartmentsLoading(true);
    const res = await getDepartmentsList(getListQuery, {
      company_id: user.org_id,
      status: 1,
      order_by: 'id',
      order: 'ASC',
    });
    if (res?.success === 1) {
      setDepartments(res?.data);
    } else {
      serverErrorToast(res);
    }
    setDepartmentsLoading(false);
  };

  const getLocations = async () => {
    setLocationsLoading(true);
    const res = await getLocationsList(getListQuery, {
      company_id: user.org_id,
      status: 1,
      order_by: 'id',
      order: 'ASC',
    });
    if (res?.success === 1) {
      setLocations(res?.data);
    } else {
      serverErrorToast(res);
    }
    setLocationsLoading(false);
  };

  const handlePageChange = (page: number, limit: any) => {
    let route: any = setPageRoute(
      ORG_ROUTE.EHA_RESET,
      paginate.page,
      paginate.limit,
      page,
      limit
    );
    router.push(route);
    setPaginate({ ...paginate, page, limit });
  };

  const handleFilterSubmit = (values: any) => {
    router.replace(
      `${ORG_ROUTE.EHA_RESET}?search=${
        encodeURIComponent(values.searchValue) || ''
      }`
    );
    refreshData(
      currentPage,
      formik.values,
      values.searchValue,
      currentLimit,
      true
    );
  };

  const handleFilterReset = () => {
    router.replace(ORG_ROUTE.EHA_RESET);
    refreshData(1, formik.values, EMPTY_STRING, LIMIT, true);
  };

  return (
    <PageContainer moduleTitle='EHA' pageTitle='EHA Reset' plugin='Hra'>
      <Stack
        component={'form'}
        onSubmit={formik.handleSubmit}
        direction={'column'}
        gap={'16px'}
      >
        <Grid container rowSpacing={'16px'} columnSpacing={'24px'}>
          <Grid size={{ xs: 12, md: 6 }}>
            <SelectBox
              list={departments}
              loading={departmentsLoading}
              formik={formik}
              name={`department_id`}
              value={formik?.values?.department_id}
              label='Department'
              onDropdownOpen={getDepartments}
              optionKey='dept_name'
              mb={'0'}
              multiple
              filterSelectedOptions
              helperText='By default all departments are selected'
            />
          </Grid>
          <Grid size={{ xs: 12, md: 6 }}>
            <SelectBox
              list={locations}
              loading={locationsLoading}
              formik={formik}
              name={`location_id`}
              value={formik?.values?.location_id}
              onDropdownOpen={getLocations}
              label='Location'
              optionKey='location_name'
              mb={'0'}
              multiple
              filterSelectedOptions
              helperText='By default all locations are selected'
            />
          </Grid>
        </Grid>
        <RadioButton
          formik={formik}
          list={terminatedUserRadio}
          name='status'
          label={'Terminated Users'}
          size={'small'}
        />
        <Stack direction={'row'} mt={'8px'} gap={'14px'} flexWrap={'wrap'}>
          <Button
            type={BUTTON_TYPE.SUBMIT}
            loading={loading}
            text='Filter'
            minwidth={'fit-content'}
          />
          <Button
            className='outline-primary'
            text='Clear'
            onClick={() => {
              formik.resetForm();
              router.replace(ORG_ROUTE.EHA_RESET);
              setPaginateData(EMPTY_ARRAY);
              setTableFiltersFlag(false);
            }}
          />
        </Stack>
      </Stack>
      {(!_isEmpty(paginateData) || tableFiltersFlag) && (
        <Fragment>
          <Stack
            direction={{ xs: 'column', md: 'row' }}
            justifyContent={'space-between'}
            gap={'16px'}
          >
            <Filter
              handleSubmit={handleFilterSubmit}
              handleReset={handleFilterReset}
            />
            <Button
              onClick={() => {
                refreshData(
                  currentPage,
                  formik.values,
                  searchStr,
                  currentLimit,
                  true,
                  true
                );
              }}
              minwidth={isMobile ? '100%' : 'fit-content'}
              text='Reset EHA'
            />
          </Stack>
          <CustomTable
            col={ehaResetColumns}
            handlePageChange={handlePageChange}
            limit={paginate.limit}
            page={paginate?.page}
            totalRecords={paginate?.total}
            totalPages={paginate?.pages}
            pagination={true}
          >
            {paginateLoading ? (
              <TableRowsLoader
                columnNum={_size(ehaResetColumns)}
                rowsNum={LIMIT}
              />
            ) : _size(paginateData) === 0 ? (
              <EmptyTable colNum={_size(ehaResetColumns)} />
            ) : (
              _map(paginateData, (row, index) => (
                <TableRow key={row.id}>
                  <TableCell component='th' scope='row'>
                    {row?.id}
                  </TableCell>
                  <TableCell component='th' scope='row'>
                    {row?.full_name}
                  </TableCell>
                  <TableCell>{row?.company?.company_name}</TableCell>
                  <TableCell>
                    {row?.department?.dept_name || EMPTY_FIELD}
                  </TableCell>
                  <TableCell>
                    {row?.location?.location_name || EMPTY_FIELD}
                  </TableCell>
                </TableRow>
              ))
            )}
          </CustomTable>
        </Fragment>
      )}
    </PageContainer>
  );
};

export default WithRole(EHAReset, modulesAccess.eha, 'Hra');
