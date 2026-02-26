'use client';

// Libraries
import { useState } from 'react';
import { useRouter } from 'next/navigation';
import Box from '@mui/material/Box';
import _size from 'lodash/size';
import _includes from 'lodash/includes';

// Common Components
import Filters from './filters';
import Table from './table';
import AggregateTable from './table/aggregateTable';
import HealthTable from './table/healthTable/index';
import { getPaginatedData } from '@/components/Report/handlePagination';

// Utils
import { modulesAccess } from '@/utils/allowRoles';
import withRole from '@/utils/withRole';
import {
  EMPTY_ARRAY,
  UNDEFINED,
  LIMIT,
  NULL,
} from '@common/constants/defaults';
import Meta from '@/utils/meta';
import { addReport } from '@/utils/breadcrumbList';
import { useErrorToast, useServerToast } from '@/utils/serverError';
import { useBreadcrumb } from '@/utils/useBreadcrumb';
import { downloadCSVFile, downloadXLSXFile } from '@common/helpers/document';
import { decrypt } from '@/utils/crypto';
import { REPORT_TYPE } from '@/components/Report/mockData';

// Redux
import { useDispatch } from '@/redux/store';
import { setReportDownloadListRefetch } from '@/redux/slices/reportSlice';

// API
import { useApiQueries } from '@/api';

const AddReport = () => {
  useBreadcrumb('Add Report', addReport);

  const { getPaginationQuery } = useApiQueries();
  const dispatch = useDispatch();
  const router = useRouter();
  const serverErrorToast = useServerToast();
  const successToast = useErrorToast('success');
  const errorToast = useErrorToast('error');

  const [loading, setLoading] = useState(false);
  const [tableLoading, setTableLoading] = useState(false);
  const [downloadLoading, setDownloadLoading] = useState(false);
  const [resetTableFilters, setResetTableFilters] = useState(false);
  const [tableFiltersFlag, setTableFiltersFlag] = useState(false);
  const [filtersData, setFiltersData] = useState<any>(UNDEFINED);
  const [reportDataList, setReportDataList] = useState(EMPTY_ARRAY);
  const [challengeDetails, setChallengeDetails] = useState(NULL);
  const [detailsReport, setDetailsReport] = useState(NULL);
  const [sortingData, setSortingData] = useState({
    order: 'DESC',
    order_by: 'company.created',
  });
  const [paginate, setPaginate] = useState({
    header: NULL,
    page: 1,
    pages: 0,
    limit: LIMIT,
    total: 0,
  });

  const clearList = () => {
    setReportDataList(EMPTY_ARRAY);
    setPaginate({
      header: NULL,
      page: 1,
      pages: 0,
      limit: LIMIT,
      total: 0,
    });
  };

  const downloadFile = (data: any) => {
    if (data?.extension === 'csv') {
      const decrypted = decrypt(data?.file_data);
      downloadCSVFile(decrypted, data?.file_name, data?.extension);
    } else {
      downloadXLSXFile(data?.file_data, data?.file_name, data?.extension);
    }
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
    try {
      const response: any = await getPaginatedData(
        newPage,
        filters,
        limit,
        getPaginationQuery
      );
      setLoading(false);
      setTableLoading(false);
      setDownloadLoading(false);
      if (response?.data?.success) {
        if (
          filters?.goto_back ||
          (filters?.report?.id === 1 && filters?.result_type === 2)
        ) {
          dispatch(setReportDownloadListRefetch(true));
          successToast(response?.data?.message);
          return router.push(
            `/report/report-download?report=${filters?.report?.id}`
          );
        }
        if (filters?.result_type === 2)
          return downloadFile(response?.data?.data);
        if (
          _includes(
            [
              REPORT_TYPE.HEALTH,
              REPORT_TYPE.HCP_AGGREGATE_RESULT,
              REPORT_TYPE.HCP_HEALTH,
              REPORT_TYPE.HRA_EHA,
            ],
            filters?.report?.id
          )
        ) {
          return setDetailsReport(response?.data?.data);
        }
        const {
          data: {
            data: { header, list, page, pages, limit, total },
          },
        } = response;
        setPaginate({
          header: _size(header) === 0 ? paginate?.header : header,
          page,
          pages,
          limit,
          total,
        });
        setReportDataList(list);
        setSortingData(sorting);
        setChallengeDetails(response?.data?.data?.details);
        if (!filters?.search_str && _size(list) === 0) {
          if (filters?.reset) {
            successToast(response?.data?.message);
          } else {
            errorToast('No Record Found');
          }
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
        header: NULL,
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

  const clearAllState = () => {
    setReportDataList(EMPTY_ARRAY);
    setChallengeDetails(NULL);
    setDetailsReport(NULL);
  };

  return (
    <Box>
      <Meta title='Add Report' description='' />
      <Filters
        loading={loading}
        apply={setFilters}
        reset={resetFilters}
        setLoading={setLoading}
        clearAllState={clearAllState}
        downloadFile={downloadFile}
      />
      {(_size(reportDataList) > 0 || tableFiltersFlag) && (
        <Table
          loading={tableLoading}
          setTableLoading={setTableLoading}
          downloadLoading={downloadLoading}
          reportFilters={filtersData}
          reportId={filtersData?.report?.id}
          organizationId={filtersData?.organization?.id}
          currentPage={paginate?.page}
          currentLimit={paginate?.limit}
          challengeDetails={challengeDetails}
          reportDataList={reportDataList}
          sortingData={sortingData}
          paginate={paginate}
          resetTableFilters={resetTableFilters}
          setResetTableFilters={setResetTableFilters}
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
              {
                ...filtersData,
                ...filters,
              },
              sorting,
              limit,
              true
            )
          }
        />
      )}
      {detailsReport &&
        _includes(
          [REPORT_TYPE.HEALTH, REPORT_TYPE.HCP_HEALTH, REPORT_TYPE.HRA_EHA],
          filtersData?.report?.id
        ) && (
          <HealthTable
            reportId={filtersData?.report?.id}
            loading={loading}
            detailsReport={detailsReport}
            downloadLoading={downloadLoading}
            downloadReport={(filters: any) =>
              refresh(
                paginate?.page,
                { ...filtersData, ...filters },
                sortingData,
                paginate?.limit,
                'download'
              )
            }
          />
        )}
      {detailsReport &&
        filtersData?.report?.id === REPORT_TYPE.HCP_AGGREGATE_RESULT && (
          <AggregateTable loading={loading} detailsReport={detailsReport} />
        )}
    </Box>
  );
};

export default withRole(
  AddReport,
  modulesAccess?.report?.reportDownload?.addReport
);
