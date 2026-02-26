'use client';

// Libraries
import { useState, useEffect } from 'react';
import { useSearchParams, useRouter, useParams } from 'next/navigation';
import Typography from '@mui/material/Typography';
import Box from '@mui/material/Box';
import _includes from 'lodash/includes';
import _size from 'lodash/size';

// Common Components
import LoadingScreen from '@/components/Loader';
import AddPlan from './addPlan';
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
  EMPTY_STRING,
  LIMIT,
  NULL,
} from '@common/constants/defaults';
import Meta from '@/utils/meta';
import { assignPlanAdd } from '@/utils/breadcrumbList';
import { useServerToast, useErrorToast } from '@/utils/serverError';
import {
  checkIsFilterEmpty,
  currentRoleIsSuperAdmin,
} from '@common/helpers/defaults';
import { useBreadcrumb } from '@/utils/useBreadcrumb';

// Redux
import { useDispatch, useSelector, RootState } from '@/redux/store';
import {
  setTableFilter,
  setOrganizationDetailsForBreadcrumb,
} from '@/redux/slices/commonSlice';
import {
  setAddAssignPlanList,
  setAddAssignPlanListActions,
} from '@/redux/slices/myPlanSlice';

// Hook
import useAuth from '@/contexts/useAuth';

// API
import { useApiQueries } from '@/api';

const AssignPlan = () => {
  const params = useParams<{
    organizationId: string;
  }>();
  const organizationId = params?.organizationId
    ? parseInt(params?.organizationId)
    : NULL;

  const { getPaginationQuery, getOneQuery } = useApiQueries();
  const { userRole }: any = useAuth();
  const router = useRouter();
  const searchParams = useSearchParams();
  const serverErrorToast = useServerToast();
  const errorToast = useErrorToast('error');

  const isGlobalCoach = _includes([ROLE.GLOBAL_COACH], userRole);
  const isSuperAdmin = currentRoleIsSuperAdmin(userRole);
  const tab: any = searchParams.get('tab');
  const currentTab = tab === NULL ? 0 : parseInt(tab);

  const dispatch = useDispatch();
  const {
    addAssignPlanList: { list, paginate, filters, sorting, refetch, orgId },
  } = useSelector((state: RootState) => state.myPlanReducer);
  const { organizationDetails } = useSelector(
    (state: RootState) => state.commonReducer
  );

  const page: any = searchParams.get('page');
  const limit: any = searchParams.get('limit');
  const currentPage = page === NULL ? 1 : parseInt(page);
  const currentLimit = limit === NULL ? LIMIT : parseInt(limit);

  const [loading, setLoading] = useState(false);
  const [tableLoading, setTableLoading] = useState(false);
  const [activeTab, setActiveTab] = useState(currentTab);
  const [createPlanId, setCreatePlanId] = useState<number | null>(NULL);
  const [filtersFlag, setFiltersFlag] = useState(false);
  const [filtersData, setFiltersData] = useState(UNDEFINED);
  const [editDetails, setEditDetails] = useState(NULL);
  const [sortingData] = useState({
    order: 'ASC',
    order_by: 'mp.name',
  });

  useBreadcrumb(
    'My Plan',
    assignPlanAdd({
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
          setAddAssignPlanList({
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
        setAddAssignPlanList({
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
        assignPlanAdd,
        getOneQuery
      )
    );
    refresh(currentPage, defaultFilters, sortingData, currentLimit);
  }, []);

  useEffect(() => {
    dispatch(setTableFilter({ addPlanList: `?${searchParams.toString()}` }));
  }, [searchParams]);

  // Browser Back Button Logic
  useEffect(() => {
    if (currentTab !== activeTab) {
      if (currentTab === 0) setCreatePlanId(NULL);
      setActiveTab(currentTab);
    }
  }, [currentTab]);

  const handleTabChange = (tab: number) => {
    setActiveTab(tab);
    const query: Record<string, string> = {};
    if (tab > 0) query.tab = String(tab);
    const queryString = new URLSearchParams(query).toString();
    const url = `/my-plan/assign-plan/${organizationId}/add-plan${
      queryString ? `?${queryString}` : EMPTY_STRING
    }`;
    router.push(url);
  };
  // Browser Back Button Logic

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
      <Meta title='Assign Plan' description='' />
      <AddPlan
        organizationId={organizationId}
        editDetails={editDetails}
        setEditDetails={setEditDetails}
        refresh={() =>
          refresh(currentPage, filtersData, sortingData, currentLimit)
        }
        createPlanId={createPlanId}
        setCreatePlanId={(value: any) => {
          setCreatePlanId(value);
          handleTabChange(value ? 1 : 0);
        }}
      />
      {!createPlanId && (
        <Box>
          <Typography variant='h2' marginTop={3.75} marginBottom={2}>
            Assign Plan Listing
          </Typography>
          <Filters
            organizationId={organizationId}
            filtersFlag={filtersFlag}
            apply={setFilters}
            reset={resetFilters}
          />
          <Table
            userRole={userRole}
            isSuperAdmin={isSuperAdmin}
            organizationId={organizationId}
            loading={tableLoading}
            currentPage={currentPage}
            currentLimit={currentLimit}
            assignPlanList={list}
            sortingData={sorting}
            paginate={paginate}
            setLoading={setTableLoading}
            setEditDetails={setEditDetails}
            refresh={(newPage: any, sorting: any, limit: any) =>
              refresh(newPage, filtersData, sorting, limit)
            }
            setAddAssignPlanListActions={(actionsDetails: any) =>
              dispatch(setAddAssignPlanListActions(actionsDetails))
            }
          />
        </Box>
      )}
    </Box>
  );
};

export default withRole(
  AssignPlan,
  modulesAccess?.myPlan?.assignPlan?.addPlan?.list
);
