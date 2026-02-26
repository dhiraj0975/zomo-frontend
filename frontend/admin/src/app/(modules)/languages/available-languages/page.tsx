'use client';

// Libraries
import { useState, useEffect } from 'react';
import { useSearchParams } from 'next/navigation';
import Box from '@mui/material/Box';
import _size from 'lodash/size';

// Common Components
import AddLanguageModal from './addLanguageModal';
import Filters from './filters';
import Table from './table';

// Utils
import { modulesAccess } from '@/utils/allowRoles';
import withRole from '@/utils/withRole';
import { UNDEFINED, EMPTY_ARRAY, NULL } from '@common/constants/defaults';
import Meta from '@/utils/meta';
import { availableLanguagesTable } from '@/utils/breadcrumbList';
import { useServerToast } from '@/utils/serverError';
import { checkIsFilterEmpty } from '@common/helpers/defaults';
import { useBreadcrumb } from '@/utils/useBreadcrumb';

// Redux
import { useDispatch, useSelector, RootState } from '@/redux/store';
import { setTableFilter } from '@/redux/slices/commonSlice';
import {
  setLanguagesList,
  setLanguagesListActions,
} from '@/redux/slices/languagesSlice';

// API
import { useApiQueries } from '@/api';

const AvailableLanguages = () => {
  const { getPaginationQuery } = useApiQueries();

  useBreadcrumb('Languages', availableLanguagesTable);
  const searchParams = useSearchParams();
  const serverErrorToast = useServerToast();

  const page: any = searchParams.get('page');
  const limit: any = searchParams.get('limit');
  const currentPage = page === NULL ? 1 : parseInt(page);
  const currentLimit = limit === NULL ? 100 : parseInt(limit);

  const dispatch = useDispatch();
  const {
    languagesList: { list, paginate, filters, sorting, refetch },
  } = useSelector((state: RootState) => state.languagesReducer);

  const [loading, setLoading] = useState(false);
  const [filtersFlag, setFiltersFlag] = useState(false);
  const [filtersData, setFiltersData] = useState(UNDEFINED);
  const [addLanguageModal, setAddLanguageModal] = useState(false);
  const [editDetails, setEditDetails] = useState(NULL);
  const [sortingData] = useState({
    order: 'ASC',
    order_by: 'language.weight',
  });

  const refresh = async (
    newPage: number,
    filters?: any,
    sorting: any = sortingData,
    limit?: number
  ) => {
    setLoading(true);
    const paginateData = {
      page: newPage || 1,
      limit: limit || 100,
      ...sorting,
      ...filters,
    };
    try {
      const response: any = await getPaginationQuery(
        '/languages/paginate',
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
          setLanguagesList({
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
        setLanguagesList({
          list: EMPTY_ARRAY,
          paginate: {
            page: 1,
            pages: 0,
            limit: 100,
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
    dispatch(setTableFilter({ languages: `?${searchParams.toString()}` }));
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
    setAddLanguageModal(!addLanguageModal);
    if (editDetails) {
      setEditDetails(NULL);
    }
  };

  const editRecord = (details: any) => {
    setEditDetails(details);
    setAddLanguageModal(!addLanguageModal);
  };

  return (
    <Box>
      {addLanguageModal && (
        <AddLanguageModal
          openModal={addLanguageModal}
          toggle={addUpdateRecord}
          editDetails={editDetails}
          refresh={() =>
            refresh(currentPage, filtersData, sortingData, currentLimit)
          }
        />
      )}
      <Meta title='Languages' description='' />
      <Filters
        filtersFlag={filtersFlag}
        apply={setFilters}
        reset={resetFilters}
        totalRecord={paginate?.total}
        addUpdateRecord={addUpdateRecord}
      />
      <Table
        loading={loading}
        filtersFlag={filtersFlag}
        currentPage={currentPage}
        currentLimit={currentLimit}
        languagesList={list}
        sortingData={sorting}
        paginate={paginate}
        setLoading={setLoading}
        editRecord={editRecord}
        refresh={(newPage: any, sorting: any, limit: any) =>
          refresh(newPage, filtersData, sorting, limit)
        }
        setLanguagesListActions={(actionsDetails: any) =>
          dispatch(setLanguagesListActions(actionsDetails))
        }
      />
    </Box>
  );
};

export default withRole(
  AvailableLanguages,
  modulesAccess?.languages?.availableLanguages?.list
);
