'use client';

import Button from '@/components/Button';
import PageContainer from '@/components/Container/pageContainer';
import { ORG_ROUTE } from '@/utils/routeConstant';
import { useRouter, useSearchParams } from 'next/navigation';
import React, { useEffect, useState } from 'react';
import RequestedReportTable from './components/RequestedReportTable';
import RequestedReportFilter from './components/RequestedReportFilter';
import useLangTranslation from '@/contexts/useLangTranslation';
import {
  EMPTY_ARRAY,
  LIMIT,
  NULL,
  UNDEFINED,
} from '@common/constants/defaults';
import WithRole from '@/utils/withRole';
import { modulesAccess } from '@/utils/allowRoles';
import { dispatch, RootState, useSelector } from '@/redux/store';
import useAuth from '@/contexts/useAuth';
import { useErrorToast, useServerToast } from '@/utils/serverError';
import { useApiQueries } from '@/api';
import {
  setReportDownloadPaginate,
  setReportDownloadPaginateActions,
} from '@/redux/slices/organizationSlices/reportSlice';
import { FetchReportPagination } from './components/FetchReportPagination';
import { checkIsFilterEmpty, setPageRoute } from '@common/helpers/defaults';
import { setTableFilter } from '@/redux/slices/commonSlice';
import _size from 'lodash/size';

const ReportDownload = () => {
  const { deleteQuery, getPaginationQuery } = useApiQueries();
  const router = useRouter();
  const { user } = useAuth();
  const [loading, setLoading] = useState(false);
  const serverErrorToast = useServerToast();
  const [filtersData, setFiltersData] = useState<any>(UNDEFINED);
  const searchParams: any = useSearchParams();
  const paramsPage: any = searchParams.get('page');
  const currentPage = paramsPage === NULL ? 1 : parseInt(paramsPage);
  const paramsLimit: any = searchParams.get('limit');
  const currentLimit = paramsLimit === NULL ? LIMIT : parseInt(paramsLimit);
  const {
    reportDownloadPaginate: { list, paginate, filters, refetch, current },
  } = useSelector((state: RootState) => state.report);
  const [sortingData] = useState({
    order: 'DESC',
    order_by: '',
  });
  useLangTranslation({
    menu: ['OrgAdmin'],
    sub_menu: {
      OrgAdmin: ['Menu', 'Reports'],
    },
  });

  const setDefaultFilters = () => {
    const filters: any = {
      report: searchParams.get('report')
        ? parseInt(searchParams.get('report'))
        : UNDEFINED,
    };
    const isEmpty = checkIsFilterEmpty(filters);
    if (!isEmpty) {
      setFiltersData(filters);
      return filters;
    }
    return UNDEFINED;
  };

  const clearList = () => {
    dispatch(
      setReportDownloadPaginate({
        list: EMPTY_ARRAY,
        paginate: {
          page: 1,
          pages: 0,
          limit: LIMIT,
          total: 0,
        },
        filters: false,
        sorting: sortingData,
        refresh: false,
      })
    );
  };

  const refresh = async (
    page: number,
    filters?: any,
    sorting: any = sortingData,
    limit: number = LIMIT
  ) => {
    const payload = {
      page,
      limit,
      org_id: user?.org_id,
      role_id: user?.role_id,
      ...filters,
      ...sorting,
    };

    setLoading(true);

    const res = await FetchReportPagination(
      filters,
      getPaginationQuery,
      payload
    );
    if (res?.success === 1) {
      dispatch(
        setReportDownloadPaginate({
          list: res?.data?.list,
          paginate: {
            page: res?.data?.page,
            pages: res?.data?.pages,
            limit: res?.data?.limit,
            total: res?.data?.total,
          },
          filters: filters ? true : false,
          sorting: sorting,
          refetch: false,
        })
      );
    } else {
      clearList();
      serverErrorToast(res);
    }
    setLoading(false);
  };

  useEffect(() => {
    dispatch(setTableFilter({ reports: `?${searchParams.toString()}` }));
  }, [searchParams]);

  useEffect(() => {
    const defaultFilters = setDefaultFilters();
    const checkFilters =
      (!defaultFilters && filters) || paginate?.page !== currentPage;
    if (_size(list) !== 0 && !checkFilters && !refetch) return;
    refresh(currentPage, defaultFilters, sortingData, currentLimit);
  }, []);

  const handleFilterSubmit = (values: any) => {
    const data = {
      report: values.searchReportOption?.id || UNDEFINED,
    };
    setFiltersData(data);
    refresh(1, data);
    router.replace(
      `${ORG_ROUTE.REPORT_DOWNLOAD}?report=${data?.report || ''}&page=1&limit=${
        paginate.limit
      }`
    );
  };

  const handlePageChange = (page: number, limit: any) => {
    refresh(page, filtersData, sortingData, limit);
    let route: any = setPageRoute(
      ORG_ROUTE.REPORT_DOWNLOAD,
      paginate.page,
      paginate.limit,
      page,
      limit
    );
    router.push(route);
  };

  return (
    <PageContainer moduleTitle='Report' pageTitle='Report Download'>
      <RequestedReportFilter
        setFiltersData={setFiltersData}
        handleSubmit={handleFilterSubmit}
      />
      <RequestedReportTable
        selectedReports={filtersData?.report || 1}
        handlePageChange={handlePageChange}
        loading={loading}
        setReportDownloadPaginateActions={(actionsDetails: any) =>
          dispatch(setReportDownloadPaginateActions(actionsDetails))
        }
      />
    </PageContainer>
  );
};

export default WithRole(ReportDownload, modulesAccess.reports);
