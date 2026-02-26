// Libraries
import { useState, useEffect } from 'react';
import { useSearchParams } from 'next/navigation';
import Box from '@mui/material/Box';
import _size from 'lodash/size';

// Common Components
import Filters from './filters';
import Table from './table';

// Utils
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
  setNotesList,
  setNotesListActions,
} from '@/redux/slices/administrationSlice';

// API
import { useApiQueries } from '@/api';

const Notes = ({ organizationId, userId, activeTab, redirectionPath }: any) => {
  const { getPaginationQuery } = useApiQueries();
  const searchParams = useSearchParams();
  const serverErrorToast = useServerToast();

  const page: any = searchParams.get('page');
  const limit: any = searchParams.get('limit');
  const currentPage = page === NULL ? 1 : parseInt(page);
  const currentLimit = limit === NULL ? LIMIT : parseInt(limit);

  const dispatch = useDispatch();
  const {
    comment: {
      notesList: { list, paginate, filters, sorting, refetch, usrId },
    },
  } = useSelector((state: RootState) => state.administrationReducer);

  const [loading, setLoading] = useState(false);
  const [filtersFlag, setFiltersFlag] = useState(false);
  const [filtersData, setFiltersData] = useState(UNDEFINED);
  const [sortingData] = useState({
    order: 'DESC',
    order_by: 'notes.id',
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
      user_id: userId,
      type: 2,
    };
    try {
      const response: any = await getPaginationQuery(
        '/coach/notes/paginate',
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
          setNotesList({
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
            usrId: userId,
          })
        );
      }
      dispatch(
        setNotesList({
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
          usrId: userId,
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
    if (_size(list) !== 0 && !checkFilters && !refetch && userId === usrId)
      return;
    refresh(currentPage, defaultFilters, sortingData, currentLimit);
  }, []);

  useEffect(() => {
    dispatch(setTableFilter({ notes: `?${searchParams.toString()}` }));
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
      <Filters
        redirectionPath={redirectionPath}
        activeTab={activeTab}
        filtersFlag={filtersFlag}
        apply={setFilters}
        reset={resetFilters}
      />
      <Table
        redirectionPath={redirectionPath}
        activeTab={activeTab}
        loading={loading}
        filtersFlag={filtersFlag}
        currentPage={currentPage}
        currentLimit={currentLimit}
        tasksList={list}
        sortingData={sorting}
        paginate={paginate}
        setLoading={setLoading}
        refresh={(newPage: any, sorting: any, limit: any) =>
          refresh(newPage, filtersData, sorting, limit)
        }
        setNotesListActions={(actionsDetails: any) =>
          dispatch(setNotesListActions(actionsDetails))
        }
      />
    </Box>
  );
};

export default Notes;
