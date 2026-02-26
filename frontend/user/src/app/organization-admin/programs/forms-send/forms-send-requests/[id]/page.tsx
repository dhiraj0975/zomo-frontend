'use client';

import PageContainer from '@/components/Container/pageContainer';
import React, { useEffect, useState } from 'react';
import Filter from './components/Filter';
import { useParams, useRouter, useSearchParams } from 'next/navigation';
import { ORG_ROUTE } from '@/utils/routeConstant';
import { LIMIT, NULL } from '@common/constants/defaults';
import CustomTable from '@/components/Table';
import TableRowsLoader from '@/components/Table/tableRowsLoader';
import TableCell from '@mui/material/TableCell';
import TableRow from '@mui/material/TableRow';
import _map from 'lodash/map';
import _size from 'lodash/size';
import EmptyTable from '@/components/Table/EmptyTable';
import { formSendRequestDetailsColumns } from '@/utils/tableColumns';
import { sendFormRequestedUserPaginate } from '@/redux/actions/oragnizationActions/programs';
import useAuth from '@/contexts/useAuth';
import { useServerToast } from '@/utils/serverError';
import { setPageRoute, getRowNumber } from '@common/helpers/defaults';
import ChipStyled from '@/components/Chip';
import WithRole from '@/utils/withRole';
import useLangTranslation from '@/contexts/useLangTranslation';
import { useApiQueries } from '@/api';
import { modulesAccess } from '@/utils/allowRoles';

const ViewFormRequests = () => {
  const { getPaginationQuery } = useApiQueries();
  useLangTranslation({
    menu: ['OrgAdmin'],
    sub_menu: {
      OrgAdmin: ['Menu', 'Programs'],
    },
  });
  const router = useRouter();
  const { user } = useAuth();
  const searchParams = useSearchParams();
  const paramsPage: any = searchParams.get('page');
  const currentPage = paramsPage === NULL ? 1 : parseInt(paramsPage);
  const paramsLimit: any = searchParams.get('limit');
  const currentLimit = paramsLimit === NULL ? LIMIT : parseInt(paramsLimit);
  const searchStr: any = searchParams.get('search');
  const filterBy: any = searchParams.get('filter_by');
  const status: any = searchParams.get('status');

  const [paginate, setPaginate] = useState<any>({
    total: 0,
    pages: 0,
    page: 1,
    limit: LIMIT,
  });
  const [loading, setLoading] = useState(false);
  const [paginateData, setPaginateData] = useState<any>([]);
  const serverErrorToast = useServerToast();
  const { id: requestId } = useParams<{ id: string }>();

  useEffect(() => {
    refreshData(currentPage, { searchStr, filterBy, status }, currentLimit);
  }, [searchStr, filterBy, status, currentPage, currentLimit]);

  const handlePageChange = (page: number, limit: any) => {
    let route: any = setPageRoute(
      `${ORG_ROUTE.FORMS_SEND_REQUESTS}/${requestId}`,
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
    filter: any,
    limit: any = paginate.limit
  ) => {
    const payload = {
      page,
      limit,
      filter_by: filter?.filterBy || '',
      status: filter?.status || '',
      search_str: filter?.searchStr || '',
      company_id: user.org_id,
      request_id: requestId,
      order_by: 'Formsendrequestuser.id',
      order: 'ASC',
    };
    setLoading(true);
    const res = await sendFormRequestedUserPaginate(
      getPaginationQuery,
      payload
    );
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
      `${ORG_ROUTE.FORMS_SEND_REQUESTS}/${requestId}${`?search=${
        encodeURIComponent(values.searchValue) || ''
      }&filter_by=${values.filterBy?.id || ''}&status=${
        values.status?.id || ''
      }`}`
    );
  };

  const handleFilterReset = () => {
    router.replace(`${ORG_ROUTE.FORMS_SEND_REQUESTS}/${requestId}`);
  };

  return (
    <PageContainer
      moduleTitle='Send Forms Requests'
      pageTitle='Forms Requests - User Lists'
    >
      <Filter
        handleSubmit={handleFilterSubmit}
        handleReset={handleFilterReset}
      />
      <CustomTable
        col={formSendRequestDetailsColumns}
        handlePageChange={handlePageChange}
        limit={paginate.limit}
        page={paginate?.page}
        totalRecords={paginate?.total}
        totalPages={paginate?.pages}
        pagination={true}
      >
        {loading ? (
          <TableRowsLoader
            columnNum={_size(formSendRequestDetailsColumns)}
            rowsNum={LIMIT}
          />
        ) : _size(paginateData) === 0 ? (
          <EmptyTable colNum={_size(formSendRequestDetailsColumns)} />
        ) : (
          _map(paginateData, (row, index) => (
            <TableRow key={index}>
              <TableCell>
                {getRowNumber(index, paginate.page, paginate.limit)}
              </TableCell>
              <TableCell>{row.name}</TableCell>
              <TableCell>{row.email}</TableCell>
              <TableCell>
                {row.email_status === 1 ? (
                  <ChipStyled className='completed' label='Send' />
                ) : row.email_status === 2 ? (
                  <ChipStyled className='incomplete' label='In Progress' />
                ) : row.email_status === 3 ? (
                  <ChipStyled className='not-approved' label='Not Send' />
                ) : (
                  <ChipStyled className='pending' label='Pending' />
                )}
              </TableCell>
            </TableRow>
          ))
        )}
      </CustomTable>
    </PageContainer>
  );
};

export default WithRole(ViewFormRequests, modulesAccess.programs);
