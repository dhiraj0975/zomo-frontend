'use client';

// Libraries
import { useEffect, useState } from 'react';
import { useSearchParams } from 'next/navigation';
import Box from '@mui/material/Box';

// Common Components
import Table from './table';

// Utils
import { modulesAccess } from '@/utils/allowRoles';
import withRole from '@/utils/withRole';
import { EMPTY_ARRAY, LIMIT, NULL } from '@common/constants/defaults';
import Meta from '@/utils/meta';
import { importUsersUploadHistory } from '@/utils/breadcrumbList';
import { useServerToast } from '@/utils/serverError';
import { useBreadcrumb } from '@/utils/useBreadcrumb';

// API
import { useApiQueries } from '@/api';

const InternalLinks = () => {
  const { getPaginationQuery } = useApiQueries();

  useBreadcrumb('Upload History', importUsersUploadHistory);
  const searchParams = useSearchParams();
  const serverErrorToast = useServerToast();

  const page: any = searchParams.get('page');
  const limit: any = searchParams.get('limit');
  const currentPage = page === NULL ? 1 : parseInt(page);
  const currentLimit = limit === NULL ? LIMIT : parseInt(limit);

  const [loading, setLoading] = useState(false);
  const [internalLinkList, setInternalLinkList] = useState(EMPTY_ARRAY);
  const [sortingData, setSortingData] = useState({
    order: 'DESC',
    order_by: 'interlinks.added_date',
  });
  const [paginate, setPaginate] = useState({
    page: 1,
    pages: 0,
    limit: LIMIT,
    total: 0,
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
        '/interlinks/paginate',
        paginateData
      );
      setLoading(false);
      if (response?.data?.success) {
        const {
          data: {
            data: { list, page, pages, limit, total },
          },
        } = response;
        setPaginate({
          page,
          pages,
          limit,
          total,
        });
        setInternalLinkList(list);
        setSortingData(sorting);
        return;
      }
      setInternalLinkList(EMPTY_ARRAY);
      setPaginate({
        page: 1,
        pages: 0,
        limit: LIMIT,
        total: 0,
      });
      serverErrorToast(response);
    } catch (error) {
      setLoading(false);
      return serverErrorToast(error);
    }
  };

  useEffect(() => {
    refresh(currentPage, sortingData, currentLimit);
  }, []);

  return (
    <Box>
      <Meta title='Import Users Upload History' description='' />
      <Table
        loading={loading}
        currentPage={currentPage}
        currentLimit={currentLimit}
        internalLinkList={internalLinkList}
        sortingData={sortingData}
        paginate={paginate}
        refresh={(newPage: any, sorting: any, limit: any) =>
          refresh(newPage, sorting, limit)
        }
      />
    </Box>
  );
};

export default withRole(
  InternalLinks,
  modulesAccess?.healthCheckupProgram?.importHealthData?.uploadHistory
);
