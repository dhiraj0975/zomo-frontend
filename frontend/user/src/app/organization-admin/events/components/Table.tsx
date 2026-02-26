'use client';

import DeleteConfirmationModal from '@/components/Modal/DeleteConfirmation';
import EmptyTable from '@/components/Table/EmptyTable';
import TableRowsLoader from '@/components/Table/tableRowsLoader';
import useAuth from '@/contexts/useAuth';
import { BackSvg, ChatSvg, DeleteSvg, EditSvg } from '@/images/module';
import {
  EMPTY_FIELD,
  LIMIT,
  NULL,
  SCREEN_SOLUTION,
  UNDEFINED,
} from '@common/constants/defaults';
import ROLE from '@common/constants/roles';
import { ORG_ROUTE } from '@/utils/routeConstant';
import { useErrorToast, useServerToast } from '@/utils/serverError';
import Stack from '@mui/material/Stack';
import TableCell from '@mui/material/TableCell';
import TableRow from '@mui/material/TableRow';
import { useRouter, useSearchParams } from 'next/navigation';
import { Fragment, useEffect, useState } from 'react';
import _map from 'lodash/map';
import _size from 'lodash/size';
import ActionButton from '@/components/Table/actionButton';
import _filter from 'lodash/filter';
import { useTranslation } from '@/contexts/LangContext';
import useMediaQuery from '@mui/material/useMediaQuery';
import Button from '@/components/Button';
import PageContainer from '@/components/Container/pageContainer';
import {
  eventColumns,
  MoreEventColumns,
  reOrderEventColumns,
} from '@/utils/tableColumns';
import CustomizedSwitch from '@/components/Switch/Switch';
import ConfirmationModal from '@/components/Modal/ConfirmtionModal';
import Typography from '@mui/material/Typography';
import AddCategoryModal from './AddCategoryModal';
import {
  addUpdateEvents,
  deleteEvent,
  deleteEventCategory,
  eventAndCategoryList,
  eventOrgListPaginate,
  reorderingEvents,
} from '@/redux/actions/oragnizationActions/Events';
import _isEmpty from 'lodash/isEmpty';
import _includes from 'lodash/includes';
import IconButtonStyled from '@/components/IconButton';
import GlobalCell from '@/components/Table/globalCell';
import { useApiQueries } from '@/api';

import { RootState, useSelector } from '@/redux/store';
import { setPageRoute } from '@common/helpers/defaults';
import ReOrderListModal from '@/components/ReOrderListModal';
import CustomTable from '@/components/Table';

