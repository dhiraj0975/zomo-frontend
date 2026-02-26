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
import AddBlockModal from './addBlockModal';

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
import { blocksTable } from '@/utils/breadcrumbList';
import { useServerToast, useErrorToast } from '@/utils/serverError';
import { checkIsFilterEmpty } from '@common/helpers/defaults';
import { useBreadcrumb } from '@/utils/useBreadcrumb';

// Hook
import useAuth from '@/contexts/useAuth';

// Redux
import { useDispatch, useSelector, RootState } from '@/redux/store';
import { setTableFilter } from '@/redux/slices/commonSlice';
import {
  setBlocksList,
  setBlocksListActions,
  setChangeBlocksOrderListRefetch,
} from '@/redux/slices/myPlanSlice';

// API
import { useApiQueries } from '@/api';

const Blocks = () => {
  const params = useParams<{
    planId: string;
  }>();
  const planId = params?.planId ? parseInt(params?.planId) : NULL;

  const { getPaginationQuery } = useApiQueries();
  const { userRole }: any = useAuth();
  const searchParams = useSearchParams();
  const serverErrorToast = useServerToast();
  const errorToast = useErrorToast('error');

  const isGlobalCoach = _includes([ROLE.GLOBAL_COACH], userRole);
  useBreadcrumb('My Plan', blocksTable(isGlobalCoach));

  const addBlock: any = searchParams.get('addBlock');
  const page: any = searchParams.get('page');
  const limit: any = searchParams.get('limit');
  const currentPage = page === NULL ? 1 : parseInt(page);
  const currentLimit = limit === NULL ? LIMIT : parseInt(limit);

  const dispatch = useDispatch();
  const {
    blocksList: { list, paginate, filters, sorting, refetch, plnId },
  } = useSelector((state: RootState) => state.myPlanReducer);

  const [loading, setLoading] = useState(false);
  const [tableLoading, setTableLoading] = useState(false);
  const [filtersFlag, setFiltersFlag] = useState(false);
  const [filtersData, setFiltersData] = useState(UNDEFINED);
  const [addBlockModal, setAddBlockModal] = useState(false);
  const [editDetails, setEditDetails] = useState(NULL);
  const [sortingData] = useState({
    order: 'ASC',
    order_by: 'order_id',
  });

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
      plan_id: planId,
    };
    try {
      const response: any = await getPaginationQuery(
        '/my-plan/blocks/paginate',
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
          setBlocksList({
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
            plnId: planId,
          })
        );
      }
      dispatch(
        setBlocksList({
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
          plnId: planId,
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
    if (!planId) {
      setLoading(true);
      return errorToast('Plan id is required.');
    }
    if (parseInt(addBlock) === 1) {
      setAddBlockModal(true);
    }
    const defaultFilters = setDefaultFilters();
    const checkFilters =
      (!defaultFilters && filters) || paginate?.page !== currentPage;
    if (_size(list) !== 0 && !checkFilters && !refetch && planId === plnId)
      return;
    refresh(currentPage, defaultFilters, sortingData, currentLimit);
  }, []);

  useEffect(() => {
    dispatch(setTableFilter({ blocks: `?${searchParams.toString()}` }));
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
    setAddBlockModal(!addBlockModal);
    if (editDetails) {
      setEditDetails(NULL);
    }
  };

  const editRecord = (details: any) => {
    setEditDetails(details);
    setAddBlockModal(!addBlockModal);
  };

  if (loading) return <LoadingScreen />;

  return (
    <Box>
      {addBlockModal && (
        <AddBlockModal
          planId={planId}
          openModal={addBlockModal}
          toggle={addUpdateRecord}
          editDetails={editDetails}
          refresh={() => {
            dispatch(setChangeBlocksOrderListRefetch(true));
            refresh(currentPage, filtersData, sortingData, currentLimit);
          }}
        />
      )}
      <Meta title='My Plan' description='' />
      <Filters
        planId={planId}
        filtersFlag={filtersFlag}
        apply={setFilters}
        reset={resetFilters}
        addUpdateRecord={addUpdateRecord}
        totalRecord={paginate?.total}
      />
      <Table
        planId={planId}
        loading={tableLoading}
        filtersFlag={filtersFlag}
        currentPage={currentPage}
        currentLimit={currentLimit}
        blocksList={list}
        sortingData={sorting}
        paginate={paginate}
        setLoading={setTableLoading}
        editRecord={editRecord}
        refresh={(newPage: any, sorting: any, limit: any) =>
          refresh(newPage, filtersData, sorting, limit)
        }
        setBlocksListActions={(actionsDetails: any) =>
          dispatch(setBlocksListActions(actionsDetails))
        }
      />
    </Box>
  );
};

export default withRole(
  Blocks,
  modulesAccess?.myPlan?.plans?.plans?.blocks?.list
);
