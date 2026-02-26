'use client';

import CustomTable from '@/components/Table';
import EmptyTable from '@/components/Table/EmptyTable';
import TableRowsLoader from '@/components/Table/tableRowsLoader';
import { setPageRoute } from '@common/helpers/defaults';
import { getDateFormat } from '@common/helpers/date';
import {
  EMPTY_FIELD,
  LIMIT,
  NULL,
  UNDEFINED,
} from '@common/constants/defaults';
import { ORG_ROUTE } from '@/utils/routeConstant';
import { useErrorToast, useServerToast } from '@/utils/serverError';
import Stack from '@mui/material/Stack';
import TableCell from '@mui/material/TableCell';
import TableRow from '@mui/material/TableRow';
import { useRouter, useSearchParams } from 'next/navigation';
import { Fragment, useEffect, useState } from 'react';
import _map from 'lodash/map';
import _size from 'lodash/size';
import _filter from 'lodash/filter';
import { activityApprovalColumns } from '@/utils/tableColumns';
import {
  ApprovedstatusSvg,
  ApproveOutlineSVG,
  DeclineOutlineSVG,
  NotApprovedstatusSvg,
  PendingstatusSvg,
  ViewSvg,
} from '@/images/module';
import ActionButton from '@/components/Table/actionButton';
import ConfirmationModal from '@/components/Modal/ConfirmtionModal';
import PageContainer from '@/components/Container/pageContainer';
import Filter from './components/Filter';
import {
  completeActivitiesPaginate,
  activitiesStatusUpdate,
} from '@/redux/actions/oragnizationActions/myPlans';
import WithRole from '@/utils/withRole';
import { useApiQueries } from '@/api';
import { modulesAccess } from '@/utils/allowRoles';
import useLangTranslation from '@/contexts/useLangTranslation';

