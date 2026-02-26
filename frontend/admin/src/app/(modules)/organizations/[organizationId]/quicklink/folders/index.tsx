'use client';

// Libraries
import { useState, useEffect } from 'react';
import { useSearchParams } from 'next/navigation';
import Box from '@mui/material/Box';
import _size from 'lodash/size';

// Common Components
import Filters from './filters';
import Table from './table';
import AddFolderModal from './addFolderModal';

// Utils
import { modulesAccess } from '@/utils/allowRoles';
import withRole from '@/utils/withRole';
import {
  UNDEFINED,
  EMPTY_ARRAY,
  LIMIT,
  NULL,
} from '@common/constants/defaults';
import { useServerToast } from '@/utils/serverError';
import { checkIsFilterEmpty } from '@common/helpers/defaults';

// Redux
import { useDispatch, useSelector, RootState } from '@/redux/store';
import { setTableFilter } from '@/redux/slices/commonSlice';
import {
  setQuickLinkFoldersList,
  setQuickLinkFoldersListActions,
} from '@/redux/slices/organizationsSlice';

// API
import { useApiQueries } from '@/api';

// Hook
import useAuth from '@/contexts/useAuth';

const QuickLinkFolders = ({ organizationId, activeTab }: any) => {
  const { getPaginationQuery } = useApiQueries();
  const { user } = useAuth();
  const searchParams = useSearchParams();
  const serverErrorToast = useServerToast();

  const dispatch = useDispatch();
  const {
    quickLinkFoldersList: { list, paginate, filters, sorting, refetch, orgId },
  } = useSelector((state: RootState) => state.organizationsReducer);

  const page: any = searchParams.get('page');
  const limit: any = searchParams.get('limit');
  const currentPage = page === NULL ? 1 : parseInt(page);
  const currentLimit = limit === NULL ? LIMIT : parseInt(limit);

  const [addFolderModal, setAddFolderModal] = useState(false);
  const [editDetails, setEditDetails] = useState(NULL);

  const [loading, setLoading] = useState(false);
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
    limit?: number
  ) => {
    setLoading(true);
    const paginateData = {
      ...sorting,
      ...filters,
      page: newPage || 1,
      limit: limit || LIMIT,
      c_companies_id: organizationId,
    };
    try {
      const response: any = await getPaginationQuery(
        '/quick-link/quick-link-folders/paginate',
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
          setQuickLinkFoldersList({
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
        setQuickLinkFoldersList({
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
      setLoading(false);
      return serverErrorToast(error);
    }
  };

  const setDefaultFilters = () => {
    if (searchParams.get('tab') !== activeTab.toString()) return UNDEFINED;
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
    if (
      _size(list) !== 0 &&
      !checkFilters &&
      !refetch &&
      organizationId === orgId
    )
      return;
    refresh(currentPage, defaultFilters, sortingData, currentLimit);
  }, []);

  useEffect(() => {
    dispatch(
      setTableFilter({ quickLinkFoldersList: `?${searchParams.toString()}` })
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

  const addUpdateRecord = () => {
    setAddFolderModal(!addFolderModal);
    if (editDetails) {
      setEditDetails(NULL);
    }
  };

  const editRecord = (details: any) => {
    setEditDetails(details);
    setAddFolderModal(!addFolderModal);
  };

  return (
    <Box>
      {addFolderModal && (
        <AddFolderModal
          organizationId={organizationId}
          userId={user?.id}
          openModal={addFolderModal}
          toggle={addUpdateRecord}
          editDetails={editDetails}
          refresh={() =>
            refresh(currentPage, filtersData, sortingData, currentLimit)
          }
        />
      )}
      <Filters
        organizationId={organizationId}
        activeTab={activeTab}
        filtersFlag={filtersFlag}
        apply={setFilters}
        reset={resetFilters}
        addUpdateRecord={addUpdateRecord}
      />
      <Table
        organizationId={organizationId}
        activeTab={activeTab}
        loading={loading}
        filtersFlag={filtersFlag}
        currentPage={currentPage}
        currentLimit={currentLimit}
        quickLinkFoldersList={list}
        sortingData={sorting}
        paginate={paginate}
        setLoading={setLoading}
        editRecord={editRecord}
        refresh={(newPage: any, sorting: any, limit: any) =>
          refresh(newPage, filtersData, sorting, limit)
        }
        setQuickLinkFoldersListActions={(actionsDetails: any) =>
          dispatch(setQuickLinkFoldersListActions(actionsDetails))
        }
      />
    </Box>
  );
};

export default withRole(
  QuickLinkFolders,
  modulesAccess?.organizations?.quickLink
);
