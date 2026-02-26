'use client';

// Libraries
import { useState, useEffect } from 'react';
import { useSearchParams } from 'next/navigation';
import Box from '@mui/material/Box';
import moment from 'moment';
import _size from 'lodash/size';

// Common Components
import Filters from './filters';
import Table from './table';

// Utils
import { modulesAccess } from '@/utils/allowRoles';
import withRole from '@/utils/withRole';
import {
  EMPTY_ARRAY,
  UNDEFINED,
  NULL,
  LIMIT,
  EMPTY_STRING,
} from '@common/constants/defaults';
import Meta from '@/utils/meta';
import { biometricsTable } from '@/utils/breadcrumbList';
import { checkIsFilterEmpty } from '@common/helpers/defaults';
import { useBreadcrumb } from '@/utils/useBreadcrumb';
import { useServerToast } from '@/utils/serverError';

// Redux
import { useDispatch, useSelector, RootState } from '@/redux/store';
import { setAgeGenderPreventiveCareReportList } from '@/redux/slices/healthCheckupProgramSlice';

// API
import { useApiQueries } from '@/api';
import { endpoints } from '@/api/endpoints';

const AgeGenderPreventiveCareReport = () => {
  const { getPaginationQuery } = useApiQueries();

  useBreadcrumb('Report', biometricsTable);
  const searchParams = useSearchParams();
  const serverErrorToast = useServerToast();

  const page: any = searchParams.get('page');
  const limit: any = searchParams.get('limit');
  const currentPage = page === NULL ? 1 : parseInt(page);
  const currentLimit = limit === NULL ? LIMIT : parseInt(limit);

  const dispatch = useDispatch();
  const {
    ageGenderPreventiveCareReportList: {
      list,
      paginate,
      filters,
      sorting,
      refetch,
    },
  } = useSelector((state: RootState) => state.healthCheckupProgramReducer);

  const [loading, setLoading] = useState(false);
  const [downloadLoading, setDownloadLoading] = useState(false);
  const [filtersFlag, setFiltersFlag] = useState(false);
  const [filtersData, setFiltersData] = useState(UNDEFINED);
  const [sortingData] = useState({
    order: 'ASC',
    order_by: 'id',
  });

  const refresh = async (
    newPage: number,
    filters?: any,
    sorting: any = sortingData,
    limit?: number
  ) => {
    if (filters?.result_type === 2) {
      setDownloadLoading(true);
    } else {
      setLoading(true);
    }
    const paginateData = {
      // ...sorting,
      result_type: 1,
      ...filters,
      type: 'agegender',
      page: newPage || 1,
      limit: limit || LIMIT,
    };
    try {
      const response: any = await getPaginationQuery(
        endpoints?.healthCheckupProgram?.report?.healthCheckup,
        paginateData
      );
      setLoading(false);
      setDownloadLoading(false);
      if (response?.data?.success) {
        const {
          data: {
            data: { list, page, pages, limit, total },
          },
        } = response;
        return dispatch(
          setAgeGenderPreventiveCareReportList({
            list,
            paginate: {
              page,
              pages,
              limit,
              total,
            },
            filters: filters ? true : false,
            sorting: sorting,
            refetch: false,
          })
        );
      }
      dispatch(
        setAgeGenderPreventiveCareReportList({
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
      serverErrorToast(response);
    } catch (error) {
      setLoading(false);
      setDownloadLoading(false);
      return serverErrorToast(error);
    }
  };

  const setDefaultFilters = () => {
    const filters: any = {
      searchBy: searchParams.get('searchBy') || UNDEFINED,
      search_str: searchParams.get('search') || UNDEFINED,
      status: searchParams.get('status') || UNDEFINED,
      submission_date: searchParams.get('date')
        ? moment(searchParams.get('date'))
        : UNDEFINED,
    };
    const isEmpty = checkIsFilterEmpty(filters);
    if (!isEmpty) {
      setFiltersFlag(true);
      setFiltersData(filters);
      return filters;
    }
    return UNDEFINED;
  };

  useEffect(() => {
    const defaultFilters = setDefaultFilters();
    const checkFilters =
      (!defaultFilters && filters) || paginate?.page !== currentPage;
    if (_size(list) !== 0 && !checkFilters && !refetch) return;
    refresh(currentPage, defaultFilters, sortingData, currentLimit);
  }, []);

  const setFilters = (data: any) => {
    refresh(1, data || UNDEFINED);
    setFiltersFlag(data ? true : false);
    setFiltersData(data || UNDEFINED);
  };

  const resetFilters = () => {
    if (filtersFlag) {
      refresh(1);
      setFiltersFlag(false);
      setFiltersData(UNDEFINED);
    }
  };

  return (
    <Box>
      <Meta title='Age Gender Preventive Care Report' description='' />
      <Filters
        downloadLoading={downloadLoading}
        filtersFlag={filtersFlag}
        apply={setFilters}
        reset={resetFilters}
        downloadReport={() =>
          refresh(
            currentPage,
            { ...(filtersData ?? {}), result_type: 2 },
            sortingData,
            currentLimit
          )
        }
      />
      <Table
        loading={loading}
        filtersFlag={filtersFlag}
        currentPage={currentPage}
        currentLimit={currentLimit}
        ageGenderPreventiveCareReportList={list}
        sortingData={sorting}
        paginate={paginate}
        setLoading={setLoading}
        refresh={(newPage: any, sorting: any, limit: any) =>
          refresh(newPage, filtersData, sorting, limit)
        }
      />
    </Box>
  );
};

export default withRole(
  AgeGenderPreventiveCareReport,
  modulesAccess?.healthCheckupProgram?.report?.ageGenderPreventiveCareReport
);
