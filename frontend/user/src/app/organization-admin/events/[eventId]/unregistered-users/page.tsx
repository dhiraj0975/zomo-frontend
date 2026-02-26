'use client';

import DeleteConfirmationModal from '@/components/Modal/DeleteConfirmation';
import EmptyTable from '@/components/Table/EmptyTable';
import TableRowsLoader from '@/components/Table/tableRowsLoader';
import { BackSvg, DeleteSvg } from '@/images/module';
import { customSearchByKeyPath } from '@common/helpers/defaults';
import {
  EMPTY_ARRAY,
  EMPTY_FIELD,
  EMPTY_STRING,
  LIMIT,
  NULL,
} from '@common/constants/defaults';
import { ORG_ROUTE } from '@/utils/routeConstant';
import { useErrorToast, useServerToast } from '@/utils/serverError';
import Stack from '@mui/material/Stack';
import TableCell from '@mui/material/TableCell';
import TableRow from '@mui/material/TableRow';
import { useParams, useRouter } from 'next/navigation';
import { useEffect, useState } from 'react';
import _map from 'lodash/map';
import _size from 'lodash/size';
import ActionButton from '@/components/Table/actionButton';
import _filter from 'lodash/filter';
import PageContainer from '@/components/Container/pageContainer';
import { removeUsersColumns } from '@/utils/tableColumns';
import useLangTranslation from '@/contexts/useLangTranslation';
import CustomTable from '@/components/Table';
import {
  deleteUsersBooking,
  getOneEvent,
} from '@/redux/actions/oragnizationActions/Events';
import Filter from '@/components/Filter';
import WithRole from '@/utils/withRole';
import { useApiQueries } from '@/api';
import { modulesAccess } from '@/utils/allowRoles';
import { setDateFormat, setStartEndTimeFormat } from '@common/helpers/date';
import IconButtonStyled from '@/components/IconButton';

const ViewTimeSlot = () => {
  const { deleteQuery, getOneQuery } = useApiQueries();
  useLangTranslation({
    menu: ['OrgAdmin'],
    sub_menu: {
      OrgAdmin: ['Menu', 'Events'],
    },
  });
  const router = useRouter();
  const { eventId } = useParams<{
    eventId: string;
  }>();

  const [loading, setLoading] = useState(false);
  const [updateLoading, setUpdateLoading] = useState(false);
  const [openDeleteModal, setOpenDeleteModal] = useState(false);
  const [editId, setEditId] = useState<any>(null);
  const [usersList, setUsersList] = useState<any>(EMPTY_ARRAY);
  const [search, setSearch] = useState<string>(EMPTY_STRING);

  const serverErrorToast = useServerToast();
  const successToast = useErrorToast('success');

  useEffect(() => {
    refreshData();
  }, []);

  const refreshData = async () => {
    const payload = {
      id: parseInt(eventId),
    };
    setLoading(true);
    const res = await getOneEvent(getOneQuery, payload);
    if (res?.success === 1) {
      setUsersList(res?.data?.bookings);
    } else {
      serverErrorToast(res);
    }
    setLoading(false);
  };

  const handleDelete = async () => {
    setUpdateLoading(true);

    const payload = {
      id: editId,
      ev_events_id: parseInt(eventId),
    };

    const res = await deleteUsersBooking(deleteQuery, payload);
    if (res?.success === 1) {
      successToast(res?.message);
      handleClose();
      refreshData();
    } else {
      serverErrorToast(res);
    }
    setUpdateLoading(false);
  };

  const handleClose = () => {
    setEditId(NULL);
    setOpenDeleteModal(false);
  };

  const handleFilterSubmit = (values: any) => {
    setSearch(values.searchValue);
  };

  const handleFilterReset = () => {
    setSearch(EMPTY_STRING);
  };

  const filteredList = customSearchByKeyPath(
    usersList,
    search,
    'user.full_name'
  );

  return (
    <PageContainer
      moduleTitle={'Events'}
      pageTitle={'Removed Users'}
      plugin='Events'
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
      <Filter
        handleSubmit={handleFilterSubmit}
        handleReset={handleFilterReset}
      />
      <CustomTable col={removeUsersColumns} pagination={false}>
        {loading ? (
          <TableRowsLoader
            columnNum={_size(removeUsersColumns)}
            rowsNum={LIMIT}
          />
        ) : _size(filteredList) === 0 ? (
          <EmptyTable colNum={_size(removeUsersColumns)} />
        ) : (
          _map(filteredList, (row, index) => (
            <TableRow key={row.id}>
              <TableCell> {row?.user?.full_name || EMPTY_FIELD}</TableCell>
              <TableCell> {row?.user?.email || EMPTY_FIELD}</TableCell>

              <TableCell>
                {!row?.slotTiming
                  ? 'Deleted'
                  : `${setDateFormat(
                      row?.slotTiming?.slotdate
                    )} ${setStartEndTimeFormat(
                      row?.slotTiming?.slotstarttime,
                      row?.slotTiming?.slotendtime
                    )}`}
              </TableCell>
              <TableCell align='center'>{row?.count}</TableCell>
              <TableCell>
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
              </TableCell>
            </TableRow>
          ))
        )}
      </CustomTable>
    </PageContainer>
  );
};

export default WithRole(ViewTimeSlot, modulesAccess.event);
