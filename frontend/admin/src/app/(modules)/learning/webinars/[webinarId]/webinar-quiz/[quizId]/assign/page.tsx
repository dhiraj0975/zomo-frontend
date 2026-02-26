'use client';

// Libraries
import { useState, useEffect } from 'react';
import { useParams, useSearchParams } from 'next/navigation';
import Typography from '@mui/material/Typography';
import Box from '@mui/material/Box';
import _size from 'lodash/size';

// Common Components
import LoadingScreen from '@/components/Loader';
import AddAssignQuiz from './addAssignQuiz';
import Table from './table';
import Filters from './filters';

// Utils
import { modulesAccess } from '@/utils/allowRoles';
import withRole from '@/utils/withRole';
import {
  EMPTY_ARRAY,
  UNDEFINED,
  LIMIT,
  NULL,
} from '@common/constants/defaults';
import Meta from '@/utils/meta';
import { webinarQuizAssignAdd } from '@/utils/breadcrumbList';
import { useServerToast, useErrorToast } from '@/utils/serverError';
import { checkIsFilterEmpty } from '@common/helpers/defaults';
import { useBreadcrumb } from '@/utils/useBreadcrumb';

// Redux
import { useDispatch, useSelector, RootState } from '@/redux/store';
import { setAssignWebinarQuiz } from '@/redux/slices/questionsSlice';

// API
import { useApiQueries } from '@/api';
import { endpoints } from '@/api/endpoints';

const AssignQuiz = () => {
  const params = useParams<{
    quizId: string;
    webinarId: string;
  }>();
  const quizId = params?.quizId ? parseInt(params?.quizId) : NULL;
  const webinarId = params?.webinarId ? parseInt(params?.webinarId) : NULL;

  const searchParams = useSearchParams();
  const serverErrorToast = useServerToast();
  const errorToast = useErrorToast('error');

  const page: any = searchParams.get('page');
  const limit: any = searchParams.get('limit');
  const currentPage = page === NULL ? 1 : parseInt(page);
  const currentLimit = limit === NULL ? LIMIT : parseInt(limit);

  const { getPaginationQuery } = useApiQueries();

  useBreadcrumb('Learning', webinarQuizAssignAdd(webinarId));

  const dispatch = useDispatch();
  const {
    assignWebinarQuiz: {
      list,
      paginate,
      filters,
      sorting,
      refetch,
      wbnId,
      qzeId,
    },
  } = useSelector((state: RootState) => state.questionsReducer);

  const [loading, setLoading] = useState(false);
  const [tableLoading, setTableLoading] = useState(false);
  const [filtersFlag, setFiltersFlag] = useState(false);
  const [filtersData, setFiltersData] = useState(UNDEFINED);
  const [sortingData] = useState({
    order: 'DESC',
    order_by: 'aqo.id',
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
      webinar_id: webinarId,
      quiz_id: quizId,
      type: 'assignWebinarQuiz',
    };
    try {
      const response: any = await getPaginationQuery(
        endpoints?.learning?.scheduling?.paginate,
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
          setAssignWebinarQuiz({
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
        setAssignWebinarQuiz({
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
    if (!webinarId || !quizId) {
      setLoading(true);
      return errorToast('Webinar and quiz id are required.');
    }
    const defaultFilters = setDefaultFilters();
    const checkFilters = !defaultFilters && filters;
    if (
      _size(list) !== 0 &&
      !checkFilters &&
      !refetch &&
      webinarId === wbnId &&
      quizId === qzeId
    )
      return;
    refresh(defaultFilters);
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

  if (loading) return <LoadingScreen />;

  return (
    <Box>
      <Meta title='Assign Quiz' description='' />
      <AddAssignQuiz
        webinarId={webinarId}
        quizId={quizId}
        refresh={() =>
          refresh(currentPage, filtersData, sortingData, currentLimit)
        }
      />
      <Typography variant='h2' fontSize={22} marginTop={5} marginBottom={3}>
        List of Assign Organizations
      </Typography>
      <Filters
        quizId={quizId}
        webinarId={webinarId}
        filtersFlag={filtersFlag}
        apply={setFilters}
        reset={resetFilters}
      />
      <Table
        quizId={quizId}
        webinarId={webinarId}
        loading={tableLoading}
        filtersFlag={filtersFlag}
        currentPage={currentPage}
        currentLimit={currentLimit}
        assignWebinarQuiz={list}
        sortingData={sorting}
        paginate={paginate}
        setLoading={setTableLoading}
        refresh={(newPage: any, sorting: any, limit: any) =>
          refresh(newPage, filtersData, sorting, limit)
        }
      />
    </Box>
  );
};

export default withRole(
  AssignQuiz,
  modulesAccess?.questions?.quizzes?.scheduling?.assignQuiz
);
