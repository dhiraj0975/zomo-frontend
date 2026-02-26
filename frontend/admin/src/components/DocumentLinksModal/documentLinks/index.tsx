'use client';

// Libraries
import { useState, useEffect } from 'react';
import Box from '@mui/material/Box';
import _find from 'lodash/find';
import _size from 'lodash/size';

// Common Components
import Filters from './filters';
import Table from './table';

// Utils
import { UNDEFINED, EMPTY_ARRAY, LIMIT } from '@common/constants/defaults';
import { useServerToast } from '@/utils/serverError';

// Redux
import { useDispatch, useSelector, RootState } from '@/redux/store';
import {
  setInternalDocumentsList,
  setPublicDocumentsList,
} from '@/redux/slices/documentsSlice';

// API
import { useApiQueries } from '@/api';

const DocumentLinks = ({ recordId, addLink }: any) => {
  const { getPaginationQuery } = useApiQueries();

  const serverErrorToast = useServerToast();

  const dispatch = useDispatch();
  const { internalDocumentsList, publicDocumentsList } = useSelector(
    (state: RootState) => state.documentsReducer
  );

  const [loading, setLoading] = useState(false);
  const [filtersFlag, setFiltersFlag] = useState(false);
  const [filtersData, setFiltersData] = useState<any>(UNDEFINED);
  const [sortingData] = useState({
    order: 'DESC',
    order_by: 'document.created',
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
      organization_id: recordId?.organizationId || UNDEFINED,
      is_global: !recordId?.organizationId ? 1 : UNDEFINED,
    };
    try {
      const response: any = await getPaginationQuery(
        '/data-management/document/paginate',
        paginateData
      );
      setLoading(false);
      const action = recordId?.organizationId
        ? setInternalDocumentsList
        : setPublicDocumentsList;
      if (response?.data?.success) {
        const {
          data: {
            data: { list, page, pages, limit, total },
          },
        } = response;
        return dispatch(
          action({
            list,
            paginate: {
              page,
              pages,
              limit,
              total,
            },
            sorting: sorting,
            filters: filters ? true : false,
            refetch: false,
          })
        );
      }
      dispatch(
        action({
          list: EMPTY_ARRAY,
          paginate: {
            page: 1,
            pages: 0,
            limit: LIMIT,
            total: 0,
          },
          sorting: sortingData,
          filters: false,
          refetch: false,
        })
      );
      serverErrorToast(response);
    } catch (error) {
      setLoading(false);
      return serverErrorToast(error);
    }
  };

  useEffect(() => {
    if (
      recordId?.organizationId &&
      _size(internalDocumentsList?.list) !== 0 &&
      !internalDocumentsList?.filters &&
      !internalDocumentsList?.refetch
    )
      return;
    if (
      !recordId?.organizationId &&
      _size(publicDocumentsList?.list) !== 0 &&
      !publicDocumentsList?.filters &&
      !publicDocumentsList?.refetch
    )
      return;
    refresh(1, UNDEFINED, sortingData);
  }, []);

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

  const list = recordId?.organizationId
    ? internalDocumentsList?.list
    : publicDocumentsList?.list;
  const paginate = recordId?.organizationId
    ? internalDocumentsList?.paginate
    : publicDocumentsList?.paginate;

  return (
    <Box>
      <Filters
        filtersFlag={filtersFlag}
        apply={setFilters}
        reset={resetFilters}
      />
      <Table
        loading={loading}
        filtersFlag={filtersFlag}
        documentsList={list}
        sortingData={sortingData}
        paginate={paginate}
        addLink={addLink}
        refresh={(newPage: any, sorting: any, limit: any) =>
          refresh(newPage, filtersData, sorting, limit)
        }
      />
    </Box>
  );
};

export default DocumentLinks;
