'use client';

// Libraries
import { useEffect, useState } from 'react';
import { useSearchParams, useParams } from 'next/navigation';
import Typography from '@mui/material/Typography';
import Box from '@mui/material/Box';
import _find from 'lodash/find';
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
  EMPTY_ARRAY,
  LIMIT,
  UNDEFINED,
  NULL,
} from '@common/constants/defaults';
import { useServerToast, useErrorToast } from '@/utils/serverError';
import { checkIsFilterEmpty } from '@common/helpers/defaults';
import { useBreadcrumb } from '@/utils/useBreadcrumb';
import { hraQuestionsList } from '@common/mocks/hraAndEha';

// Redux
import { useDispatch, useSelector, RootState } from '@/redux/store';
import { setTableFilter } from '@/redux/slices/commonSlice';
import { setQuestionsList } from '@/redux/slices/hraSlice';

// API
import { useApiQueries } from '@/api';

const Questions = () => {
  const params = useParams<{
    questionTypeId: string;
  }>();
  const questionTypeId = params?.questionTypeId
    ? parseInt(params?.questionTypeId)
    : 0;

  const { getPaginationQuery } = useApiQueries();
  const searchParams = useSearchParams();
  const serverErrorToast = useServerToast();
  const errorToast = useErrorToast('error');

  const page: any = searchParams.get('page');
  const limit: any = searchParams.get('limit');
  const currentPage = page === NULL ? 1 : parseInt(page);
  const currentLimit = limit === NULL ? LIMIT : parseInt(limit);

  const dispatch = useDispatch();
  const { questionsList } = useSelector((state: RootState) => state.hraReducer);

  const getQuestionSectionName = () => {
    return _find(hraQuestionsList, { id: questionTypeId })?.title;
  };

  useBreadcrumb('Questions', [
    {
      title: 'Home',
      path: '/dashboard',
    },
    { title: getQuestionSectionName(), path: '#', isActive: true },
  ]);

  const [loading, setLoading] = useState(false);
  const [tableLoading, setTableLoading] = useState(false);
  const [filtersFlag, setFiltersFlag] = useState(false);
  const [filtersData, setFiltersData] = useState(UNDEFINED);
  const [sortingData] = useState({
    order: 'ASC',
    order_by: 'order',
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
      questioncat_id: questionTypeId,
    };
    try {
      const response: any = await getPaginationQuery(
        '/health-assessment/questions/paginate',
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
          setQuestionsList({
            id: questionTypeId,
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
              refetch: false,
            },
          })
        );
      }
      dispatch(
        setQuestionsList({
          id: questionTypeId,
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
            refetch: false,
          },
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

  const setRefreshData = () => {
    const defaultFilters = setDefaultFilters();
    const checkFilters =
      (!defaultFilters && questionsList[questionTypeId]?.filters) ||
      questionsList[questionTypeId]?.paginate?.page !== currentPage;
    if (
      _size(questionsList[questionTypeId]?.list) !== 0 &&
      !checkFilters &&
      !questionsList[questionTypeId]?.refetch
    )
      return;
    refresh(currentPage, defaultFilters, sortingData, currentLimit);
  };

  useEffect(() => {
    if (!questionTypeId) {
      setLoading(true);
      return errorToast('Question section id is required.');
    }
    setRefreshData();
  }, []);

  useEffect(() => {
    dispatch(
      setTableFilter({
        [`questionSection${questionTypeId}`]: `?${searchParams.toString()}`,
      })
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

  if (loading) return <LoadingScreen />;

  return (
    <Box>
      <Meta title={getQuestionSectionName()} description='' />
      <Filters
        questionTypeId={questionTypeId}
        filtersFlag={filtersFlag}
        apply={setFilters}
        reset={resetFilters}
        totalRecord={questionsList[questionTypeId]?.paginate?.total}
      />
      <Box marginBottom={5}>
        <Typography fontSize={18} fontWeight={600} marginBottom={1.25}>
          Note:
        </Typography>
        <Typography marginBottom={1.25}>Drag and drop to reorder.</Typography>
        <Typography marginBottom={1.25}>
          Only questions above can be added as parent.
        </Typography>
        <Typography marginBottom={1.25}>
          Dropdown questions can not be added as parent.
        </Typography>
        <Typography>
          {`Single dropdown option can not be made as parent & multiple dropdown
          can be made as parent only if 'Not Applicable' is clicked.`}
        </Typography>
      </Box>
      <Table
        questionTypeId={questionTypeId}
        loading={tableLoading}
        filtersFlag={filtersFlag}
        currentPage={currentPage}
        currentLimit={currentLimit}
        questionsList={questionsList[questionTypeId]?.list}
        sortingData={questionsList[questionTypeId]?.sorting}
        paginate={questionsList[questionTypeId]?.paginate}
        setLoading={setTableLoading}
        refresh={(newPage: any, sorting: any, limit: any) =>
          refresh(newPage, filtersData, sorting, limit)
        }
      />
    </Box>
  );
};

export default withRole(Questions, modulesAccess?.hra?.questions?.list);
