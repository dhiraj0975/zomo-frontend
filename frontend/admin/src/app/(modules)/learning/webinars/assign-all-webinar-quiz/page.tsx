'use client';

// Libraries
import { useState, useEffect } from 'react';
import { useSearchParams } from 'next/navigation';
import Typography from '@mui/material/Typography';
import Box from '@mui/material/Box';
import _map from 'lodash/map';
import _size from 'lodash/size';

// Common Components
import AddAssignWebinar from './addAssignWebinarQuiz';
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
import { assignAllWebinarQuiz } from '@/utils/breadcrumbList';
import { useServerToast } from '@/utils/serverError';
import { checkIsFilterEmpty } from '@common/helpers/defaults';
import { useBreadcrumb } from '@/utils/useBreadcrumb';

// Redux
import { useDispatch, useSelector, RootState } from '@/redux/store';
import {
  setAssignAllWebinarsQuiz,
  setListingData,
} from '@/redux/slices/questionsSlice';

// API
import { useApiQueries } from '@/api';
import { endpoints } from '@/api/endpoints';

const AssignAllWebinarQuiz = () => {
  const { getListQuery, getPaginationQuery } = useApiQueries();

  const searchParams = useSearchParams();
  const serverErrorToast = useServerToast();

  const page: any = searchParams.get('page');
  const limit: any = searchParams.get('limit');
  const currentPage = page === NULL ? 1 : parseInt(page);
  const currentLimit = limit === NULL ? LIMIT : parseInt(limit);

  useBreadcrumb('Learning', assignAllWebinarQuiz);

  const dispatch = useDispatch();
  const {
    assignAllWebinarQuiz: { list, paginate, filters, sorting, refetch },
    listingData: { quizzes },
  } = useSelector((state: RootState) => state.questionsReducer);

  const [tableLoading, setTableLoading] = useState(false);
  const [listingLoading, setListingLoading] = useState(false);
  const [webinarQuizList, setWebinarQuizList] = useState<any>(EMPTY_ARRAY);
  const [filtersFlag, setFiltersFlag] = useState(false);
  const [filtersData, setFiltersData] = useState(UNDEFINED);
  const [sortingData] = useState({
    order: 'DESC',
    order_by: 'aqo.id',
  });

  const setAllWebinarsQuizCheckList = (data: any) => {
    const quizzes: any = [
      {
        id: 1,
        title: 'Select all',
        isChecked: true,
        items: _map(data, (row: any, key: string) => ({
          id: row?.id,
          key: key,
          title: row?.quiz_name,
          isChecked: true,
        })),
      },
    ];
    setWebinarQuizList(quizzes);
  };

  const getWebinarQuizList = async () => {
    setListingLoading(true);
    try {
      const response: any = await getListQuery(
        endpoints?.learning?.quiz?.list,
        { type: 'webinarDefault' }
      );
      if (response?.data?.success) {
        setAllWebinarsQuizCheckList(response?.data?.data);
        dispatch(
          setListingData({
            listingType: 'quizzes',
            data: response?.data?.data,
          })
        );
        return setListingLoading(false);
      }
      setListingLoading(false);
      serverErrorToast(response);
    } catch (error) {
      setListingLoading(false);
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
      type: 'assignAllWebinarQuiz',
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
          setAssignAllWebinarsQuiz({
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
        setAssignAllWebinarsQuiz({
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
    if (_size(quizzes?.list) === 0 || quizzes?.refresh) {
      getWebinarQuizList();
    } else {
      setAllWebinarsQuizCheckList(quizzes?.list);
    }
    const defaultFilters = setDefaultFilters();
    const checkFilters = !defaultFilters && filters;
    if (_size(list) !== 0 && !checkFilters && !refetch) return;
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

  return (
    <Box>
      <Meta title='Assign All Webinar' description='' />
      <AddAssignWebinar
        listingLoading={listingLoading}
        webinarQuizList={webinarQuizList}
        setWebinarQuizList={setWebinarQuizList}
        refresh={() =>
          refresh(currentPage, filtersData, sortingData, currentLimit)
        }
      />
      <Typography variant='h2' fontSize={22} marginTop={5} marginBottom={3}>
        List Of Assign Organizations For Webinar Quiz
      </Typography>
      <Filters
        filtersFlag={filtersFlag}
        apply={setFilters}
        reset={resetFilters}
      />
      <Table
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
  AssignAllWebinarQuiz,
  modulesAccess?.questions?.quizzes?.webinars?.assignAllWebinarsQuiz
);
