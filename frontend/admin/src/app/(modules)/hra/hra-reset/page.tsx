'use client';

// Libraries
import { useState } from 'react';
import Box from '@mui/material/Box';
import _size from 'lodash/size';

// Common Components
import Filters from './filters';
import Table from './table';

// Utils
import { modulesAccess } from '@/utils/allowRoles';
import withRole from '@/utils/withRole';
import { UNDEFINED, EMPTY_ARRAY, LIMIT } from '@common/constants/defaults';
import Meta from '@/utils/meta';
import { hraReset } from '@/utils/breadcrumbList';
import { useServerToast, useErrorToast } from '@/utils/serverError';
import { useBreadcrumb } from '@/utils/useBreadcrumb';

// API
import { useApiQueries } from '@/api';
import { endpoints } from '@/api/endpoints';

const HRAReset = () => {
  const { getPaginationQuery } = useApiQueries();

  useBreadcrumb('Assessments', hraReset);
  const serverErrorToast = useServerToast();
  const successToast = useErrorToast('success');
  const errorToast = useErrorToast('error');

  const [loading, setLoading] = useState(false);
  const [tableLoading, setTableLoading] = useState(false);
  const [resetHraLoading, setSetHraLoading] = useState(false);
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
    tableLoading?: any,
    reset?: boolean
  ) => {
    if (tableLoading) {
      setTableFiltersFlag(true);
      setTableLoading(true);
    } else {
      setLoading(true);
    }
    const paginateData = {
      ...filters,
      page: newPage || 1,
      limit: limit || LIMIT,
      reset: reset ? 1 : UNDEFINED,
      flag_status: 1,
    };
    try {
      const response: any = await getPaginationQuery(
        endpoints?.hra?.hraReset,
        paginateData
      );
      setLoading(false);
      setTableLoading(false);
      setSetHraLoading(false);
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
        if (!reset && _size(list) === 0) errorToast('No records found.');
        if (reset) successToast('HRA has been reset successfully.');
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
      <Meta title='Assessments' description='' />
      <Filters loading={loading} apply={setFilters} reset={resetFilters} />
      {(_size(reportDataList) > 0 || tableFiltersFlag) && (
        <Table
          loading={tableLoading}
          currentPage={paginate?.page}
          currentLimit={paginate?.limit}
          reportDataList={reportDataList}
          sortingData={sortingData}
          paginate={paginate}
          resetTableFilters={resetTableFilters}
          setResetTableFilters={setResetTableFilters}
          resetHraLoading={resetHraLoading}
          resetHra={(filters: any) => {
            setSetHraLoading(true);
            refresh(
              paginate?.page,
              { ...filtersData, ...filters },
              sortingData,
              paginate?.limit,
              true,
              true
            );
          }}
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

export default withRole(HRAReset, modulesAccess?.hra?.hraReset);
