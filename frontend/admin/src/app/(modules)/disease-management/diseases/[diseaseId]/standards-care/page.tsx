'use client';

// Libraries
import { useState, useEffect } from 'react';
import { useSearchParams, useParams } from 'next/navigation';
import Box from '@mui/material/Box';
import Typography from '@mui/material/Typography';
import _size from 'lodash/size';

// Common Components
import LoadingScreen from '@/components/Loader';
import Filters from './filters';
import Table from './table';

// Utils
import { modulesAccess } from '@/utils/allowRoles';
import withRole from '@/utils/withRole';
import Meta from '@/utils/meta';
import {
  UNDEFINED,
  EMPTY_ARRAY,
  EMPTY_FIELD,
  LIMIT,
  NULL,
} from '@common/constants/defaults';
import { useServerToast, useErrorToast } from '@/utils/serverError';
import { checkIsFilterEmpty } from '@common/helpers/defaults';
import { standardsCareTable } from '@/utils/breadcrumbList';
import { useBreadcrumb } from '@/utils/useBreadcrumb';

// Redux
import { useDispatch, useSelector, RootState } from '@/redux/store';
import { setBreadcrumb, setTableFilter } from '@/redux/slices/commonSlice';
import {
  setStandardsCareList,
  setStandardsCareListActions,
} from '@/redux/slices/diseaseManagementSlice';

// API
import { useApiQueries } from '@/api';

const StandardsCare = () => {
  const params = useParams<{ diseaseId: string }>();
  const diseaseId = params?.diseaseId ? parseInt(params?.diseaseId) : NULL;

  const { getPaginationQuery } = useApiQueries();
  const searchParams = useSearchParams();
  const serverErrorToast = useServerToast();
  const errorToast = useErrorToast('error');

  const page: any = searchParams.get('page');
  const limit: any = searchParams.get('limit');
  const currentPage = page === NULL ? 1 : parseInt(page);
  const currentLimit = limit === NULL ? LIMIT : parseInt(limit);

  const dispatch = useDispatch();
  const {
    standardsCareList: {
      list,
      paginate,
      filters,
      sorting,
      refetch,
      dxId,
      diseaseName,
    },
  } = useSelector((state: RootState) => state.diseaseManagementReducer);

  const [loading, setLoading] = useState(false);
  const [tableLoading, setTableLoading] = useState(false);
  const [filtersFlag, setFiltersFlag] = useState(false);
  const [filtersData, setFiltersData] = useState(UNDEFINED);
  const [sortingData] = useState({
    order: 'DESC',
    order_by: 'standardcare.created',
  });

  useBreadcrumb(
    'Disease Management',
    standardsCareTable(`${diseaseName || EMPTY_FIELD}`)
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
      disease_id: diseaseId,
    };
    try {
      const response: any = await getPaginationQuery(
        '/disease-management/standard-care/paginate',
        paginateData
      );
      setTableLoading(false);
      if (response?.data?.success) {
        const {
          data: {
            data: { list, page, pages, limit, total, disease },
          },
        } = response;
        dispatch(
          setBreadcrumb({
            title: 'Disease Management',
            list: standardsCareTable(`${disease?.title || EMPTY_FIELD}`),
          })
        );
        return dispatch(
          setStandardsCareList({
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
            dxId: diseaseId,
            diseaseName: disease?.title || EMPTY_FIELD,
          })
        );
      }
      dispatch(
        setStandardsCareList({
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
          dxId: diseaseId,
          diseaseName: EMPTY_FIELD,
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
    if (!diseaseId) {
      setLoading(true);
      return errorToast('Disease id is required.');
    }
    const defaultFilters = setDefaultFilters();
    const checkFilters =
      (!defaultFilters && filters) || paginate?.page !== currentPage;
    if (_size(list) !== 0 && !checkFilters && !refetch && diseaseId === dxId)
      return;
    refresh(currentPage, defaultFilters, sortingData, currentLimit);
  }, []);

  useEffect(() => {
    dispatch(setTableFilter({ standardsCare: `?${searchParams.toString()}` }));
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

  if (loading) return <LoadingScreen />;

  return (
    <Box>
      <Meta title='Disease Management' description='' />
      <Typography fontSize={18} marginBottom={2.5}>
        Disease Type :
        <Typography
          variant='caption'
          fontSize={18}
          marginLeft={0.625}
          color='var(--color-button-background-alt)'
        >
          {diseaseName || EMPTY_FIELD}
        </Typography>
      </Typography>
      <Filters
        diseaseId={diseaseId}
        filtersFlag={filtersFlag}
        apply={setFilters}
        reset={resetFilters}
      />
      <Table
        diseaseId={diseaseId}
        loading={tableLoading}
        filtersFlag={filtersFlag}
        currentPage={currentPage}
        currentLimit={currentLimit}
        standardsCareList={list}
        sortingData={sorting}
        paginate={paginate}
        setLoading={setTableLoading}
        refresh={(newPage: any, sorting: any, limit: any) =>
          refresh(newPage, filtersData, sorting, limit)
        }
        setStandardsCareListActions={(actionsDetails: any) =>
          dispatch(setStandardsCareListActions(actionsDetails))
        }
      />
    </Box>
  );
};

export default withRole(
  StandardsCare,
  modulesAccess?.diseaseManagement?.diseases?.standardsCare?.list
);
