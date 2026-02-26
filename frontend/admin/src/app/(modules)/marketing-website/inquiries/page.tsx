'use client';

// Libraries
import { useEffect, useState } from 'react';
import { useSearchParams } from 'next/navigation';
import Box from '@mui/material/Box';
import _size from 'lodash/size';

// Common Components
import Table from './table';

// Utils
import { modulesAccess } from '@/utils/allowRoles';
import withRole from '@/utils/withRole';
import { EMPTY_ARRAY, LIMIT, NULL } from '@common/constants/defaults';
import Meta from '@/utils/meta';
import { inquiriesTable } from '@/utils/breadcrumbList';
import { useServerToast } from '@/utils/serverError';
import { useBreadcrumb } from '@/utils/useBreadcrumb';

// Redux
import { useDispatch, useSelector, RootState } from '@/redux/store';
import { setInquiriesList } from '@/redux/slices/marketingWebsiteSlice';

// API
import { useApiQueries } from '@/api';

const Inquiries = () => {
  const { getPaginationQuery } = useApiQueries();

  useBreadcrumb('Marketing Website', inquiriesTable);
  const searchParams = useSearchParams();
  const serverErrorToast = useServerToast();

  const page: any = searchParams.get('page');
  const limit: any = searchParams.get('limit');
  const currentPage = page === NULL ? 1 : parseInt(page);
  const currentLimit = limit === NULL ? LIMIT : parseInt(limit);

  const dispatch = useDispatch();
  const {
    inquiriesList: { list, paginate, sorting, refetch },
  } = useSelector((state: RootState) => state.marketingWebsiteReducer);

  const [loading, setLoading] = useState(false);
  const [sortingData] = useState({
    order: 'DESC',
    order_by: 'marketing.id',
  });

  const refresh = async (
    newPage: number,
    sorting: any = sortingData,
    limit?: number
  ) => {
    setLoading(true);
    const paginateData = {
      ...sorting,
      page: newPage || 1,
      limit: limit || LIMIT,
    };
    try {
      const response: any = await getPaginationQuery(
        '/marketing/market-mail-list',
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
          setInquiriesList({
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
        setInquiriesList({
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

  return (
    <Box>
      <Meta title='Inquiries' description='' />
      <Table
        loading={loading}
        currentPage={currentPage}
        currentLimit={currentLimit}
        inquiriesList={list}
        sortingData={sorting}
        paginate={paginate}
        setLoading={setLoading}
        refresh={(newPage: any, sorting: any, limit: any) =>
          refresh(newPage, sorting, limit)
        }
      />
    </Box>
  );
};

export default withRole(
  Inquiries,
  modulesAccess?.marketingWebsite?.inquiries?.list
);
