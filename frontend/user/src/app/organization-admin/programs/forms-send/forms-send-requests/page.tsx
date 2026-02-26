'use client';

import { Fragment, useEffect, useState } from 'react';
import { useRouter, useSearchParams } from 'next/navigation';
import { ORG_ROUTE } from '@/utils/routeConstant';
import CustomTable from '@/components/Table';
import TableRow from '@mui/material/TableRow';
import TableCell from '@mui/material/TableCell';
import TableRowsLoader from '@/components/Table/tableRowsLoader';
import _map from 'lodash/map';
import _size from 'lodash/size';
import ActionButton from '@/components/Table/actionButton';
import { ViewSVGWithCircle } from '@/images/module';
import useLangTranslation from '@/contexts/useLangTranslation';
import EmptyTable from '@/components/Table/EmptyTable';
import { LIMIT, NULL } from '@common/constants/defaults';
import { formSendRequestColumns } from '@/utils/tableColumns';
import { useServerToast } from '@/utils/serverError';
import { setPageRoute, getRowNumber } from '@common/helpers/defaults';
import useAuth from '@/contexts/useAuth';
import { sendFormRequestPaginate } from '@/redux/actions/oragnizationActions/programs';
import ChipStyled from '@/components/Chip';
import WithRole from '@/utils/withRole';
import { useApiQueries } from '@/api';
import { modulesAccess } from '@/utils/allowRoles';

const FormSendRequests = () => {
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
  const [paginate, setPaginate] = useState<any>({
    total: 0,
    pages: 0,
    page: 1,
    limit: LIMIT,
  });
  const [loading, setLoading] = useState(false);
  const [paginateData, setPaginateData] = useState<any>([]);
  const serverErrorToast = useServerToast();

  useEffect(() => {
    refreshData(currentPage, currentLimit);
  }, [currentPage, currentLimit]);

  const handlePageChange = (page: number, limit: any) => {
    let route: any = setPageRoute(
      ORG_ROUTE.FORMS_SEND_REQUESTS,
      paginate.page,
      paginate.limit,
      page,
      limit
    );
    router.push(route);
    setPaginate({ ...paginate, page, limit });
  };

  const refreshData = async (page: any, limit: any = paginate.limit) => {
    const payload = {
      page,
      limit,
      order_by: 'incentivereports.request_date',
      order: 'DESC',
      report_type: 'FormSend',
      org_id: user.org_id,
      user_id: user.id,
    };
    setLoading(true);
    // const res = await sendFormRequestPaginate(getPaginationQuery, payload);
    // if (res?.success === 1) {
    //   setPaginateData(res?.data?.list);
    //   setPaginate({
    //     ...paginate,
    //     total: res?.data?.total,
    //     pages: res?.data?.pages,
    //     page: res?.data?.page,
    //     limit: res?.data?.limit,
    //   });
    // } else {
    //   setPaginateData(NULL);
    //   serverErrorToast(res);
    // }
    setLoading(false);
  };

  return (
    <Fragment>
      <CustomTable
        col={formSendRequestColumns}
        handlePageChange={handlePageChange}
        limit={paginate.limit}
        page={paginate?.page}
        totalRecords={paginate?.total}
        totalPages={paginate?.pages}
        pagination={true}
      >
        {loading ? (
          <TableRowsLoader
            columnNum={_size(formSendRequestColumns)}
            rowsNum={LIMIT}
          />
        ) : _size(paginateData) === 0 ? (
          <EmptyTable colNum={_size(formSendRequestColumns)} />
        ) : (
          _map(paginateData, (row, index) => (
            <TableRow key={index}>
              <TableCell>
                {getRowNumber(index, paginate.page, paginate.limit)}
              </TableCell>
              <TableCell>{row.request_date}</TableCell>
              <TableCell>
                {row.status === 0 ? (
                  <ChipStyled className='pending' label='Pending' />
                ) : row.status === 1 ? (
                  <ChipStyled className='completed' label='Completed' />
                ) : (
                  <ChipStyled className='incomplete' label='In Progress' />
                )}
              </TableCell>
              <TableCell width={'200px'}>
                <ActionButton
                  icon={<ViewSVGWithCircle />}
                  title='View'
                  onClick={() => {
                    router.push(`${ORG_ROUTE.FORMS_SEND_REQUESTS}/${row.id}`);
                  }}
                />
              </TableCell>
            </TableRow>
          ))
        )}
      </CustomTable>
    </Fragment>
  );
};

export default WithRole(FormSendRequests, modulesAccess.programs);
