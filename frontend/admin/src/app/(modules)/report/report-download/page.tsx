'use client';

// Libraries
import { useEffect, useState } from 'react';
import { useSearchParams } from 'next/navigation';
import Box from '@mui/material/Box';
import _size from 'lodash/size';

// Common Components
import Filters from './filters';
import Table from './table';

// Utils
import Meta from '@/utils/meta';
import { modulesAccess } from '@/utils/allowRoles';
import withRole from '@/utils/withRole';
import {
  EMPTY_ARRAY,
  EMPTY_STRING,
  UNDEFINED,
  LIMIT,
  NULL,
} from '@common/constants/defaults';
import { reportDownloadTable } from '@/utils/breadcrumbList';
import { useServerToast } from '@/utils/serverError';
import { checkIsFilterEmpty } from '@common/helpers/defaults';
import { useBreadcrumb } from '@/utils/useBreadcrumb';
import { REPORT_TYPE } from '@/components/Report/mockData';

// Redux
import { useDispatch, useSelector, RootState } from '@/redux/store';
import { setTableFilter } from '@/redux/slices/commonSlice';
import {
  setReportDownloadList,
  setReportDownloadListActions,
} from '@/redux/slices/reportSlice';

// API
import { useApiQueries } from '@/api';
import { endpoints } from '@/api/endpoints';

const ReportDownload = () => {
  const { getPaginationQuery } = useApiQueries();

  useBreadcrumb('Report', reportDownloadTable);
  const searchParams: any = useSearchParams();
  const serverErrorToast = useServerToast();

  const page: any = searchParams.get('page');
  const limit: any = searchParams.get('limit');
  const currentPage = page === NULL ? 1 : parseInt(page);
  const currentLimit = limit === NULL ? LIMIT : parseInt(limit);

  const dispatch = useDispatch();
  const {
    reportDownloadList: { list, paginate, filters, sorting, refetch },
  } = useSelector((state: RootState) => state.reportReducer);

  const [loading, setLoading] = useState(false);
  const [filtersFlag, setFiltersFlag] = useState(false);
  const [filtersData, setFiltersData] = useState<any>(UNDEFINED);
  const [sortingData] = useState({
    order: 'DESC',
    order_by: '',
  });

  const clearList = () => {
    dispatch(
      setReportDownloadList({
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

  const endPointMap: Record<number, string> = {
    [REPORT_TYPE.INCENTIVE]: endpoints?.report?.paginate?.incentive,
    [REPORT_TYPE.MY_PLAN]: endpoints?.report?.paginate?.myPlan,
    [REPORT_TYPE.ANNUAL_COHORT]: endpoints?.report?.paginate?.annual,
    [REPORT_TYPE.HRA_COHORT]: endpoints?.report?.paginate?.cohortHRA,
  };

  const refresh = async (
    newPage: number,
    filters?: any,
    sorting: any = sortingData,
    limit?: number
  ) => {
    setLoading(true);
    const paginateData = {
      ...sorting,
      // ...filters,
      page: newPage || 1,
      limit: limit || LIMIT,
    };
    try {
      const response: any = await getPaginationQuery(
        endPointMap[filters?.report] ?? EMPTY_STRING,
        paginateData
      );
      setLoading(false);
      if (response?.data?.success) {
        const {
          data: {
            data: { list, page, pages, limit, total },
          },
        } = response;
        return dispatch(
          setReportDownloadList({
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
      clearList();
      serverErrorToast(response);
    } catch (error) {
      setLoading(false);
      clearList();
      return serverErrorToast(error);
    }
  };

  const setDefaultFilters = () => {
    const filters: any = {
      report: searchParams.get('report')
        ? parseInt(searchParams.get('report'))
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
    if (defaultFilters) {
      const checkFilters =
        (!defaultFilters && filters) || paginate?.page !== currentPage;
      if (_size(list) !== 0 && !checkFilters && !refetch) return;
      refresh(currentPage, defaultFilters, sortingData, currentLimit);
    } else {
      clearList();
    }
  }, []);

  useEffect(() => {
    dispatch(setTableFilter({ reportDownload: `?${searchParams.toString()}` }));
  }, [searchParams]);

  const setFilters = (data: any) => {
    if (!data && filtersFlag) {
      clearList();
    } else {
      refresh(1, data || UNDEFINED);
    }
    setFiltersFlag(data ? true : false);
    setFiltersData(data || UNDEFINED);
  };

  const resetFilters = () => {
    if (filtersFlag) {
      clearList();
      setFiltersFlag(false);
      setFiltersData(UNDEFINED);
    }
  };

  return (
    <Box>
      <Meta title='Report Download' description='' />
      <Filters
        filtersFlag={filtersFlag}
        apply={setFilters}
        reset={resetFilters}
      />
      <Table
        selectedReports={filtersData?.report || 1}
        loading={loading}
        filtersFlag={filtersFlag}
        currentPage={currentPage}
        currentLimit={currentLimit}
        reportDownloadList={list}
        sortingData={sorting}
        paginate={paginate}
        refresh={(newPage: any, sorting: any, limit: any) =>
          refresh(newPage, filtersData, sorting, limit)
        }
        setReportDownloadListActions={(actionsDetails: any) =>
          dispatch(setReportDownloadListActions(actionsDetails))
        }
      />
    </Box>
  );
};

export default withRole(
  ReportDownload,
  modulesAccess?.report?.reportDownload?.list
);
