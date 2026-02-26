// Libraries
import { useState, useEffect } from 'react';
import { useSearchParams } from 'next/navigation';
import _size from 'lodash/size';

// Common Components
import Table from './table';

// Utils
import {
  EMPTY_ARRAY,
  UNDEFINED,
  LIMIT,
  NULL,
} from '@common/constants/defaults';
import { useServerToast } from '@/utils/serverError';

// Redux
import { useDispatch, useSelector, RootState } from '@/redux/store';
import { setOrganizationInformationList } from '@/redux/slices/administrationSlice';

// API
import { useApiQueries } from '@/api';

const OrganizationInformation = ({
  activeTab,
  loadInformation,
  setLoadInformation,
}: any) => {
  const { getPaginationQuery } = useApiQueries();

  const searchParams = useSearchParams();
  const serverErrorToast = useServerToast();

  const dispatch = useDispatch();
  const {
    globalCoachDashboard: {
      organizationInformationList: { list, paginate, sorting },
    },
  } = useSelector((state: RootState) => state.administrationReducer);

  const page: any = searchParams.get('page');
  const limit: any = searchParams.get('limit');
  const currentPage = page === NULL ? 1 : parseInt(page);
  const currentLimit = limit === NULL ? LIMIT : parseInt(limit);

  const [loading, setLoading] = useState(false);
  const [sortingData] = useState({
    order: 'DESC',
    order_by: 'id',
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
      user: 0,
      summary: loadInformation ? 1 : UNDEFINED,
    };
    try {
      const response: any = await getPaginationQuery(
        '/coach/coaches/dashboard',
        paginateData
      );
      setLoading(false);
      setLoadInformation(false);
      if (response?.data?.success) {
        const {
          data: {
            data: {
              company: { list, page, pages, limit, total },
            },
          },
        } = response;
        return dispatch(
          setOrganizationInformationList({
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
        setOrganizationInformationList({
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
      setLoadInformation(false);
      return serverErrorToast(error);
    }
  };

  useEffect(() => {
    const checkFilters = paginate?.page !== currentPage;
    if (_size(list) !== 0 && !checkFilters) return;
    refresh(currentPage, sortingData, currentLimit);
  }, []);

  useEffect(() => {
    if (loadInformation) {
      refresh(currentPage, sortingData, currentLimit);
    }
  }, [loadInformation]);

  return (
    <Table
      loadInformation={loadInformation}
      activeTab={activeTab}
      loading={loading}
      currentPage={currentPage}
      currentLimit={currentLimit}
      quickLinkFoldersList={list}
      sortingData={sorting}
      paginate={paginate}
      refresh={(newPage: any, sorting: any, limit: any) =>
        refresh(newPage, sorting, limit)
      }
    />
  );
};

export default OrganizationInformation;