const ActivityApproval = () => {
  useLangTranslation({
    menu: ['OrgAdmin'],
    sub_menu: {
      OrgAdmin: ['Menu', 'ActivityApproval'],
    },
  });
  const { addUpdateQuery, getPaginationQuery } = useApiQueries();
  const router = useRouter();

  const searchParams = useSearchParams();
  const paramsPage: any = searchParams.get('page');
  const currentPage = paramsPage === NULL ? 1 : parseInt(paramsPage);
  const paramsLimit: any = searchParams.get('limit');
  const currentLimit = paramsLimit === NULL ? LIMIT : parseInt(paramsLimit);
  const searchStr: any = searchParams.get('search');
  const search_by: any = searchParams.get('search_by');
  const status: any = searchParams.get('status');
  const date: any = searchParams.get('date');

  const [paginate, setPaginate] = useState<any>({
    total: 0,
    pages: 0,
    page: 1,
    limit: LIMIT,
  });
  const [loading, setLoading] = useState(false);
  const [paginateData, setPaginateData] = useState<any>([]);
  const [updateLoading, setUpdateLoading] = useState(false);
  const [updateStatusModal, setOpenUpdateStatusModal] = useState(false);
  const [type, setType] = useState<any>(null);
  const [editId, setEditId] = useState<any>(null);

  const serverErrorToast = useServerToast();
  const successToast = useErrorToast('success');

  useEffect(() => {
    refreshData(
      currentPage,
      { searchStr, search_by, status, date },
      currentLimit
    );
  }, [currentPage, searchStr, search_by, status, date, currentLimit]);

  const handlePageChange = (page: number, limit: any) => {
    let route: any = setPageRoute(
      ORG_ROUTE.ACTIVITY_APPROVALS,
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
      flag_status: '4',
      search_str: filter.searchStr || UNDEFINED,
      filter_by: filter.search_by || UNDEFINED,
      status: filter.status || NULL,
      upload_date: filter.date || UNDEFINED,
      order_by: 'ca.id',
      order: 'DESC',
    };
    setLoading(true);
    const res = await completeActivitiesPaginate(getPaginationQuery, payload);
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

  const handleStatusUpdate = async () => {
    setUpdateLoading(true);

    const payload = {
      id: editId,
      status: type === 'approve' ? 1 : 2,
    };

    const res = await activitiesStatusUpdate(addUpdateQuery, payload);
    if (res?.success === 1) {
      successToast(res?.message);
      handleClose();
      refreshData(
        currentPage,
        { searchStr, search_by, status, date },
        currentLimit
      );
    } else {
      serverErrorToast(res);
    }
    setUpdateLoading(false);
  };

  const handleFilterSubmit = (values: any) => {
    router.replace(
      `${ORG_ROUTE.ACTIVITY_APPROVALS}?search=${
        encodeURIComponent(values.searchValue) || ''
      }&status=${values.status?.id || ''}&search_by=${
        values.searchBy?.id || ''
      }&date=${values.date ? getDateFormat(values.date, 'YYYY-MM-DD') : ''}`
    );
  };

  const handleFilterReset = () => {
    router.replace(ORG_ROUTE.ACTIVITY_APPROVALS);
  };

  const handleClose = () => {
    setOpenUpdateStatusModal(!updateStatusModal);
    setType(NULL);
  };
  return (
    <PageContainer
      moduleTitle='Activity Approval'
      pageTitle='Manage Activity Approvals'
      plugin='Myplan'
    >
      {updateStatusModal && (
        <ConfirmationModal
          openModal={updateStatusModal}
          title='Approval Confirmation'
          loading={updateLoading}
          toggle={handleClose}
          description={
            type === 'approve'
              ? 'Are you sure that you want to Approve this Activity?'
              : 'Are you sure that you want to Decline this Activity?'
          }
          action={handleStatusUpdate}
        />
      )}
      <Filter
        handleSubmit={handleFilterSubmit}
        handleReset={handleFilterReset}
      />
      <CustomTable
        col={activityApprovalColumns}
        handlePageChange={handlePageChange}
        limit={paginate.limit}
        page={paginate?.page}
        totalRecords={paginate?.total}
        totalPages={paginate?.pages}
        pagination={true}
      >
        {loading ? (
          <TableRowsLoader
            columnNum={_size(activityApprovalColumns)}
            rowsNum={LIMIT}
          />
        ) : _size(paginateData) === 0 ? (
          <EmptyTable colNum={_size(activityApprovalColumns)} />
        ) : (
          _map(paginateData, (row, index) => (
            <TableRow key={row.id}>
              <TableCell>{row?.users?.code || EMPTY_FIELD}</TableCell>
              <TableCell>{row?.users?.username || EMPTY_FIELD}</TableCell>
              <TableCell>{row?.users?.full_name || EMPTY_FIELD}</TableCell>
              <TableCell>{row?.ma?.mb?.mp?.name || EMPTY_FIELD}</TableCell>
              <TableCell>{row?.ma?.mb?.name || EMPTY_FIELD}</TableCell>
              <TableCell>
                {row?.ma?.maa?.name || row?.ac?.activity_name || EMPTY_FIELD}
              </TableCell>
              <TableCell>{row?.created || EMPTY_FIELD}</TableCell>
              <TableCell align='center'>
                {row.status === 0 ? (
                  <PendingstatusSvg fillColor={''} fillShirt={''} />
                ) : row.status === 2 ? (
                  <NotApprovedstatusSvg fillColor={''} fillShirt={''} />
                ) : (
                  <ApprovedstatusSvg fillColor={''} fillShirt={''} />
                )}
              </TableCell>
              <TableCell>
                <Stack direction={'row'}>
                  {row.status === 0 && (
                    <Fragment>
                      <ActionButton
                        icon={<ApproveOutlineSVG />}
                        title='Approve'
                        onClick={() => {
                          setOpenUpdateStatusModal(!updateStatusModal);
                          setType('approve');
                          setEditId(row.id);
                        }}
                      />
                      <ActionButton
                        icon={<DeclineOutlineSVG />}
                        title='Decline'
                        onClick={() => {
                          setOpenUpdateStatusModal(!updateStatusModal);
                          setType('decline');
                          setEditId(row.id);
                        }}
                      />
                    </Fragment>
                  )}
                  <ActionButton
                    icon={<ViewSvg />}
                    title='View'
                    link={`${ORG_ROUTE.ACTIVITY_APPROVALS}/view/${row.id}`}
                  />
                </Stack>
              </TableCell>
            </TableRow>
          ))
        )}
      </CustomTable>
    </PageContainer>
  );
};

export default WithRole(ActivityApproval, modulesAccess.activityApprovals);
