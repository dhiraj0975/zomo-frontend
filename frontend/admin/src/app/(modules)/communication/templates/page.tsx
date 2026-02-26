'use client';

// Libraries
import { useState, useEffect } from 'react';
import { useSearchParams } from 'next/navigation';
import Box from '@mui/material/Box';

// Common Components
import Filters from './filters';
import Table from './table';

// Utils
import { modulesAccess } from '@/utils/allowRoles';
import withRole from '@/utils/withRole';
import CreateTemplateModal from './createTemplateModal';
import {
  UNDEFINED,
  EMPTY_ARRAY,
  LIMIT,
  NULL,
} from '@common/constants/defaults';
import Meta from '@/utils/meta';
import { templatesTable } from '@/utils/breadcrumbList';
import { useServerToast } from '@/utils/serverError';
import { checkIsFilterEmpty } from '@common/helpers/defaults';
import { useBreadcrumb } from '@/utils/useBreadcrumb';

// Redux
import { useDispatch } from '@/redux/store';
import { setTableFilter } from '@/redux/slices/commonSlice';

// API
import { useApiQueries } from '@/api';

const Templates = () => {
  const { getPaginationQuery } = useApiQueries();

  useBreadcrumb('Communication', templatesTable);
  const dispatch = useDispatch();
  const searchParams = useSearchParams();
  const serverErrorToast = useServerToast();

  const page: any = searchParams.get('page');
  const limit: any = searchParams.get('limit');
  const currentPage = page === NULL ? 1 : parseInt(page);
  const currentLimit = limit === NULL ? LIMIT : parseInt(limit);

  const [loading, setLoading] = useState(false);
  const [createTemplateModal, setCreateTemplateModal] = useState(false);
  const [recordId, setRecordId] = useState<object | any>(NULL);
  const [filtersFlag, setFiltersFlag] = useState(false);
  const [filtersData, setFiltersData] = useState(UNDEFINED);
  const [templatesList, setTemplatesList] = useState(EMPTY_ARRAY);
  const [sortingData, setSortingData] = useState({
    order: 'DESC',
    order_by: 'created',
  });
  const [paginate, setPaginate] = useState({
    page: 1,
    pages: 0,
    limit: LIMIT,
    total: 0,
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
        '/communication/email-configs/paginate',
        paginateData
      );
      setLoading(false);
      if (response?.data?.success) {
        const {
          data: {
            data: { list, page, pages, limit, total },
          },
        } = response;
        setPaginate({
          page,
          pages,
          limit,
          total,
        });
        setTemplatesList(list);
        setSortingData(sorting);
        return;
      }
      setTemplatesList(EMPTY_ARRAY);
      setPaginate({
        page: 1,
        pages: 0,
        limit: LIMIT,
        total: 0,
      });
      serverErrorToast(response);
    } catch (error) {
      setLoading(false);
      return serverErrorToast(error);
    }
  };

  const setDefaultFilters = () => {
    const filters: any = {
      search_str: searchParams.get('search') || UNDEFINED,
      status: searchParams.get('status') || UNDEFINED,
      type: searchParams.get('type') || UNDEFINED,
      template_type: searchParams.get('templateType') || UNDEFINED,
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
    refresh(currentPage, setDefaultFilters(), sortingData, currentLimit);
  }, []);

  useEffect(() => {
    dispatch(setTableFilter({ templates: `?${searchParams.toString()}` }));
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
      <Meta title='Communication' description='' />
      <CreateTemplateModal
        openModal={createTemplateModal}
        toggle={() => setCreateTemplateModal(!createTemplateModal)}
        recordId={recordId}
        setRecordId={setRecordId}
      />
      <Filters
        filtersFlag={filtersFlag}
        apply={setFilters}
        reset={resetFilters}
        setCreateTemplateModal={() =>
          setCreateTemplateModal(!createTemplateModal)
        }
      />
      <Table
        loading={loading}
        filtersFlag={filtersFlag}
        currentPage={currentPage}
        currentLimit={currentLimit}
        templatesList={templatesList}
        sortingData={sortingData}
        paginate={paginate}
        setLoading={setLoading}
        setCreateTemplateModal={(details: any) => {
          setRecordId(details);
          setCreateTemplateModal(!createTemplateModal);
        }}
        refresh={(newPage: any, sorting: any, limit: any) =>
          refresh(newPage, filtersData, sorting, limit)
        }
      />
    </Box>
  );
};

export default withRole(
  Templates,
  modulesAccess?.communication?.templates?.list
);
