'use client';

import DeleteConfirmationModal from '@/components/Modal/DeleteConfirmation';
import EmptyTable from '@/components/Table/EmptyTable';
import TableRowsLoader from '@/components/Table/tableRowsLoader';
import { BackSvg, DeleteSvg } from '@/images/module';
import { setPageRoute } from '@common/helpers/defaults';
import { getDateFormat } from '@common/helpers/date';
import {
  EMPTY_ARRAY,
  EMPTY_FIELD,
  EMPTY_STRING,
  LIMIT,
  NULL,
  SCREEN_SOLUTION,
} from '@common/constants/defaults';
import ROLE from '@common/constants/roles';
import { ORG_ROUTE } from '@/utils/routeConstant';
import { useErrorToast, useServerToast } from '@/utils/serverError';
import Stack from '@mui/material/Stack';
import TableCell from '@mui/material/TableCell';
import TableRow from '@mui/material/TableRow';
import { useParams, useRouter, useSearchParams } from 'next/navigation';
import { useEffect, useState } from 'react';
import _map from 'lodash/map';
import _size from 'lodash/size';
import _isEmpty from 'lodash/isEmpty';
import ActionButton from '@/components/Table/actionButton';
import _filter from 'lodash/filter';
import useMediaQuery from '@mui/material/useMediaQuery';
import Button from '@/components/Button';
import PageContainer from '@/components/Container/pageContainer';
import { slotListingColumns } from '@/utils/tableColumns';
import ConfirmationModal from '@/components/Modal/ConfirmtionModal';
import Typography from '@mui/material/Typography';
import useLangTranslation from '@/contexts/useLangTranslation';
import CustomTable from '@/components/Table';
import CheckBoxButton from '@/components/CheckBox/CheckBoxButton';
import CustomizedSwitch from '@/components/Switch/Switch';
import Filter from './components/Filter';
import {
  deleteSlotTime,
  slotTimePaginate,
  slotTimeUpdateStatus,
} from '@/redux/actions/oragnizationActions/Events';
import WithRole from '@/utils/withRole';
import IconButtonStyled from '@/components/IconButton';
import { useApiQueries } from '@/api';
import useAuth from '@/contexts/useAuth';
import { modulesAccess } from '@/utils/allowRoles';

