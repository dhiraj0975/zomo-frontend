'use client';

// Libraries
import { useState, useEffect } from 'react';
import { useSearchParams } from 'next/navigation';
import Box from '@mui/material/Box';
import _size from 'lodash/size';

// Common Components
import Filters from './filters';
import Table from './table';

// Utils
import { modulesAccess } from '@/utils/allowRoles';
import withRole from '@/utils/withRole';
import {
  UNDEFINED,
  EMPTY_ARRAY,
  LIMIT,
  NULL,
} from '@common/constants/defaults';
import Meta from '@/utils/meta';
import { ehaReport } from '@/utils/breadcrumbList';
import { useServerToast } from '@/utils/serverError';
import { getFiltersStore } from '@/utils/localStorage';
import { emotionalAggregateReport } from '@/utils/reportFilters';
import { useBreadcrumb } from '@/utils/useBreadcrumb';

// API
import { useApiQueries } from '@/api';

const EhaReport = () => {
  const { getPaginationQuery } = useApiQueries();

  useBreadcrumb('Admin / Emotional Assessments', ehaReport);
  const searchParams = useSearchParams();
  const serverErrorToast = useServerToast();

  const page: any = searchParams.get('page');
  const limit: any = searchParams.get('limit');
  const currentPage = page === NULL ? 1 : parseInt(page);
  const currentLimit = limit === NULL ? LIMIT : parseInt(limit);

  const [loading, setLoading] = useState(false);
  const [tableLoading, setTableLoading] = useState(false);
  const [resetTableFilters, setResetTableFilters] = useState(false);
  const [tableFiltersFlag, setTableFiltersFlag] = useState(false);
  const [filtersData, setFiltersData] = useState<any>(UNDEFINED);
  const [reportDataList, setReportDataList] = useState(EMPTY_ARRAY);
  const [sortingData, setSortingData] = useState({
    order: 'DESC',
    order_by: 'company.created',
  });
  const [paginate, setPaginate] = useState({
    page: 1,
    pages: 0,
    limit: LIMIT,
    total: 0,
  });

  const refresh = async (
    newPage: number,
    filters?: any,
    sorting: any = sortingData,
    limit?: number,
    tableLoading?: any
  ) => {
    if (tableLoading) {
      setTableFiltersFlag(true);
      setTableLoading(true);
    } else {
      setLoading(true);
    }
    const paginateData = {
      ...sorting,
      ...filters,
      page: newPage || 1,
      limit: limit || LIMIT,
    };
    try {
      const response: any = await getPaginationQuery(
        '/organization/paginate',
        paginateData
      );
      setLoading(false);
      setTableLoading(false);
      if (response?.data?.success) {
        const {
          data: {
            data: { list, page, pages, limit, total },
          },
        } = response;
        setPaginate({
          page,
          pages,
          limit,
          total,
        });
        setReportDataList(list);
        setSortingData(sorting);
        return;
      }
      setReportDataList(EMPTY_ARRAY);
      setPaginate({
        page: 1,
        pages: 0,
        limit: LIMIT,
        total: 0,
      });
      serverErrorToast(response);
    } catch (error) {
      setLoading(false);
      setTableLoading(false);
      return serverErrorToast(error);
    }
  };

  const setDefaultFilters = () => {
    const setFilters = getFiltersStore();
    const filters: any = {
      ...emotionalAggregateReport(setFilters),
      search_str: searchParams.get('search') || UNDEFINED,
    };
    setFiltersData(filters);
    return filters;
  };

  useEffect(() => {
    const setFilters = getFiltersStore();
    if (setFilters) {
      refresh(currentPage, setDefaultFilters(), sortingData, currentLimit);
    }
  }, []);

  const setFilters = (data: any) => {
    refresh(1, data);
    setFiltersData(data);
    setResetTableFilters(true);
    setTableFiltersFlag(false);
  };

  const resetFilters = () => {
    if (filtersData) {
      setReportDataList(EMPTY_ARRAY);
      setPaginate({
        page: 1,
        pages: 0,
        limit: LIMIT,
        total: 0,
      });
      setFiltersData(UNDEFINED);
      setResetTableFilters(true);
      setTableFiltersFlag(false);
    }
  };

  return (
    <Box>
      <Meta title='Admin / Emotional Assessments' description='' />
      <Filters loading={loading} apply={setFilters} reset={resetFilters} />
      {(_size(reportDataList) > 0 || tableFiltersFlag) && (
        <Table
          loading={tableLoading}
          currentPage={currentPage}
          currentLimit={currentLimit}
          reportDataList={reportDataList}
          sortingData={sortingData}
          paginate={paginate}
          resetTableFilters={resetTableFilters}
          setResetTableFilters={setResetTableFilters}
          refresh={(
            newPage: number,
            filters?: any,
            sorting: any = sortingData,
            limit?: any
          ) =>
            refresh(
              newPage,
              { ...filtersData, ...filters },
              sorting,
              limit,
              true
            )
          }
        />
      )}
    </Box>
  );
};

export default withRole(EhaReport, modulesAccess?.hra?.eha?.ehaReport);
