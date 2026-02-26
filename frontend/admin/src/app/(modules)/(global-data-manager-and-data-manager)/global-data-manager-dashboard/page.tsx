'use client';

// Libraries
import { useState, useEffect } from 'react';
import { useRouter, useSearchParams } from 'next/navigation';
import Box from '@mui/material/Box';
import moment from 'moment';
import _filter from 'lodash/filter';
import _map from 'lodash/map';
import _includes from 'lodash/includes';
import _size from 'lodash/size';

// Common Components
import Filters from './filters';
import Table from './table';

// Utils
import { modulesAccess } from '@/utils/allowRoles';
import withRole from '@/utils/withRole';
import { globalDataManagerDashboardReviewTable } from '@/utils/breadcrumbList';
import { EMPTY_ARRAY, LIMIT, NULL } from '@common/constants/defaults';
import Meta from '@/utils/meta';
import { useServerToast } from '@/utils/serverError';
import { useSelectionHandlers } from '@/utils/useTableRowSelectionHandlers';
import { useBreadcrumb } from '@/utils/useBreadcrumb';

// Redux
import { useDispatch, useSelector, RootState } from '@/redux/store';
import { setTableFilter } from '@/redux/slices/commonSlice';
import { setUsersList } from '@/redux/slices/DataManager/usersSlice';

// API
import { useApiQueries } from '@/api';

const Review = () => {
  const router = useRouter();
  const { getPaginationQuery } = useApiQueries();

  useBreadcrumb('Dashboard', globalDataManagerDashboardReviewTable);
  const dispatch = useDispatch();
  const searchParams = useSearchParams();
  const serverErrorToast = useServerToast();

  const page: any = searchParams.get('page');
  const limit: any = searchParams.get('limit');
  const year: any = searchParams.get('year');
  const currentPage = page === NULL ? 1 : parseInt(page);
  const currentLimit = limit === NULL ? LIMIT : parseInt(limit);

  const {
    usersList: { list, paginate, filters, sorting, refetch },
  } = useSelector((state: RootState) => state.dataManagerUsersReducer);

  const [loading, setLoading] = useState(false);
  const [currentYear, setCurrentYear] = useState<any>(
    parseInt(year) || moment().year()
  );
  const [sortingData] = useState({
    order: 'DESC',
    order_by: 'id',
  });

  const refresh = async (
    newPage: number,
    year: string,
    sorting: any = sortingData,
    limit?: number
  ) => {
    setLoading(true);
    const paginateData = {
      ...sorting,
      page: newPage || 1,
      limit: limit || LIMIT,
      year: year || currentYear,
    };
    try {
      const response: any = await getPaginationQuery(
        '/health-checkup/data-managers/dashboard',
        paginateData
      );
      setLoading(false);
      if (response?.data?.success) {
        const {
          data: {
            data: { list, page, pages, limit, total },
          },
        } = response;
        setCurrentYear(year);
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

  useEffect(() => {
    const checkFilters = paginate?.page !== currentPage;
    if (_size(list) !== 0 && !checkFilters && !refetch) return;
    refresh(currentPage, currentYear, sortingData, currentLimit);
  }, []);

  useEffect(() => {
    dispatch(setTableFilter({ users: `?${searchParams.toString()}` }));
  }, [searchParams]);

  const {
    selectedAll,
    selected,
    handleClearAllClick,
    handleSelectAllClick,
    handleSelectSingleClick,
  } = useSelectionHandlers(list);

  const handlePageChange = (year: string) => {
    handleClearAllClick();
    if (selectedAll && currentPage !== 1) {
      const params = new URLSearchParams(window.location.search);
      params.set('page', (currentPage - 1).toString());
      refresh(currentPage - 1, year, sortingData, currentLimit);
      router.push(`/global-data-manager-dashboard?${params.toString()}`);
    } else {
      refresh(currentPage, year, sortingData, currentLimit);
    }
  };

  return (
    <Box>
      <Meta title='Dashboard' description='' />
      <Filters
        selected={selected}
        setLoading={setLoading}
        handleClearAllClick={handleClearAllClick}
        refresh={handlePageChange}
      />
      <Table
        loading={loading}
        currentPage={currentPage}
        currentLimit={currentLimit}
        reviewList={list}
        sortingData={sorting}
        paginate={paginate}
        selectedAll={selectedAll}
        selected={selected}
        handleClearAllClick={handleClearAllClick}
        handleSelectAllClick={handleSelectAllClick}
        handleSelectSingleClick={handleSelectSingleClick}
        refresh={(newPage: any, sorting: any, limit: any) =>
          refresh(newPage, currentYear, sorting, limit)
        }
      />
    </Box>
  );
};

export default withRole(
  Review,
  modulesAccess?.globalDataManagerAndDataManager?.globalDataManagerDashboard
    ?.list
);
