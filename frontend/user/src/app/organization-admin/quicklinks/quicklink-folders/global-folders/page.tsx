'use client';

import CustomTable from '@/components/Table';
import EmptyTable from '@/components/Table/EmptyTable';
import TableRowsLoader from '@/components/Table/tableRowsLoader';
import useAuth from '@/contexts/useAuth';
import { setPageRoute } from '@common/helpers/defaults';
import { LIMIT, NULL, UNDEFINED } from '@common/constants/defaults';
import { ORG_ROUTE } from '@/utils/routeConstant';
import { useServerToast } from '@/utils/serverError';
import TableCell from '@mui/material/TableCell';
import TableRow from '@mui/material/TableRow';
import { useRouter, useSearchParams } from 'next/navigation';
import React, { Fragment, useEffect, useState } from 'react';
import _map from 'lodash/map';
import _size from 'lodash/size';
import { quickLinksFoldersPaginate } from '@/redux/actions/oragnizationActions/quicklink';
import Filter from '@/components/Filter';
import WithRole from '@/utils/withRole';
import { useApiQueries } from '@/api';
import { modulesAccess } from '@/utils/allowRoles';

const GlobalQuickLinksFolders = () => {
  const { getPaginationQuery } = useApiQueries();
  const router = useRouter();
  const { user } = useAuth();

  const searchParams = useSearchParams();
  const paramsPage: any = searchParams.get('page');
  const currentPage = paramsPage === NULL ? 1 : parseInt(paramsPage);
  const paramsLimit: any = searchParams.get('limit');
  const currentLimit = paramsLimit === NULL ? LIMIT : parseInt(paramsLimit);
  const searchStr: any = searchParams.get('search');
  const [paginate, setPaginate] = useState<any>({
    total: 0,
    pages: 0,
    page: 1,
    limit: LIMIT,
  });
  const [loading, setLoading] = useState(false);
  const tabelCol = ['Folder Name'];
  const [paginateData, setPaginateData] = useState<any>([]);
  const serverErrorToast = useServerToast();

  useEffect(() => {
    refreshData(currentPage, searchStr, currentLimit);
  }, [searchStr, currentPage, currentLimit]);

  const handlePageChange = (page: number, limit: any) => {
    let route: any = setPageRoute(
      ORG_ROUTE.GLOBAL_FOLDERS,
      paginate.page,
      paginate.limit,
      page,
      limit
    );
    router.push(route);
    setPaginate({ ...paginate, page, limit });
  };

  const refreshData = async (
    page: any,
    searchStr: any,
    limit: any = paginate.limit
  ) => {
    const payload = {
      c_companies_id: user.org_id,
      page,
      limit,
      search_str: searchStr || UNDEFINED,
      global_folder: 1,
      order_by: 'id',
      order: 'ASC',
    };
    setLoading(true);
    const res = await quickLinksFoldersPaginate(getPaginationQuery, payload);
    if (res?.success === 1) {
      setPaginateData(res?.data?.list);
      setPaginate({
        ...paginate,
        total: res?.data?.total,
        pages: res?.data?.pages,
        page: res?.data?.page,
        limit: res?.data?.limit,
      });
    } else {
      setPaginateData(NULL);
      serverErrorToast(res);
    }
    setLoading(false);
  };

  const handleFilterSubmit = (values: any) => {
    router.replace(
      `${ORG_ROUTE.GLOBAL_FOLDERS}${`?search=${
        encodeURIComponent(values.searchValue) || ''
      }`}`
    );
  };

  const handleFilterReset = () => {
    router.replace(ORG_ROUTE.GLOBAL_FOLDERS);
  };

  return (
    <Fragment>
      <Filter
        handleSubmit={handleFilterSubmit}
        handleReset={handleFilterReset}
      />
      <CustomTable
        col={tabelCol}
        handlePageChange={handlePageChange}
        limit={paginate.limit}
        page={paginate?.page}
        totalRecords={paginate?.total}
        totalPages={paginate?.pages}
        pagination={true}
      >
        {loading ? (
          <TableRowsLoader columnNum={_size(tabelCol)} rowsNum={LIMIT} />
        ) : _size(paginateData) === 0 ? (
          <EmptyTable colNum={_size(tabelCol)} />
        ) : (
          _map(paginateData, (row, index) => (
            <TableRow key={row.id}>
              <TableCell>{row.folder_name}</TableCell>
            </TableRow>
          ))
        )}
      </CustomTable>
    </Fragment>
  );
};

export default WithRole(GlobalQuickLinksFolders, modulesAccess.quickLinks);
