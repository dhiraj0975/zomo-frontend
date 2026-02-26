'use client';

import DeleteConfirmationModal from '@/components/Modal/DeleteConfirmation';
import EmptyTable from '@/components/Table/EmptyTable';
import TableRowsLoader from '@/components/Table/tableRowsLoader';
import { ApproveOutlineSVG, BackSvg, DeclineOutlineSVG } from '@/images/module';
import { LIMIT, NULL, UNDEFINED } from '@common/constants/defaults';
import { useErrorToast, useServerToast } from '@/utils/serverError';
import TableCell from '@mui/material/TableCell';
import TableRow from '@mui/material/TableRow';
import { useParams, useRouter, useSearchParams } from 'next/navigation';
import { useEffect, useState } from 'react';
import _map from 'lodash/map';
import _size from 'lodash/size';
import ActionButton from '@/components/Table/actionButton';
import _filter from 'lodash/filter';
import { attendeeListColumns } from '@/utils/tableColumns';
import useLangTranslation from '@/contexts/useLangTranslation';
import CustomTable from '@/components/Table';
import {
  attendeeList,
  deleteSlots,
  markAttendance,
} from '@/redux/actions/oragnizationActions/Events';
import ChipStyled from '@/components/Chip';
import PageContainer from '@/components/Container/pageContainer';
import WithRole from '@/utils/withRole';
import IconButtonStyled from '@/components/IconButton';
import { ORG_ROUTE } from '@/utils/routeConstant';
import { useApiQueries } from '@/api';
import { modulesAccess } from '@/utils/allowRoles';

const ViewTimeSlot = () => {
  const { addUpdateQuery, deleteQuery, getListQuery } = useApiQueries();
  useLangTranslation({
    menu: ['OrgAdmin'],
    sub_menu: {
      OrgAdmin: ['Menu', 'Events'],
    },
  });
  const { eventId, timeSlotId } = useParams<{
    eventId: string;
    timeSlotId: string;
  }>();
  const router = useRouter();
  const searchParams = useSearchParams();
  const slotId: any = searchParams.get('slotId');
  const [loading, setLoading] = useState(false);
  const [updateLoading, setUpdateLoading] = useState(false);
  const [openDeleteModal, setOpenDeleteModal] = useState(false);
  const [editId, setEditId] = useState<any>(null);
  const [paginateData, setPaginateData] = useState<any>([]);

  const serverErrorToast = useServerToast();
  const successToast = useErrorToast('success');

  useEffect(() => {
    refreshData();
  }, []);

  const refreshData = async () => {
    const payload = {
      event_id: eventId ? parseInt(eventId) : UNDEFINED,
      slot_id: timeSlotId ? parseInt(timeSlotId) : UNDEFINED,
    };
    setLoading(true);
    const res = await attendeeList(getListQuery, payload);
    if (res?.success === 1) {
      setPaginateData(res?.data);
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
      refreshData();
    } else {
      serverErrorToast(res);
    }
    setUpdateLoading(false);
  };

  const checkInEvent = async (id: any, mark: any) => {
    setUpdateLoading(true);

    const payload = {
      id: id,
      status: mark,
    };

    const res = await markAttendance(addUpdateQuery, payload);
    if (res?.success === 1) {
      successToast(res?.message);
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

  return (
    <PageContainer
      moduleTitle={'Events'}
      pageTitle={'Attendee Listing'}
      plugin='Events'
      startIcon={
        <IconButtonStyled
          onClick={() => {
            router.push(
              `${ORG_ROUTE.EVENTS}/${eventId}/view-time-slots/${slotId}/slot-listing`
            );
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
      <CustomTable col={attendeeListColumns} pagination={false}>
        {loading ? (
          <TableRowsLoader
            columnNum={_size(attendeeListColumns)}
            rowsNum={LIMIT}
          />
        ) : _size(paginateData) === 0 ? (
          <EmptyTable colNum={_size(attendeeListColumns)} />
        ) : (
          _map(paginateData, (row, index) => (
            <TableRow key={row.id}>
              <TableCell>{row?.user?.full_name}</TableCell>
              <TableCell>
                <ChipStyled
                  label={
                    row?.ev_attend_status === 0 ? 'Not Attended' : 'Attended'
                  }
                  className={
                    row?.ev_attend_status === 0 ? 'not-approved' : 'approved'
                  }
                  textWrap={'nowrap'}
                />
              </TableCell>
              <TableCell>
                <ActionButton
                  icon={<ApproveOutlineSVG />}
                  title='Check-in to Event'
                  onClick={() => {
                    checkInEvent(row.id, 1);
                  }}
                />
                <ActionButton
                  icon={<DeclineOutlineSVG />}
                  title='Remove Attendee From Event'
                  onClick={() => {
                    checkInEvent(row.id, 0);
                  }}
                />
              </TableCell>
            </TableRow>
          ))
        )}
      </CustomTable>
    </PageContainer>
  );
};

export default WithRole(ViewTimeSlot, modulesAccess.event);
