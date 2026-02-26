'use client';

// Libraries
import { useState, useEffect } from 'react';
import { useRouter, useSearchParams } from 'next/navigation';
import Typography from '@mui/material/Typography';
import Box from '@mui/material/Box';
import Grid from '@mui/material/Grid';
import moment from 'moment';
import _filter from 'lodash/filter';
import _map from 'lodash/map';
import _includes from 'lodash/includes';
import _size from 'lodash/size';
import _find from 'lodash/find';

// Common Components
import SelectBox from '@/components/SelectBox';
import Table from './table';

// Utils
import { modulesAccess } from '@/utils/allowRoles';
import withRole from '@/utils/withRole';
import { dataManagerDashboardReviewTable } from '@/utils/breadcrumbList';
import {
  EMPTY_ARRAY,
  UNDEFINED,
  LIMIT,
  NULL,
} from '@common/constants/defaults';
import { getYearsList, checkIsFilterEmpty } from '@common/helpers/defaults';
import Meta from '@/utils/meta';
import { useServerToast } from '@/utils/serverError';
import { useBreadcrumb } from '@/utils/useBreadcrumb';

// Redux
import { useDispatch, useSelector, RootState } from '@/redux/store';
import { setTableFilter } from '@/redux/slices/commonSlice';
import { setUsersList } from '@/redux/slices/DataManager/usersSlice';

// Hook
import useAuth from '@/contexts/useAuth';

// API
import { useApiQueries } from '@/api';

const defaultCurrentDate = {
  id: moment().year(),
  title: `${moment().year()}`,
};

const Review = () => {
  const { getPaginationQuery } = useApiQueries();
  const { user } = useAuth();

  useBreadcrumb('Dashboard', dataManagerDashboardReviewTable);

  const router = useRouter();
  const dispatch = useDispatch();
  const searchParams = useSearchParams();
  const serverErrorToast = useServerToast();

  const page: any = searchParams.get('page');
  const limit: any = searchParams.get('limit');
  const currentPage = page === NULL ? 1 : parseInt(page);
  const currentLimit = limit === NULL ? LIMIT : parseInt(limit);

  const {
    usersList: { list, paginate, filters, sorting, refetch },
  } = useSelector((state: RootState) => state.dataManagerUsersReducer);

  const [loading, setLoading] = useState(false);
  const [selectYear, setSelectYear] = useState(defaultCurrentDate);
  const [sortingData] = useState({
    order: 'DESC',
    order_by: 'company.created',
  });

  const refresh = async (newPage: number, filters?: any, limit?: number) => {
    setLoading(true);
    const paginateData = {
      ...filters,
      page: newPage || 1,
      limit: limit || LIMIT,
    };
    try {
      const response: any = await getPaginationQuery(
        '/health-checkup/form-instructions/paginate',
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
          setUsersList({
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
        setUsersList({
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
      setLoading(false);
      return serverErrorToast(error);
    }
  };

  const setDefaultFilters = () => {
    let year: any = searchParams.get('year');
    setSelectYear(
      _find(getYearsList(), { id: parseInt(year) }) || defaultCurrentDate
    );
    const filters: any = {
      year: parseInt(year) || UNDEFINED,
    };
    const isEmpty = checkIsFilterEmpty(filters);
    if (!isEmpty) {
      return filters;
    }
    return UNDEFINED;
  };

  useEffect(() => {
    const defaultFilters = setDefaultFilters();
    const checkFilters =
      (!defaultFilters && filters) || paginate?.page !== currentPage;
    if (_size(list) !== 0 && !checkFilters && !refetch) return;
    refresh(currentPage, defaultFilters, currentLimit);
  }, []);

  useEffect(() => {
    dispatch(setTableFilter({ users: `?${searchParams.toString()}` }));
  }, [searchParams]);

  return (
    <Box>
      <Meta title='Manage Organization' description='' />
      <Grid container alignItems='center' spacing={2} marginBottom={3.7}>
        <Grid size={{ xs: 12, sm: 12, md: 6, lg: 6 }}>
          <Typography variant='h2'>Manage Organization</Typography>
        </Grid>
        <Grid
          className='flex-justify-flex-end'
          size={{ xs: 12, sm: 12, md: 6, lg: 6 }}
          gap={1.3}
        >
          <SelectBox
            list={getYearsList()}
            name='year'
            value={selectYear}
            onChange={(value: any) => {
              setSelectYear(value);
              refresh(1, { year: value?.id });
              router.push(`/data-manager-dashboard${`?year=${value.id}`}`);
            }}
            optionKey='title'
            width={110}
            disableClearable
          />
        </Grid>
      </Grid>
      <Table
        loading={loading}
        currentPage={currentPage}
        currentLimit={currentLimit}
        usersList={list}
        sortingData={sorting}
        paginate={paginate}
        setLoading={setLoading}
        refresh={(newPage: any, sorting: any, limit: any) =>
          refresh(newPage, { year: selectYear?.id }, limit)
        }
      />
    </Box>
  );
};

export default withRole(
  Review,
  modulesAccess?.globalDataManagerAndDataManager?.dataManagerDashboard?.list
);
