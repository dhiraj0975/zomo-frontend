'use client';

// Libraries
import { useState, useEffect } from 'react';
import { useSearchParams } from 'next/navigation';
import Box from '@mui/material/Box';
import moment from 'moment';
import _includes from 'lodash/includes';
import _size from 'lodash/size';

// Common Components
import Filters from './filters';
import Table from './table';

// Utils
import ROLE from '@common/constants/roles';
import { modulesAccess } from '@/utils/allowRoles';
import withRole from '@/utils/withRole';
import {
  UNDEFINED,
  EMPTY_ARRAY,
  LIMIT,
  DATE_FORMATE,
  NULL,
} from '@common/constants/defaults';
import Meta from '@/utils/meta';
import { activityApprovalsTable } from '@/utils/breadcrumbList';
import { useServerToast } from '@/utils/serverError';
import { checkIsFilterEmpty } from '@common/helpers/defaults';
import { useBreadcrumb } from '@/utils/useBreadcrumb';

// Hook
import useAuth from '@/contexts/useAuth';

// Redux
import { useDispatch, useSelector, RootState } from '@/redux/store';
import { setTableFilter } from '@/redux/slices/commonSlice';
import {
  setApprovalActivitiesList,
  setApprovalActivitiesListActions,
} from '@/redux/slices/myPlanSlice';

// API
import { useApiQueries } from '@/api';

const ActivityApprovals = () => {
  const { getPaginationQuery } = useApiQueries();
  const { userRole }: any = useAuth();
  const searchParams = useSearchParams();
  const serverErrorToast = useServerToast();

  const isGlobalCoach = _includes([ROLE.GLOBAL_COACH], userRole);
  useBreadcrumb('My Plan', activityApprovalsTable(isGlobalCoach));

  const page: any = searchParams.get('page');
  const limit: any = searchParams.get('limit');
  const currentPage = page === NULL ? 1 : parseInt(page);
  const currentLimit = limit === NULL ? LIMIT : parseInt(limit);

  const dispatch = useDispatch();
  const {
    approvalActivitiesList: { list, paginate, filters, sorting, refetch },
  } = useSelector((state: RootState) => state.myPlanReducer);

  const [loading, setLoading] = useState(false);
  const [filtersFlag, setFiltersFlag] = useState(false);
  const [filtersData, setFiltersData] = useState(UNDEFINED);
  const [sortingData] = useState({
    order: 'DESC',
    order_by: 'ca.id',
  });

  const refresh = async (
    newPage: number,
    filters?: any,
    sorting: any = sortingData,
    limit?: number
  ) => {
    setLoading(true);
    const paginateData = {
      ...sorting,
      ...filters,
      page: newPage || 1,
      limit: limit || LIMIT,
      flag_status: '1',
    };
    try {
      const response: any = await getPaginationQuery(
        '/my-plan/complete-activity/paginate',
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
          setApprovalActivitiesList({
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
        setApprovalActivitiesList({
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
      return serverErrorToast(error);
    }
  };

  const setDefaultFilters = () => {
    const filters: any = {
      search_str: searchParams.get('search') || UNDEFINED,
      status: searchParams.get('status') || UNDEFINED,
      filter_by: searchParams.get('searchBy') || UNDEFINED,
      upload_date: searchParams.get('uploadDate')
        ? moment(searchParams.get('uploadDate')).format(DATE_FORMATE.YYYY_MM_DD)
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

  useEffect(() => {
    dispatch(
      setTableFilter({ activityApprovals: `?${searchParams.toString()}` })
    );
  }, [searchParams]);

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
      <Meta title='My Plan' description='' />
      <Filters
        filtersFlag={filtersFlag}
        apply={setFilters}
        reset={resetFilters}
      />
      <Table
        loading={loading}
        filtersFlag={filtersFlag}
        currentPage={currentPage}
        currentLimit={currentLimit}
        activitiesList={list}
        sortingData={sorting}
        paginate={paginate}
        setLoading={setLoading}
        refresh={(newPage: any, sorting: any, limit: any) =>
          refresh(newPage, filtersData, sorting, limit)
        }
        setApprovalActivitiesListActions={(actionsDetails: any) =>
          dispatch(setApprovalActivitiesListActions(actionsDetails))
        }
      />
    </Box>
  );
};

export default withRole(
  ActivityApprovals,
  modulesAccess?.myPlan?.activityApprovals?.list
);
