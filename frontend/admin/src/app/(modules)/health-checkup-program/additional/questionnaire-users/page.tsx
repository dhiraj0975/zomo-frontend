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
import { questionnaireUsers } from '@/utils/breadcrumbList';
import { useServerToast, useErrorToast } from '@/utils/serverError';
import { useBreadcrumb } from '@/utils/useBreadcrumb';
import { downloadXLSXFile } from '@common/helpers/document';

// API
import { useApiQueries } from '@/api';
import { endpoints } from '@/api/endpoints';

const QuestionnaireUsersReport = () => {
  const { getPaginationQuery } = useApiQueries();

  useBreadcrumb('Health Checkup Program', questionnaireUsers);
  const serverErrorToast = useServerToast();
  const errorToast = useErrorToast('error');

  const [loading, setLoading] = useState(false);
  const [downloadLoading, setDownloadLoading] = useState(false);
  const [tableLoading, setTableLoading] = useState(false);
  const [selectedOrganizationId, setSelectedOrganizationId] =
    useState(UNDEFINED);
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

  const clearList = () => {
    setReportDataList(EMPTY_ARRAY);
    setPaginate({
      page: 1,
      pages: 0,
      limit: LIMIT,
      total: 0,
    });
  };

  const refresh = async (
    newPage: number,
    filters?: any,
    sorting: any = sortingData,
    limit?: number,
    tableLoading?: any
  ) => {
    if (tableLoading === 'download') {
      setDownloadLoading(true);
    } else if (tableLoading) {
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
    setSelectedOrganizationId(filters?.org_id || UNDEFINED);
    try {
      const response: any = await getPaginationQuery(
        endpoints?.healthCheckupProgram?.report?.healthCheckup,
        paginateData
      );
      setLoading(false);
      setTableLoading(false);
      setDownloadLoading(false);
      if (response?.data?.success) {
        if (filters?.result_type === 2) {
          return downloadXLSXFile(
            response?.data?.data?.file_data,
            response?.data?.data?.file_name,
            response?.data?.data?.extension
          );
        }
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
        if (_size(list) === 0) {
          errorToast('No Record Found');
          clearList();
        }
        return;
      }
      clearList();
      serverErrorToast(response);
    } catch (error) {
      clearList();
      setLoading(false);
      setTableLoading(false);
      setDownloadLoading(false);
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
      <Meta title='Questionnaire Users' description='' />
      <Filters loading={loading} apply={setFilters} reset={resetFilters} />
      {(_size(reportDataList) > 0 || tableFiltersFlag) && (
        <Table
          selectedOrganizationId={selectedOrganizationId}
          loading={tableLoading}
          downloadLoading={downloadLoading}
          currentPage={paginate?.page}
          currentLimit={paginate?.limit}
          reportDataList={reportDataList}
          sortingData={sortingData}
          paginate={paginate}
          resetTableFilters={resetTableFilters}
          setResetTableFilters={setResetTableFilters}
          setLoading={() => {
            setTableFiltersFlag(true);
            setTableLoading(true);
          }}
          downloadReport={(filters: any) =>
            refresh(
              paginate?.page,
              { ...filtersData, ...filters },
              sortingData,
              paginate?.limit,
              'download'
            )
          }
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

export default withRole(
  QuestionnaireUsersReport,
  modulesAccess?.healthCheckupProgram?.additional?.questionnaireUsers
);
