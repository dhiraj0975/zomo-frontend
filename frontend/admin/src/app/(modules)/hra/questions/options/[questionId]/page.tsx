'use client';

// Libraries
import { useState, useEffect } from 'react';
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
import {
  EMPTY_ARRAY,
  LIMIT,
  UNDEFINED,
  NULL,
} from '@common/constants/defaults';
import Meta from '@/utils/meta';
import { questionOptionTable } from '@/utils/breadcrumbList';
import { useServerToast, useErrorToast } from '@/utils/serverError';
import { checkIsFilterEmpty } from '@common/helpers/defaults';
import { hraQuestionsList } from '@common/mocks/hraAndEha';
import { useBreadcrumb } from '@/utils/useBreadcrumb';

// Redux
import { useDispatch, useSelector, RootState } from '@/redux/store';
import { setTableFilter } from '@/redux/slices/commonSlice';
import {
  setQuestionOptionsList,
  setQuestionOptionsListActions,
} from '@/redux/slices/hraSlice';

// API
import { useApiQueries } from '@/api';

const Options = () => {
  const params = useParams<{
    questionId: string;
  }>();
  const questionId = params?.questionId ? parseInt(params?.questionId) : NULL;

  const { getPaginationQuery, getOneQuery } = useApiQueries();

  useBreadcrumb('Options', questionOptionTable);
  const searchParams = useSearchParams();
  const serverErrorToast = useServerToast();
  const errorToast = useErrorToast('error');

  const page: any = searchParams.get('page');
  const limit: any = searchParams.get('limit');
  const currentPage = page === NULL ? 1 : parseInt(page);
  const currentLimit = limit === NULL ? LIMIT : parseInt(limit);

  const dispatch = useDispatch();
  const {
    questionOptionsList: { list, paginate, filters, sorting, refetch, qusId },
  } = useSelector((state: RootState) => state.hraReducer);

  const [loading, setLoading] = useState(false);
  const [tableLoading, setTableLoading] = useState(false);
  const [questionDetails, setQuestionDetails] = useState<object | any>(NULL);
  const [filtersFlag, setFiltersFlag] = useState(false);
  const [filtersData, setFiltersData] = useState(UNDEFINED);
  const [sortingData] = useState({
    order: 'ASC',
    order_by: 'healthassessment.order',
  });

  const getQuestionDetails = async (questionId: any) => {
    setLoading(true);
    try {
      const response: any = await getOneQuery(
        '/health-assessment/questions/get-one',
        {
          id: questionId,
        }
      );
      if (response?.data?.success) {
        setQuestionDetails(response?.data?.data);
        return setLoading(false);
      }
      serverErrorToast(response);
    } catch (error) {
      setLoading(false);
      return serverErrorToast(error);
    }
  };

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
      question_id: questionId,
    };
    try {
      const response: any = await getPaginationQuery(
        '/health-assessment/options/paginate',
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
          setQuestionOptionsList({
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
            qusId: questionId,
          })
        );
      }
      dispatch(
        setQuestionOptionsList({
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
          qusId: questionId,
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
    if (!questionId) {
      setLoading(true);
      return errorToast('Question id is required.');
    }
    getQuestionDetails(questionId);
    const defaultFilters = setDefaultFilters();
    const checkFilters =
      (!defaultFilters && filters) || paginate?.page !== currentPage;
    if (_size(list) !== 0 && !checkFilters && !refetch && questionId === qusId)
      return;
    refresh(currentPage, defaultFilters, sortingData, currentLimit);
  }, []);

  useEffect(() => {
    dispatch(
      setTableFilter({ questionOptions: `?${searchParams.toString()}` })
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

  const getQuestionName = (questionId: number) => {
    return _find(hraQuestionsList, { id: questionId })?.title;
  };

  if (loading) return <LoadingScreen />;

  return (
    <Box>
      <Meta title='Options' description='' />
      <Filters
        questionId={questionId}
        filtersFlag={filtersFlag}
        apply={setFilters}
        reset={resetFilters}
        totalRecord={paginate?.total}
      />
      <Box marginBottom={3.7}>
        <Typography marginBottom={1.25}>
          Section: 
          <Typography
            variant='caption'
            marginLeft={3}
            color='var(--color-button-background-alt)'
          >
            {getQuestionName(questionDetails?.questioncat_id)}
          </Typography>
        </Typography>
        <Typography marginBottom={1.25}>
          Question:
          <Typography
            variant='caption'
            marginLeft={2.5}
            color='var(--color-button-background-alt)'
          >
            {questionDetails?.question_title}
          </Typography>
        </Typography>
        <Typography>
          Note:
          <Typography
            variant='caption'
            marginLeft={5.875}
            color='var(--color-button-background-alt)'
          >
            Drag and drop to reorder.
          </Typography>
        </Typography>
      </Box>
      <Table
        questionDetails={questionDetails}
        questionId={questionId}
        loading={tableLoading}
        filtersFlag={filtersFlag}
        currentPage={currentPage}
        currentLimit={currentLimit}
        optionsList={list}
        sortingData={sorting}
        paginate={paginate}
        setLoading={setTableLoading}
        refresh={(newPage: any, sorting: any, limit: any) =>
          refresh(newPage, filtersData, sorting, limit)
        }
        setQuestionOptionsListActions={(actionsDetails: any) =>
          dispatch(setQuestionOptionsListActions(actionsDetails))
        }
      />
    </Box>
  );
};

export default withRole(Options, modulesAccess?.hra?.questions?.options?.list);