const EventTable = ({ eventId }: { eventId?: any }) => {
  const { addUpdateQuery, deleteQuery, getListQuery } = useApiQueries();
  const { t } = useTranslation();
  const router = useRouter();
  const { user } = useAuth();
  const tableColumns = eventId ? MoreEventColumns : eventColumns;
  const isMobile = useMediaQuery(SCREEN_SOLUTION.MOBILE);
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
  const [updateLoading, setUpdateLoading] = useState(false);
  const [openDeleteModal, setOpenDeleteModal] = useState(false);
  const [editId, setEditId] = useState<any>(null);
  const [updateStatusModal, setOpenUpdateStatusModal] = useState(false);
  const [status, setStatus] = useState<any>(NULL);
  const [paginateData, setPaginateData] = useState<any>([]);
  const [addModal, setAddModal] = useState(false);
  const [type, setType] = useState<any>(NULL);
  const searchStr: any = searchParams.get('search');
  const [openReorderModal, setOpenReorderModal] = useState(false);

  const serverErrorToast = useServerToast();
  const successToast = useErrorToast('success');

  const { pluginData: activePlugins } = useSelector(
    (state: RootState) => state.UserPlugin
  );

  useEffect(() => {
    refreshData(currentPage, searchStr, currentLimit);
  }, [currentPage, currentLimit]);

  const refreshData = async (
    page: any,
    searchStr: any,
    limit: any = paginate.limit
  ) => {
    const payload = {
      org_id: user.org_id,
      category_id: eventId,
      page,
      limit,
      search_str: searchStr || UNDEFINED,
      order_by: 'ql.sort_order',
      order: 'ASC',
    };
    setLoading(true);
    // const res = await eventAndCategoryList(getListQuery, payload);
    const res = await eventOrgListPaginate(getListQuery, payload);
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

  const handlePageChange = (page: number, limit: any) => {
    let route: any = setPageRoute(
      ORG_ROUTE.EVENTS,
      paginate.page,
      paginate.limit,
      page,
      limit
    );
    router.push(route);
    setPaginate({ ...paginate, page, limit });
  };

  const handleDelete = async () => {
    setUpdateLoading(true);

    const payload = {
      id: editId,
      c_companies_id: type === 'category' ? user.org_id : UNDEFINED,
    };

    const res =
      type === 'category'
        ? await deleteEventCategory(deleteQuery, payload)
        : await deleteEvent(deleteQuery, payload);
    if (res?.success === 1) {
      successToast(res?.message);
      handleClose();
      refreshData(currentPage, searchStr, currentLimit);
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
    setAddModal(false);
  };

  const reordering = async (data: any) => {
    setLoading(true);
    const payload = {
      order: _map(data, (item) => ({ id: item.id, type: item.TYPE })),
    };

    const res = await reorderingEvents(addUpdateQuery, payload);
    if (res?.success === 1) {
      successToast(res?.message);
      refreshData(currentPage, searchStr, currentLimit);
    } else {
      serverErrorToast(res);
    }
    setLoading(false);
  };

  const handleStatusUpdate = async (status: number) => {
    setUpdateLoading(true);

    const payload = {
      id: editId,
      organization_id: `${user.org_id}`,
      status,
    };

    const res = await addUpdateEvents(addUpdateQuery, payload, editId);
    if (res?.success === 1) {
      successToast(res?.message);
      handleClose();
      refreshData(currentPage, searchStr, currentLimit);
    } else {
      serverErrorToast(res);
    }
    setUpdateLoading(false);
  };

  const renderTableRow = ({ row }: any) => {
    return (
      <Fragment>
        <TableCell>{row?.listorder}</TableCell>

        {row?.TYPE === 'event' ? (
          <>
            {/* Event Name */}
            <TableCell>
              <GlobalCell
                text={row?.event_name}
                condition={row?.organization_id === 0}
              />
            </TableCell>

            {/* Booking Count */}
            <TableCell align='center'>
              {row?.organization_id !== 0 && row?.booking_count ? (
                <ActionButton
                  icon={
                    <Typography variant='caption'>
                      {row?.booking_count}
                    </Typography>
                  }
                  title=''
                  onClick={() =>
                    router.push(
                      `${ORG_ROUTE.EVENTS}/${row?.id}/unregistered-users`
                    )
                  }
                  mr='0'
                />
              ) : (
                EMPTY_FIELD
              )}
            </TableCell>

            {/* Empty if no eventId */}
            {!eventId && <TableCell>{EMPTY_FIELD}</TableCell>}

            {/* Timeslots */}
            <TableCell>
              {!_includes([1, 2, 3], row?.event_type) ? (
                row?.slot ? (
                  <Typography
                    fontWeight={500}
                    color='var(--link-color)'
                    className='cursor-pointer user-select'
                    sx={{ textDecoration: 'underline', whiteSpace: 'nowrap' }}
                    onClick={() =>
                      router.push(
                        `${ORG_ROUTE.EVENTS}/${row?.id}/view-time-slots`
                      )
                    }
                  >
                    {t('View Timeslots')}
                  </Typography>
                ) : row?.organization_id !== 0 &&
                  (user?.role_id !== ROLE.CHAMPION ||
                    row?.created_by_user_id === user?.id) ? (
                  <Typography
                    fontWeight={500}
                    color='var(--link-color)'
                    className='cursor-pointer user-select'
                    sx={{ textDecoration: 'underline', whiteSpace: 'nowrap' }}
                    onClick={() =>
                      router.push(
                        `${ORG_ROUTE.EVENTS}/${row?.id}/add-time-slots`
                      )
                    }
                  >
                    {t('Add Timeslots')}
                  </Typography>
                ) : (
                  EMPTY_FIELD
                )
              ) : (
                EMPTY_FIELD
              )}
            </TableCell>

            {/* Status Switch */}
            {openReorderModal ? (
              NULL
            ) : (
              <TableCell>
                {row?.organization_id !== 0 ? (
                  <CustomizedSwitch
                    defaultChecked={row?.status === 1}
                    onChange={() => {
                      setEditId(row?.id);
                      setStatus(row?.status === 1 ? 0 : 1);
                      setOpenUpdateStatusModal(!updateStatusModal);
                    }}
                    disabled={
                      user?.role_id === ROLE.CHAMPION &&
                      row?.created_by_user_id !== user?.id
                    }
                  />
                ) : (
                  EMPTY_FIELD
                )}
              </TableCell>
            )}

            {/* Chat */}
            {openReorderModal ? (
              NULL
            ) : (
              <TableCell align='center'>
                {row?.organization_id !== 0 &&
                row?.user_email === user?.email &&
                _includes(activePlugins, 'Chat') ? (
                  <ActionButton
                    icon={<ChatSvg />}
                    title='Chat'
                    onClick={() =>
                      router.push(`${ORG_ROUTE.EVENTS}/${row?.id}/chat`)
                    }
                    mr='0'
                  />
                ) : (
                  EMPTY_FIELD
                )}
              </TableCell>
            )}
            {/* Delete/Edit */}
            {openReorderModal ? (
              NULL
            ) : (
              <TableCell>
                {row?.organization_id !== 0 &&
                (user?.role_id !== ROLE.CHAMPION ||
                  row?.created_by_user_id === user?.id) ? (
                  <Stack direction='row'>
                    <ActionButton
                      icon={<DeleteSvg />}
                      title='Delete'
                      onClick={() => {
                        setEditId(row?.id);
                        setOpenDeleteModal(true);
                        setType(row?.TYPE);
                      }}
                    />
                    <ActionButton
                      icon={<EditSvg />}
                      title='Edit'
                      link={`${ORG_ROUTE.ADD_EVENTS}/${row?.id}`}
                    />
                  </Stack>
                ) : (
                  EMPTY_FIELD
                )}
              </TableCell>
            )}
          </>
        ) : (
          <>
            {/* Category */}
            <TableCell>{row?.category_name}</TableCell>
            <TableCell align='center'>{EMPTY_FIELD}</TableCell>

            {!eventId && (
              <TableCell>
                <Typography
                  fontWeight={500}
                  color='var(--link-color)'
                  className='cursor-pointer user-select'
                  sx={{ textDecoration: 'underline', whiteSpace: 'nowrap' }}
                  onClick={() => router.push(`${ORG_ROUTE.EVENTS}/${row?.id}`)}
                >
                  {t('View More Events')}
                </Typography>
              </TableCell>
            )}
            {openReorderModal ? NULL : <TableCell>{EMPTY_FIELD}</TableCell>}
            {openReorderModal ? NULL : <TableCell>{EMPTY_FIELD}</TableCell>}
            <TableCell align='center'>{EMPTY_FIELD}</TableCell>
            {openReorderModal ? (
              NULL
            ) : (
              <TableCell>
                {user?.role_id !== ROLE.CHAMPION ||
                row?.created_by_user_id === user?.id ? (
                  <Stack direction='row'>
                    <ActionButton
                      icon={<DeleteSvg />}
                      title='Delete'
                      onClick={() => {
                        setEditId(row?.id);
                        setOpenDeleteModal(true);
                        setType(row?.TYPE);
                      }}
                    />
                    <ActionButton
                      icon={<EditSvg />}
                      title='Edit'
                      onClick={() => {
                        setEditId(row?.id);
                        setAddModal?.(true);
                      }}
                    />
                  </Stack>
                ) : (
                  EMPTY_FIELD
                )}
              </TableCell>
            )}
          </>
        )}
      </Fragment>
    );
  };

  return (
    <PageContainer
      moduleTitle={'Events'}
      pageTitle={'Event Listing'}
      startIcon={
        eventId && (
          <IconButtonStyled
            onClick={() => {
              router.push(ORG_ROUTE.EVENTS);
            }}
            sx={{ mr: 1 }}
          >
            <BackSvg fillColor='var(--icon-opacity)' />
          </IconButtonStyled>
        )
      }
      action={
        <Stack
          direction={{ xs: 'column', sm: 'row' }}
          justifyContent={'end'}
          gap={'16px'}
          width={isMobile ? '100%' : 'fit-content'}
        >
          <Button
            onClick={() => {
              setOpenReorderModal(true);
            }}
            minwidth={isMobile ? '100%' : 'fit-content'}
            text='Change Event Order'
          />
          {!eventId && (
            <Button
              onClick={() => {
                setAddModal(true);
              }}
              width={isMobile ? '100%' : 'fit-content'}
              text='Add Event Category'
            />
          )}
          <Button
            onClick={() => {
              router.push(ORG_ROUTE.ADD_EVENTS);
            }}
            width={isMobile ? '100%' : 'fit-content'}
            text='Add Event'
          />
        </Stack>
      }
      plugin='Events'
    >
      {openReorderModal && (
        <ReOrderListModal
          open={openReorderModal}
          modalTitle={'Change Event Order'}
          close={() => {
            setOpenReorderModal(false);
            refreshData(currentPage, searchStr, currentLimit);
          }}
          listApiType='list'
          listApi={() =>
            eventAndCategoryList(getListQuery, {
              org_id: user.org_id,
              category_id: eventId,
            })
          }
          reOrderApi={(data: any) =>
            reorderingEvents(addUpdateQuery, {
              order: _map(data, (item) => ({ id: item.id, type: item.TYPE })),
              c_companies_id: user.org_id,
            })
          }
          tableColumns={reOrderEventColumns}
          tableBody={(row: any) => (
            <Fragment>
              {renderTableRow({
                row,
              })}
            </Fragment>
          )}
        />
      )}
      {openDeleteModal && (
        <DeleteConfirmationModal
          openModal={openDeleteModal}
          content={'Are you sure that you want to delete this event?'}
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
      {addModal && (
        <AddCategoryModal
          title={editId ? 'Edit Event Category' : 'Add Event Category'}
          open={addModal}
          editId={editId}
          close={handleClose}
          refreshData={refreshData}
        />
      )}
      <CustomTable
        col={tableColumns}
        handlePageChange={handlePageChange}
        page={paginate?.page}
        limit={paginate?.limit}
        totalRecords={paginate?.total}
        totalPages={paginate?.pages}
        pagination={_size(paginateData) === 0 ? false : true}
      >
        {loading ? (
          <TableRowsLoader columnNum={_size(tableColumns)} rowsNum={LIMIT} />
        ) : _size(paginateData) === 0 ? (
          <EmptyTable colNum={_size(tableColumns)} />
        ) : (
          _map(paginateData, (row, index: number) => (
            <TableRow key={index}>
              {renderTableRow({
                row,
              })}
            </TableRow>
          ))
        )}
      </CustomTable>
    </PageContainer>
  );
};

export default EventTable;
