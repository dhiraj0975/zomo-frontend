'use client';

// Libraries
import { useState, useEffect } from 'react';
import { useSearchParams, useParams } from 'next/navigation';
import Box from '@mui/material/Box';
import _includes from 'lodash/includes';
import _size from 'lodash/size';

// Common Components
import LoadingScreen from '@/components/Loader';
import Filters from './filters';
import Table from './table';

// Utils
import ROLE from '@common/constants/roles';
import { modulesAccess } from '@/utils/allowRoles';
import withRole from '@/utils/withRole';
import {
  UNDEFINED,
  EMPTY_ARRAY,
  EMPTY_FIELD,
  LIMIT,
  NULL,
} from '@common/constants/defaults';
import Meta from '@/utils/meta';
import { allAssignedPlansTable } from '@/utils/breadcrumbList';
import { useServerToast, useErrorToast } from '@/utils/serverError';
import { checkIsFilterEmpty } from '@common/helpers/defaults';
import { useBreadcrumb } from '@/utils/useBreadcrumb';

// Hook
import useAuth from '@/contexts/useAuth';

// Redux
import { useDispatch, useSelector, RootState } from '@/redux/store';
import {
  setTableFilter,
  setOrganizationDetailsForBreadcrumb,
} from '@/redux/slices/commonSlice';
import { setAssignPlansList } from '@/redux/slices/myPlanSlice';

// API
import { useApiQueries } from '@/api';
const AllAssignedPlans = () => {
  const params = useParams<{
    organizationId: string;
  }>();
  const organizationId = params?.organizationId
    ? parseInt(params?.organizationId)
    : NULL;

  const { getPaginationQuery, getOneQuery } = useApiQueries();
  const { userRole }: any = useAuth();
  const searchParams = useSearchParams();
  const serverErrorToast = useServerToast();
  const errorToast = useErrorToast('error');

  const isGlobalCoach = _includes([ROLE.GLOBAL_COACH], userRole);

  const page: any = searchParams.get('page');
  const limit: any = searchParams.get('limit');
  const currentPage = page === NULL ? 1 : parseInt(page);
  const currentLimit = limit === NULL ? LIMIT : parseInt(limit);

  const dispatch = useDispatch();
  const {
    assignPlansList: { list, paginate, filters, sorting, refetch, orgId },
  } = useSelector((state: RootState) => state.myPlanReducer);
  const { organizationDetails } = useSelector(
    (state: RootState) => state.commonReducer
  );

  const [loading, setLoading] = useState(false);
  const [tableLoading, setTableLoading] = useState(false);
  const [filtersFlag, setFiltersFlag] = useState(false);
  const [filtersData, setFiltersData] = useState(UNDEFINED);
  const [sortingData] = useState({
    order: 'DESC',
    order_by: 'mp.name',
  });

  useBreadcrumb(
    'My Plan',
    allAssignedPlansTable({
      isRole: isGlobalCoach,
      organizationName: `${organizationDetails?.company_name || EMPTY_FIELD}`,
    })
  );

  const refresh = async (
    newPage: number,
    filters?: any,
    sorting: any = sortingData,
    limit?: number
  ) => {
    setTableLoading(true);
    const paginateData = {
      ...sorting,
      ...filters,
      page: newPage || 1,
      limit: limit || LIMIT,
      org_id: organizationId,
      filter_by: 'plan_name',
    };
    try {
      const response: any = await getPaginationQuery(
        '/my-plan/assign-plan/paginate',
        paginateData
      );
      setTableLoading(false);
      if (response?.data?.success) {
        const {
          data: {
            data: { list, page, pages, limit, total },
          },
        } = response;
        return dispatch(
          setAssignPlansList({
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
            orgId: organizationId,
          })
        );
      }
      dispatch(
        setAssignPlansList({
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
          orgId: organizationId,
        })
      );
      serverErrorToast(response);
    } catch (error) {
      setTableLoading(false);
      return serverErrorToast(error);
    }
  };

  const setDefaultFilters = () => {
    const filters: any = {
      search_str: searchParams.get('search') || UNDEFINED,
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
    if (!organizationId) {
      setLoading(true);
      return errorToast('Organization id is required.');
    }
    const defaultFilters = setDefaultFilters();
    const checkFilters =
      (!defaultFilters && filters) || paginate?.page !== currentPage;
    if (
      _size(list) !== 0 &&
      !checkFilters &&
      !refetch &&
      organizationId === orgId
    )
      return;
    dispatch(
      setOrganizationDetailsForBreadcrumb(
        { orgId: organizationId, title: 'My Plan', isRole: isGlobalCoach },
        allAssignedPlansTable,
        getOneQuery
      )
    );
    refresh(currentPage, defaultFilters, sortingData, currentLimit);
  }, []);

  useEffect(() => {
    dispatch(
      setTableFilter({ allAssignedPlansTable: `?${searchParams.toString()}` })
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

  if (loading) return <LoadingScreen />;

  return (
    <Box>
      <Meta title='My Plan' description='' />
      <Filters
        organizationId={organizationId}
        filtersFlag={filtersFlag}
        apply={setFilters}
        reset={resetFilters}
      />
      <Table
        organizationId={organizationId}
        loading={tableLoading}
        filtersFlag={filtersFlag}
        currentPage={currentPage}
        currentLimit={currentLimit}
        plansList={list}
        sortingData={sorting}
        paginate={paginate}
        setLoading={setTableLoading}
        refresh={(newPage: any, sorting: any, limit: any) =>
          refresh(newPage, filtersData, sorting, limit)
        }
      />
    </Box>
  );
};

export default withRole(
  AllAssignedPlans,
  modulesAccess?.myPlan?.assignPlan?.viewPlan?.list
);