const ViewTimeSlot = () => {
  const { addUpdateQuery, deleteQuery, getPaginationQuery } = useApiQueries();
  useLangTranslation({
    menu: ['OrgAdmin'],
    sub_menu: {
      OrgAdmin: ['Menu', 'Events'],
    },
  });
  const { user } = useAuth();
  const router = useRouter();
  const isMobile = useMediaQuery(SCREEN_SOLUTION.MOBILE);
  const { eventId, slotId } = useParams<{
    eventId: string;
    slotId: string;
  }>();
  const searchParams = useSearchParams();
  const paramsPage: any = searchParams.get('page');
  const currentPage = paramsPage === NULL ? 1 : parseInt(paramsPage);
  const paramsLimit: any = searchParams.get('limit');
  const currentLimit = paramsLimit === NULL ? LIMIT : parseInt(paramsLimit);
  const date: any = searchParams.get('date');
  const [paginate, setPaginate] = useState<any>({
    total: 0,
    pages: 0,
    page: 1,
    limit: LIMIT,
  });
  const [loading, setLoading] = useState(false);
  const [updateLoading, setUpdateLoading] = useState(false);
  const [openDeleteModal, setOpenDeleteModal] = useState(false);
  const [editId, setEditId] = useState<any>(null);
  const [updateStatusModal, setOpenUpdateStatusModal] = useState(false);
  const [status, setStatus] = useState<any>(NULL);
  const [checkAll, setCheckAll] = useState(false);
  const [checkedIds, setCheckedIds] = useState<any>([]);
  const [paginateData, setPaginateData] = useState<any>([]);
  const [activateDeactivateModal, setActivateDeactivateModal] = useState(false);
  const [actionType, setActionType] = useState<string>();
  const serverErrorToast = useServerToast();
  const successToast = useErrorToast('success');

  useEffect(() => {
    refreshData(currentPage, { date }, currentLimit);
  }, [currentPage, date, currentLimit]);

  const handlePageChange = (page: number, limit: any) => {
    clearSelectors();
    let route: any = setPageRoute(
      `${ORG_ROUTE.EVENTS}/${eventId}/view-time-slots/${slotId}/slot-listing`,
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
    clearSelectors();
    const payload = {
      ev_events_id: parseInt(eventId),
      ev_slots_id: parseInt(slotId),
      search_str: filter.date || '',
      page,
      limit,
      order_by: 'est.id',
      order: 'ASC',
    };
    setLoading(true);
    const res = await slotTimePaginate(getPaginationQuery, payload);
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

  const handleDelete = async () => {
    clearSelectors();
    setUpdateLoading(true);

    const payload = {
      id: editId,
      ev_events_id: parseInt(eventId),
    };

    const res = await deleteSlotTime(deleteQuery, payload);
    if (res?.success === 1) {
      successToast(res?.message);
      handleClose();
      refreshData(currentPage, { date }, currentLimit);
    } else {
      serverErrorToast(res);
    }
    setUpdateLoading(false);
  };

  const handleClose = () => {
    setEditId(NULL);
    setStatus(NULL);
    setOpenUpdateStatusModal(false);
    setOpenDeleteModal(false);
    setActivateDeactivateModal(false);
    setActionType(EMPTY_STRING);
  };

  const handleStatusUpdate = async (status: number) => {
    clearSelectors();
    setUpdateLoading(true);

    const payload = {
      id: `${editId}`,
      status,
    };

    const res = await slotTimeUpdateStatus(addUpdateQuery, payload);
    if (res?.success === 1) {
      successToast(res?.message);
      handleClose();
      refreshData(currentPage, { date }, currentLimit);
    } else {
      serverErrorToast(res);
    }
    setUpdateLoading(false);
  };

  const handleActiveDeactive = async () => {
    setUpdateLoading(true);

    const payload = {
      id: checkedIds.join(','),
      status:
        actionType === 'activate'
          ? 1
          : actionType === 'deactivate'
          ? 0
          : actionType === 'delete'
          ? 2
          : NULL,
    };

    const res = await slotTimeUpdateStatus(addUpdateQuery, payload);
    if (res?.success === 1) {
      successToast(res?.message);
      handleClose();
      clearSelectors();
      refreshData(currentPage, { date }, currentLimit);
    } else {
      serverErrorToast(res);
    }
    setUpdateLoading(false);
  };

  const clearSelectors = () => {
    setCheckAll(false);
    setCheckedIds(EMPTY_ARRAY);
  };

  const handleCheckBoxChange = (selectedRowId: any) => {
    clearSelectors();
    const newcheckedIds = checkedIds.includes(selectedRowId)
      ? checkedIds.filter((id: any) => id !== selectedRowId)
      : [...checkedIds, selectedRowId];
    setCheckedIds(newcheckedIds);
  };

  const setRowCheckAll = (checkAll: any) => {
    setCheckAll(!checkAll);
    if (!checkAll) {
      setCheckedIds(_map(paginateData, 'id'));
    } else {
      setCheckedIds(EMPTY_ARRAY);
    }
  };

  const handleFilterSubmit = (values: any) => {
    clearSelectors();
    router.replace(
      `${
        ORG_ROUTE.EVENTS
      }/${eventId}/view-time-slots/${slotId}/slot-listing?date=${
        values.date ? getDateFormat(values.date, 'YYYY-MM-DD') : ''
      }`
    );
  };

  const handleFilterReset = () => {
    clearSelectors();
    router.replace(
      `${ORG_ROUTE.EVENTS}/${eventId}/view-time-slots/${slotId}/slot-listing`
    );
  };

  return (
    <PageContainer
      moduleTitle={'Events'}
      pageTitle={'Slot Time Listing'}
      startIcon={
        <IconButtonStyled
          onClick={() => {
            router.push(`${ORG_ROUTE.EVENTS}/${eventId}/view-time-slots`);
          }}
          sx={{ mr: 1 }}
        >
          <BackSvg fillColor='var(--icon-opacity)' />
        </IconButtonStyled>
      }
      plugin='Events'
    >
      {openDeleteModal && (
        <DeleteConfirmationModal
          openModal={openDeleteModal}
          content={'Are you sure that you want to delete this slot?'}
          loading={updateLoading}
          toggle={handleClose}
          deleteRecord={handleDelete}
        />
      )}
      {updateStatusModal && (
        <ConfirmationModal
          openModal={updateStatusModal}
          title='Change Status Confirmation'
          loading={updateLoading}
          toggle={handleClose}
          description='Are you sure that you want to change status?'
          action={() => handleStatusUpdate(status)}
        />
      )}
      {activateDeactivateModal && (
        <ConfirmationModal
          openModal={activateDeactivateModal}
          title='Change Status Confirmation'
          loading={updateLoading}
          toggle={handleClose}
          saveButton={_isEmpty(checkedIds) ? false : true}
          description={
            !_isEmpty(checkedIds)
              ? `Are you sure that you want to ${actionType} this Time Slots?`
              : `Please select at least one time slots`
          }
          action={handleActiveDeactive}
        />
      )}
      <Stack
        direction={{ xs: 'column', md: 'row' }}
        justifyContent={'space-between'}
        gap={'16px'}
      >
        <Filter
          handleSubmit={handleFilterSubmit}
          handleReset={handleFilterReset}
        />
        {!_isEmpty(paginateData) &&
          paginateData?.[0]?.slot?.organization_id !== 0 &&
          (user?.role_id !== ROLE.CHAMPION ||
            paginateData?.[0]?.created_by === user?.id) && (
            <Stack direction={'row'} gap={'16px'}>
              <Button
                onClick={() => {
                  setActionType('activate');
                  setActivateDeactivateModal(true);
                }}
                width={isMobile ? '100%' : 'auto'}
                borderColor='transparent'
                textColor='#FFF'
                backgroundColor='#1DC894'
                text='Activate Selected'
              />
              <Button
                onClick={() => {
                  setActionType('deactivate');
                  setActivateDeactivateModal(true);
                }}
                width={isMobile ? '100%' : 'auto'}
                borderColor='transparent'
                textColor='#FFF'
                backgroundColor='#FF9800'
                text='Deactivate Selected'
              />
              <Button
                onClick={() => {
                  setActionType('delete');
                  setActivateDeactivateModal(true);
                }}
                width={isMobile ? '100%' : 'auto'}
                borderColor='transparent'
                textColor='#FFF'
                backgroundColor='#F1416C'
                text='Delete Selected'
              />
            </Stack>
          )}
      </Stack>
      <CustomTable
        col={slotListingColumns}
        handlePageChange={handlePageChange}
        limit={paginate.limit}
        page={paginate?.page}
        totalRecords={paginate?.total}
        totalPages={paginate?.pages}
        pagination={true}
        checkComponent={
          <CheckBoxButton
            checked={checkAll}
            onClick={() => setRowCheckAll(checkAll)}
          />
        }
      >
        {loading ? (
          <TableRowsLoader
            columnNum={_size(slotListingColumns)}
            rowsNum={LIMIT}
          />
        ) : _size(paginateData) === 0 ? (
          <EmptyTable colNum={_size(slotListingColumns)} />
        ) : (
          _map(paginateData, (row, index) => (
            <TableRow key={row.id}>
              <TableCell>
                <CheckBoxButton
                  checked={checkedIds?.includes(row.id)}
                  onClick={() => {
                    handleCheckBoxChange(row.id);
                  }}
                />
              </TableCell>
              <TableCell>{`${row.slotdate}, ${row?.slotstarttime} - ${row?.slotendtime}`}</TableCell>
              <TableCell align='center'>
                {row?.slot?.organization_id !== 0 && row?.total_booked !== 0 ? (
                  <ActionButton
                    icon={
                      <Typography variant='caption'>
                        {row?.total_booked}
                      </Typography>
                    }
                    title=''
                    onClick={() => {
                      router.push(
                        `${ORG_ROUTE.EVENTS}/${eventId}/attendee-list/${row.id}?slotId=${slotId}`
                      );
                    }}
                    mr='0'
                  />
                ) : (
                  EMPTY_FIELD
                )}
              </TableCell>
              <TableCell>
                {row?.slot?.organization_id !== 0 &&
                (user?.role_id !== ROLE.CHAMPION ||
                  row?.created_by === user?.id) ? (
                  <CustomizedSwitch
                    defaultChecked={row?.status === 1 ? true : false}
                    onChange={() => {
                      setEditId(row.id);
                      setStatus(row.status === 1 ? 0 : 1);
                      setOpenUpdateStatusModal(!updateStatusModal);
                    }}
                  />
                ) : (
                  EMPTY_FIELD
                )}
              </TableCell>
              <TableCell>
                {row?.slot?.organization_id !== 0 &&
                (user?.role_id !== ROLE.CHAMPION ||
                  row?.created_by === user?.id) ? (
                  <Stack direction={'row'}>
                    <ActionButton
                      icon={<DeleteSvg />}
                      title='Delete'
                      onClick={() => {
                        setEditId(row.id);
                        setOpenDeleteModal(!openDeleteModal);
                      }}
                    />
                  </Stack>
                ) : (
                  EMPTY_FIELD
                )}
              </TableCell>
            </TableRow>
          ))
        )}
      </CustomTable>
    </PageContainer>
  );
};

export default WithRole(ViewTimeSlot, modulesAccess.event);
