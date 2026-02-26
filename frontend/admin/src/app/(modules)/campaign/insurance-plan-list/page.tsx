'use client';

// Libraries
import { useState, useEffect } from 'react';
import { useSearchParams } from 'next/navigation';
import Box from '@mui/material/Box';
import _size from 'lodash/size';

// Common Components
import Filters from './filters';
import Table from './table';

// Utils
import { modulesAccess } from '@/utils/allowRoles';
import withRole from '@/utils/withRole';
import { EMPTY_ARRAY, LIMIT, NULL } from '@common/constants/defaults';
import Meta from '@/utils/meta';
import { insurancePlansTable } from '@/utils/breadcrumbList';
import { useServerToast } from '@/utils/serverError';
import { useBreadcrumb } from '@/utils/useBreadcrumb';

// Redux
import { useDispatch, useSelector, RootState } from '@/redux/store';
import { setTableFilter } from '@/redux/slices/commonSlice';
import {
  setInsurancePlansList,
  setInsurancePlansListRefetch,
  setInsurancePlansListActions,
} from '@/redux/slices/campaignSlice';

// API
import { useApiQueries } from '@/api';

const InsurancePlans = () => {
  const { getPaginationQuery } = useApiQueries();

  useBreadcrumb('Campaign', insurancePlansTable);
  const searchParams = useSearchParams();
  const serverErrorToast = useServerToast();

  const page: any = searchParams.get('page');
  const limit: any = searchParams.get('limit');
  const currentPage = page === NULL ? 1 : parseInt(page);
  const currentLimit = limit === NULL ? LIMIT : parseInt(limit);

  const dispatch = useDispatch();
  const {
    insurancePlansList: { list, paginate, sorting, refetch },
  } = useSelector((state: RootState) => state.campaignReducer);

  const [loading, setLoading] = useState(false);
  const [sortingData] = useState({
    order: 'DESC',
    order_by: 'insuranceplan.id',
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
        '/incentive/insurance-plan/paginate',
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
          setInsurancePlansList({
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
        setInsurancePlansList({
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
    dispatch(setTableFilter({ insurancePlans: `?${searchParams.toString()}` }));
  }, [searchParams]);

  return (
    <Box>
      <Meta title='Campaign' description='' />
      <Filters />
      <Table
        loading={loading}
        currentPage={currentPage}
        currentLimit={currentLimit}
        insurancePlansList={list}
        sortingData={sorting}
        paginate={paginate}
        setLoading={setLoading}
        setInsurancePlansListRefetch={() =>
          dispatch(setInsurancePlansListRefetch(true))
        }
        setInsurancePlansListActions={(actionsDetails: any) =>
          dispatch(setInsurancePlansListActions(actionsDetails))
        }
        refresh={(newPage: any, sorting: any, limit: any) =>
          refresh(newPage, sorting, limit)
        }
      />
    </Box>
  );
};

export default withRole(
  InsurancePlans,
  modulesAccess?.campaign?.insurancePlanList?.list
);
