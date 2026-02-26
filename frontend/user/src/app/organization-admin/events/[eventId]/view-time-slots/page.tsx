'use client';

import DeleteConfirmationModal from '@/components/Modal/DeleteConfirmation';
import EmptyTable from '@/components/Table/EmptyTable';
import TableRowsLoader from '@/components/Table/tableRowsLoader';
import { BackSvg, DeleteSvg, EditSvg } from '@/images/module';
import { setPageRoute } from '@common/helpers/defaults';
import {
  EMPTY_FIELD,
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
import ActionButton from '@/components/Table/actionButton';
import _filter from 'lodash/filter';
import { useTranslation } from '@/contexts/LangContext';
import useMediaQuery from '@mui/material/useMediaQuery';
import Button from '@/components/Button';
import PageContainer from '@/components/Container/pageContainer';
import { timeSlotColumns } from '@/utils/tableColumns';
import Typography from '@mui/material/Typography';
import useLangTranslation from '@/contexts/useLangTranslation';
import CustomTable from '@/components/Table';
import {
  deleteSlots,
  slotsPaginate,
} from '@/redux/actions/oragnizationActions/Events';
import _isEmpty from 'lodash/isEmpty';
import WithRole from '@/utils/withRole';
import IconButtonStyled from '@/components/IconButton';
import { useApiQueries } from '@/api';
import useAuth from '@/contexts/useAuth';
import { modulesAccess } from '@/utils/allowRoles';

const ViewTimeSlot = () => {
  const { deleteQuery, getPaginationQuery } = useApiQueries();
  useLangTranslation({
    menu: ['OrgAdmin'],
    sub_menu: {
      OrgAdmin: ['Menu', 'Events'],
    },
  });
  const { t } = useTranslation();
  const { user } = useAuth();
  const router = useRouter();
  const isMobile = useMediaQuery(SCREEN_SOLUTION.MOBILE);
  const { eventId } = useParams<{
    eventId: string;
  }>();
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
  const [paginateData, setPaginateData] = useState<any>([]);

  const serverErrorToast = useServerToast();
  const successToast = useErrorToast('success');

  useEffect(() => {
    refreshData(currentPage, currentLimit);
  }, [currentPage, currentLimit]);

  const handlePageChange = (page: number, limit: any) => {
    let route: any = setPageRoute(
      `${ORG_ROUTE.EVENTS}/${eventId}/view-time-slots`,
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
      ev_events_id: eventId ? parseInt(eventId) : NULL,
      page,
      limit,
      order_by: 'id',
      order: 'DESC',
    };
    setLoading(true);
    const res = await slotsPaginate(getPaginationQuery, payload);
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
    setUpdateLoading(true);

    const payload = {
      id: editId,
      ev_events_id: eventId,
    };

    const res = await deleteSlots(deleteQuery, payload);
    if (res?.success === 1) {
      successToast(res?.message);
      handleClose();
      refreshData(currentPage, currentLimit);
    } else {
      serverErrorToast(res);
    }
    setUpdateLoading(false);
  };

  const handleClose = () => {
    setEditId(NULL);
    setOpenDeleteModal(false);
  };

  return (
    <PageContainer
      moduleTitle={'Events'}
      pageTitle={'Slot Listing'}
      startIcon={
        <IconButtonStyled
          onClick={() => {
            router.push(ORG_ROUTE.EVENTS);
          }}
          sx={{ mr: 1 }}
        >
          <BackSvg fillColor='var(--icon-opacity)' />
        </IconButtonStyled>
      }
      action={
        paginateData?.[0]?.organization_id !== 0 &&
        (user.role_id !== ROLE.CHAMPION ||
          paginateData?.[0]?.created_by === user.id) && (
          <Button
            onClick={() => {
              router.push(`${ORG_ROUTE.EVENTS}/${eventId}/add-time-slots`);
            }}
            minwidth={isMobile ? '100%' : 'fit-content'}
            text='Add Event Timeslot'
          />
        )
      }
      plugin='Events'
    >
      {openDeleteModal && (
        <DeleteConfirmationModal
          openModal={openDeleteModal}
          content={'Are you sure that you want to delete this time slot?'}
          loading={updateLoading}
          toggle={handleClose}
          deleteRecord={handleDelete}
        />
      )}
      <CustomTable
        col={timeSlotColumns}
        handlePageChange={handlePageChange}
        limit={paginate.limit}
        page={paginate?.page}
        totalRecords={paginate?.total}
        totalPages={paginate?.pages}
        pagination={true}
      >
        {loading ? (
          <TableRowsLoader columnNum={_size(timeSlotColumns)} rowsNum={LIMIT} />
        ) : _size(paginateData) === 0 ? (
          <EmptyTable colNum={_size(timeSlotColumns)} />
        ) : (
          _map(paginateData, (row, index) => (
            <TableRow key={row.id}>
              <TableCell> {row?.start_date}</TableCell>
              <TableCell>{`${row?.start_time} - ${row?.end_time}`}</TableCell>
              <TableCell>
                <Typography
                  color='var(--link-color)'
                  className='cursor-pointer user-select'
                  sx={{ textDecoration: 'underline', whiteSpace: 'nowrap' }}
                  onClick={() => {
                    router.push(
                      `${ORG_ROUTE.EVENTS}/${eventId}/view-time-slots/${row.id}/slot-listing`
                    );
                  }}
                >
                  {t('Slot Listing')}
                </Typography>
              </TableCell>

              <TableCell width={'200px'}>
                {row.organization_id !== 0 &&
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
                    <ActionButton
                      icon={<EditSvg />}
                      title='Edit'
                      link={`${ORG_ROUTE.EVENTS}/${eventId}/add-time-slots/${row.id}`}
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
