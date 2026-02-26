'use client';

// Libraries
import { useState, useEffect } from 'react';
import { useRouter, useSearchParams } from 'next/navigation';
import Box from '@mui/material/Box';
import _size from 'lodash/size';

// Common Components
import Tabs from '@/components/Tabs';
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
import { ASSIGNMENTS_TYPE } from '@common/constants/organization';
import Meta from '@/utils/meta';
import { assignedUsersTable } from '@/utils/breadcrumbList';
import { useServerToast } from '@/utils/serverError';
import { checkIsFilterEmpty } from '@common/helpers/defaults';
import { useBreadcrumb } from '@/utils/useBreadcrumb';

// Redux
import { useDispatch, useSelector, RootState } from '@/redux/store';
import { setAssessmentsList } from '@/redux/slices/administrationSlice';

// Hook
import useAuth from '@/contexts/useAuth';

// API
import { useApiQueries } from '@/api';

const Assignments = () => {
  const { getPaginationQuery } = useApiQueries();

  useBreadcrumb('Assigned Users', assignedUsersTable);

  const { user } = useAuth();
  const router = useRouter();
  const searchParams = useSearchParams();
  const serverErrorToast = useServerToast();

  const tab: any = searchParams.get('tab');
  const currentTab = tab === NULL ? 0 : parseInt(tab);

  const page: any = searchParams.get('page');
  const limit: any = searchParams.get('limit');
  const currentPage = page === NULL ? 1 : parseInt(page);
  const currentLimit = limit === NULL ? LIMIT : parseInt(limit);

  const dispatch = useDispatch();
  const { assessmentsList } = useSelector(
    (state: RootState) => state.administrationReducer
  );

  const [loading, setLoading] = useState(false);
  const [activeTab, setActiveTab] = useState(currentTab);
  const [filtersFlag, setFiltersFlag] = useState(false);
  const [filtersData, setFiltersData] = useState(UNDEFINED);
  const [sortingData] = useState({
    order: 'DESC',
    order_by: 'id',
  });

  const refresh = async (
    newPage: number,
    filters?: any,
    sorting: any = sortingData,
    limit?: number,
    refreshTab: number = activeTab
  ) => {
    setLoading(true);
    const paginateData = {
      ...sorting,
      ...filters,
      page: newPage || 1,
      limit: limit || LIMIT,
      user_id: user?.id,
      tab: refreshTab + 1,
    };
    try {
      const response: any = await getPaginationQuery(
        '/coach/coaches/assign-list',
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
          setAssessmentsList({
            id: refreshTab,
            data: {
              list,
              paginate: {
                page,
                pages,
                limit,
                total,
              },
              filters: filters ? true : false,
              sorting: sorting,
            },
          })
        );
      }
      dispatch(
        setAssessmentsList({
          id: refreshTab,
          data: {
            list: EMPTY_ARRAY,
            paginate: {
              page: 1,
              pages: 0,
              limit: LIMIT,
              total: 0,
            },
            filters: false,
            sorting: sortingData,
          },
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
    };
    const isEmpty = checkIsFilterEmpty(filters);
    if (!isEmpty) {
      setFiltersFlag(true);
      setFiltersData(filters);
      return filters;
    }
    return UNDEFINED;
  };

  const setRefreshData = () => {
    refresh(currentPage, setDefaultFilters(), sortingData, currentLimit);
  };

  useEffect(() => {
    setRefreshData();
  }, []);

  useEffect(() => {
    if (currentTab !== activeTab) {
      setActiveTab(currentTab);
    }
  }, [currentTab]);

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

  const handleTabChange = (value: number) => {
    setActiveTab(value);
    router.replace(`/administration/assignments?tab=${value}`);
    if (
      _size(assessmentsList[value]?.list) !== 0 &&
      !assessmentsList[value]?.filters
    )
      return;
    refresh(1, UNDEFINED, sortingData, LIMIT, value);
  };

  return (
    <Box>
      <Meta title='Assigned Users' description='' />
      <Tabs
        list={ASSIGNMENTS_TYPE}
        activeTab={activeTab}
        handleTabChange={handleTabChange}
        marginBottom={30}
      />
      <Filters
        key={activeTab}
        activeTab={activeTab}
        filtersFlag={filtersFlag}
        apply={setFilters}
        reset={resetFilters}
      />
      <Table
        activeTab={activeTab}
        loading={loading}
        filtersFlag={filtersFlag}
        currentPage={currentPage}
        currentLimit={currentLimit}
        list={assessmentsList[activeTab]?.list}
        sortingData={assessmentsList[activeTab]?.sorting}
        paginate={assessmentsList[activeTab]?.paginate}
        refresh={(newPage: any, sorting: any, limit: any) =>
          refresh(newPage, filtersData, sorting, limit)
        }
      />
    </Box>
  );
};

export default withRole(
  Assignments,
  modulesAccess?.globalCoachAndCoach?.administration?.assignments?.list
);
