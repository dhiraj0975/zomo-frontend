'use client';

// Libraries
import { useState, useEffect } from 'react';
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
import { incentiveReportsTable } from '@/utils/breadcrumbList';
import { useServerToast } from '@/utils/serverError';
import { useBreadcrumb } from '@/utils/useBreadcrumb';

// Redux
import { useDispatch, useSelector, RootState } from '@/redux/store';
import {
  setIncentiveReportsList,
  setIncentiveReportsListActions,
} from '@/redux/slices/campaignSlice';

// API
import { useApiQueries } from '@/api';

const IncentiveReports = () => {
  const { getPaginationQuery } = useApiQueries();

  useBreadcrumb('Campaign', incentiveReportsTable);
  const searchParams = useSearchParams();
  const serverErrorToast = useServerToast();

  const page: any = searchParams.get('page');
  const limit: any = searchParams.get('limit');
  const currentPage = page === NULL ? 1 : parseInt(page);
  const currentLimit = limit === NULL ? LIMIT : parseInt(limit);

  const dispatch = useDispatch();
  const {
    incentiveReportsList: { list, paginate, sorting },
  } = useSelector((state: RootState) => state.campaignReducer);

  const [loading, setLoading] = useState(false);
  const [sortingData] = useState({
    order: 'DESC',
    order_by: 'incentivereports.created_date',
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
        '/incentive/incentivereports/paginate',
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
          setIncentiveReportsList({
            list,
            paginate: {
              page,
              pages,
              limit,
              total,
            },
            sorting: sorting,
          })
        );
      }
      dispatch(
        setIncentiveReportsList({
          list: EMPTY_ARRAY,
          paginate: {
            page: 1,
            pages: 0,
            limit: LIMIT,
            total: 0,
          },
          sorting: sortingData,
        })
      );
      serverErrorToast(response);
    } catch (error) {
      setLoading(false);
      return serverErrorToast(error);
    }
  };

  useEffect(() => {
    if (_size(list) !== 0 && paginate?.page !== currentPage) return;
    refresh(currentPage, sortingData, currentLimit);
  }, []);

  return (
    <Box>
      <Meta title='Campaign' description='' />
      <Table
        loading={loading}
        currentPage={currentPage}
        currentLimit={currentLimit}
        incentiveReportsList={list}
        sortingData={sorting}
        paginate={paginate}
        setLoading={setLoading}
        refresh={(newPage: any, sorting: any, limit: any) =>
          refresh(newPage, sorting, limit)
        }
        setIncentiveReportsListActions={(actionsDetails: any) =>
          dispatch(setIncentiveReportsListActions(actionsDetails))
        }
      />
    </Box>
  );
};

export default withRole(
  IncentiveReports,
  modulesAccess?.campaign?.incentiveReport
);
