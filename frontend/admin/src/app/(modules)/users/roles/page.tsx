'use client';

// Libraries
import { useEffect, useState } from 'react';
import { useSearchParams } from 'next/navigation';
import Box from '@mui/material/Box';
import _size from 'lodash/size';

// Common Components
import Filters from './filters';
import Table from './table';

// Utils
import { modulesAccess } from '@/utils/allowRoles';
import withRole from '@/utils/withRole';
import Meta from '@/utils/meta';
import { EMPTY_ARRAY, LIMIT, NULL } from '@common/constants/defaults';
import { userRoleTable } from '@/utils/breadcrumbList';
import { useServerToast } from '@/utils/serverError';
import { useBreadcrumb } from '@/utils/useBreadcrumb';

// Redux
import { useDispatch, useSelector, RootState } from '@/redux/store';
import { setTableFilter } from '@/redux/slices/commonSlice';
import { setRolesList, setRolesListActions } from '@/redux/slices/usersSlice';

// API
import { useApiQueries } from '@/api';

const Roles = () => {
  const { getPaginationQuery } = useApiQueries();

  useBreadcrumb('Users', userRoleTable);
  const searchParams = useSearchParams();
  const serverErrorToast = useServerToast();

  const page: any = searchParams.get('page');
  const limit: any = searchParams.get('limit');
  const currentPage = page === NULL ? 1 : parseInt(page);
  const currentLimit = limit === NULL ? LIMIT : parseInt(limit);

  const dispatch = useDispatch();
  const {
    rolesList: { list, paginate, sorting, refetch },
  } = useSelector((state: RootState) => state.usersReducer);

  const [loading, setLoading] = useState(false);
  const [sortingData] = useState({
    order: 'DESC',
    order_by: 'role.title',
  });

  const refresh = async (
    newPage: number,
    sorting: any = sortingData,
    limit?: number
  ) => {
    setLoading(true);
    const paginateData = {
      page: newPage || 1,
      limit: limit || LIMIT,
      ...sorting,
    };
    try {
      const response: any = await getPaginationQuery(
        '/role/paginate',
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
          setRolesList({
            list,
            paginate: {
              page,
              pages,
              limit,
              total,
            },
            sorting: sorting,
            refetch: false,
          })
        );
      }
      dispatch(
        setRolesList({
          list: EMPTY_ARRAY,
          paginate: {
            page: 1,
            pages: 0,
            limit: LIMIT,
            total: 0,
          },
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
    refresh(currentPage, sortingData, currentLimit);
  }, []);

  useEffect(() => {
    dispatch(setTableFilter({ roles: `?${searchParams.toString()}` }));
  }, [searchParams]);

  return (
    <Box>
      <Meta title='Roles' description='' />
      <Filters />
      <Table
        loading={loading}
        currentPage={currentPage}
        currentLimit={currentLimit}
        rolesList={list}
        sortingData={sorting}
        paginate={paginate}
        setLoading={setLoading}
        refresh={(newPage: any, sorting: any, limit: any) =>
          refresh(newPage, sorting, limit)
        }
        setRolesListActions={(actionsDetails: any) =>
          dispatch(setRolesListActions(actionsDetails))
        }
      />
    </Box>
  );
};

export default withRole(Roles, modulesAccess?.users?.roles?.list);
