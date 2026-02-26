'use client';

// Libraries
import { useState, useEffect } from 'react';
import { useSearchParams } from 'next/navigation';
import Box from '@mui/material/Box';
import _size from 'lodash/size';

// Common Components
import ROLE from '@common/constants/roles';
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
import { coachesTable } from '@/utils/breadcrumbList';
import { useServerToast } from '@/utils/serverError';
import { checkIsFilterEmpty } from '@common/helpers/defaults';
import { useBreadcrumb } from '@/utils/useBreadcrumb';

// Redux
import { useDispatch, useSelector, RootState } from '@/redux/store';
import { setTableFilter } from '@/redux/slices/commonSlice';
import {
  setCoachesList,
  setCoachesListActions,
} from '@/redux/slices/administrationSlice';

// Hook
import useAuth from '@/contexts/useAuth';

// API
import { useApiQueries } from '@/api';

const searchByList = [
  { id: 'full_name', title: 'Full Name' },
  { id: 'username', title: 'Username' },
  { id: 'communication_type', title: 'Communication Type' },
  { id: 'userview', title: 'User View' },
];

const Coaches = () => {
  const { getPaginationQuery } = useApiQueries();
  const { user } = useAuth();

  useBreadcrumb('Coaches', coachesTable);
  const searchParams: any = useSearchParams();
  const serverErrorToast = useServerToast();

  const page: any = searchParams.get('page');
  const limit: any = searchParams.get('limit');
  const currentPage = page === NULL ? 1 : parseInt(page);
  const currentLimit = limit === NULL ? LIMIT : parseInt(limit);

  const dispatch = useDispatch();
  const {
    coachesList: { list, paginate, filters, sorting, refetch },
  } = useSelector((state: RootState) => state.administrationReducer);

  const [loading, setLoading] = useState(false);
  const [filtersFlag, setFiltersFlag] = useState(false);
  const [filtersData, setFiltersData] = useState(UNDEFINED);
  const [sortingData] = useState({
    order: 'ASC',
    order_by: 'first_name',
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
      role_id: ROLE.COACH,
    };
    try {
      const response: any = await getPaginationQuery(
        '/user/paginate',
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
          setCoachesList({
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
        setCoachesList({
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

  const setSearchValue = (searchBy: string) => {
    if (searchBy === searchByList[2]?.id) {
      return searchParams.get('communicationType');
    } else if (searchBy === searchByList[3]?.id) {
      return searchParams.get('userView');
    } else {
      return searchParams.get('search') || UNDEFINED;
    }
  };

  const setDefaultFilters = () => {
    const filters: any = {
      filter_by: searchParams.get('searchBy') || UNDEFINED,
      search_str: setSearchValue(searchParams.get('searchBy')),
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
    dispatch(setTableFilter({ coaches: `?${searchParams.toString()}` }));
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
      <Meta title='Coaches' description='' />
      <Filters
        filtersFlag={filtersFlag}
        apply={setFilters}
        reset={resetFilters}
        searchByList={searchByList}
      />
      <Table
        loading={loading}
        filtersFlag={filtersFlag}
        currentPage={currentPage}
        currentLimit={currentLimit}
        coachesList={list}
        sortingData={sorting}
        paginate={paginate}
        setLoading={setLoading}
        refresh={(newPage: any, sorting: any, limit: any) =>
          refresh(newPage, filtersData, sorting, limit)
        }
        setCoachesListActions={(actionsDetails: any) =>
          dispatch(setCoachesListActions(actionsDetails))
        }
      />
    </Box>
  );
};

export default withRole(
  Coaches,
  modulesAccess?.globalCoachAndCoach?.administration?.coaches?.list
);
