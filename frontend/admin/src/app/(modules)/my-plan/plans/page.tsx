'use client';

// Libraries
import { useState, useEffect } from 'react';
import { useSearchParams } from 'next/navigation';
import Box from '@mui/material/Box';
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
  NULL,
} from '@common/constants/defaults';
import Meta from '@/utils/meta';
import { plansTable } from '@/utils/breadcrumbList';
import { useServerToast } from '@/utils/serverError';
import { checkIsFilterEmpty } from '@common/helpers/defaults';
import AddPlanModal from './addPlanModal';
import { useBreadcrumb } from '@/utils/useBreadcrumb';

// Hook
import useAuth from '@/contexts/useAuth';

// Redux
import { useDispatch, useSelector, RootState } from '@/redux/store';
import { setTableFilter } from '@/redux/slices/commonSlice';
import { setPlansList, setPlansListActions } from '@/redux/slices/myPlanSlice';

// API
import { useApiQueries } from '@/api';

const Plans = () => {
  const { getPaginationQuery } = useApiQueries();
  const { userRole }: any = useAuth();
  const searchParams = useSearchParams();
  const serverErrorToast = useServerToast();

  const isGlobalCoach = _includes([ROLE.GLOBAL_COACH], userRole);
  useBreadcrumb('My Plan', plansTable(isGlobalCoach));

  const page: any = searchParams.get('page');
  const limit: any = searchParams.get('limit');
  const currentPage = page === NULL ? 1 : parseInt(page);
  const currentLimit = limit === NULL ? LIMIT : parseInt(limit);

  const dispatch = useDispatch();
  const {
    plansList: { list, paginate, filters, sorting, refetch },
  } = useSelector((state: RootState) => state.myPlanReducer);

  const [loading, setLoading] = useState(false);
  const [filtersFlag, setFiltersFlag] = useState(false);
  const [filtersData, setFiltersData] = useState(UNDEFINED);
  const [addPlanModal, setAddPlanModal] = useState(false);
  const [editDetails, setEditDetails] = useState(NULL);
  const [sortingData] = useState({
    order: 'ASC',
    order_by: 'id',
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
    };
    try {
      const response: any = await getPaginationQuery(
        '/my-plan/plans/paginate',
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
          setPlansList({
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
        setPlansList({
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
    dispatch(setTableFilter({ plans: `?${searchParams.toString()}` }));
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

  const addUpdateRecord = () => {
    setAddPlanModal(!addPlanModal);
    if (editDetails) {
      setEditDetails(NULL);
    }
  };

  const editRecord = (details: any) => {
    setEditDetails(details);
    setAddPlanModal(!addPlanModal);
  };

  return (
    <Box>
      {addPlanModal && (
        <AddPlanModal
          openModal={addPlanModal}
          toggle={addUpdateRecord}
          editDetails={editDetails}
          refresh={() =>
            refresh(currentPage, filtersData, sortingData, currentLimit)
          }
        />
      )}
      <Meta title='My Plan' description='' />
      <Filters
        filtersFlag={filtersFlag}
        apply={setFilters}
        reset={resetFilters}
        addUpdateRecord={addUpdateRecord}
      />
      <Table
        loading={loading}
        filtersFlag={filtersFlag}
        currentPage={currentPage}
        currentLimit={currentLimit}
        plansList={list}
        sortingData={sorting}
        paginate={paginate}
        setLoading={setLoading}
        editRecord={editRecord}
        refresh={(newPage: any, sorting: any, limit: any) =>
          refresh(newPage, filtersData, sorting, limit)
        }
        setPlansListActions={(actionsDetails: any) =>
          dispatch(setPlansListActions(actionsDetails))
        }
      />
    </Box>
  );
};

export default withRole(Plans, modulesAccess?.myPlan?.plans?.plans?.list);
