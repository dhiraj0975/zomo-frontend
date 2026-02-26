// Libraries
import { useState } from 'react';
import { useRouter } from 'next/navigation';
import TableBody from '@mui/material/TableBody';
import TableCell from '@mui/material/TableCell';
import TableHead from '@mui/material/TableHead';
import TableRow from '@mui/material/TableRow';
import TableSortLabel from '@mui/material/TableSortLabel';
import Box from '@mui/material/Box';
import Stack from '@mui/material/Stack';
import _map from 'lodash/map';
import _size from 'lodash/size';
import _includes from 'lodash/includes';

// Common Components
import Switch from '@/components/Switch';
import Chip from '@/components/Chip';
import SingleButton from '@/components/CheckBox/singleButton';
import TableContainer from '@/components/Table';
import TableRowsSkeleton from '@/components/Skeleton/tableRowsSkeleton';
import ActionButton from '@/components/Table/actionButton';
import ChangeStatusModal from '@/components/Modal/changeStatusModal';
import DeleteConfirmation from '@/components/Modal/deleteConfirmation';
import AttendeeListModal from './attendeeListModal';

// Utils
import {
  DATA_NOT_FOUND,
  START_SEARCHING_TO_SEE_RESULTS,
  NULL,
} from '@common/constants/defaults';
import { slotListingColumns } from '@/utils/tableColumns';
import { updatePageAndRefresh } from '@common/helpers/defaults';
import { setDateFormat } from '@common/helpers/date';
import { useServerToast, useErrorToast } from '@/utils/serverError';
import { useTableControls } from '@/utils/useTableControls';

// API
import { useApiQueries } from '@/api';

// Icons
import { DeleteIcon } from '@/images/table';

const Table = ({
  eventId,
  timeSlotId,
  loading,
  filtersFlag,
  currentPage,
  currentLimit,
  slotsList,
  sortingData,
  paginate,
  setLoading,
  selectedAll,
  selected,
  handleClearAllClick,
  handleSelectAllClick,
  handleSelectSingleClick,
  refresh,
  setSlotsListActions,
  setEventsListRefetch,
}: any) => {
  const { deleteQuery, addUpdateQuery } = useApiQueries();
  const router = useRouter();
  const serverErrorToast = useServerToast();
  const successToast = useErrorToast('success');

  const [recordId, setRecordId] = useState<object | null | any>(NULL);
  const [changeStatusModal, setChangeStatusModal] = useState(false);
  const [deleteConfirmationModal, setDeleteConfirmationModal] = useState(false);
  const [attendeeListModal, setAttendeeListModal] = useState(false);

  const { page, order, orderBy, handleSort, handlePageChange } =
    useTableControls({
      currentPage,
      currentLimit,
      sortingData,
      totalCount: paginate?.total,
      refresh,
      basePath: `/events/event-list/${eventId}/view-time-slot/${timeSlotId}/slot-listing`,
    });

  const deleteRecord = async () => {
    setLoading(true);
    setDeleteConfirmationModal(!deleteConfirmationModal);
    try {
      const response: any = await addUpdateQuery(
        '/events/slots-timings/update-status',
        {
          id: `${recordId?.id}`,
          status: 2,
        },
        'put'
      );
      if (response?.data?.success) {
        successToast('Slot has been deleted successfully.');
        handleClearAllClick();
        setRecordId(NULL);
        return updatePageAndRefresh(
          currentPage,
          slotsList,
          currentLimit,
          sortingData,
          handlePageChange,
          refresh
        );
      }
      setRecordId(NULL);
      handleClearAllClick();
      setLoading(false);
      serverErrorToast(response);
    } catch (error) {
      setLoading(false);
      setRecordId(NULL);
      return serverErrorToast(error);
    }
  };

  const changeStatus = async () => {
    setChangeStatusModal(!changeStatusModal);
    setSlotsListActions({
      actionName: 'update',
      id: recordId?.id,
      fieldName: 'status',
      newValues: recordId?.status,
    });
    try {
      const response: any = await addUpdateQuery(
        '/events/slots-timings/update-status',
        {
          id: `${recordId?.id}`,
          status: recordId?.status,
        },
        'put'
      );
      if (response?.data?.success) {
        successToast(
          `Slots is ${
            recordId?.status === 1 ? 'activated' : 'deactivated'
          } successfully.`
        );
        setRecordId(NULL);
        setEventsListRefetch();
        return handleClearAllClick();
      }
      setRecordId(NULL);
      handleClearAllClick();
      serverErrorToast(response);
    } catch (error) {
      setRecordId(NULL);
      return serverErrorToast(error);
    }
  };

  return (
    <Box>
      <AttendeeListModal
        openModal={attendeeListModal}
        toggle={() => setAttendeeListModal(!attendeeListModal)}
        recordId={recordId}
        setRecordId={setRecordId}
      />
      <ChangeStatusModal
        openModal={changeStatusModal}
        toggle={() => setChangeStatusModal(!changeStatusModal)}
        changeStatus={changeStatus}
        setRecordId={setRecordId}
        title='slot'
      />
      <DeleteConfirmation
        openModal={deleteConfirmationModal}
        toggle={() => setDeleteConfirmationModal(!deleteConfirmationModal)}
        deleteRecord={deleteRecord}
        setRecordId={setRecordId}
        title='slot'
      />
      <TableContainer
        page={page}
        paginate={paginate}
        handlePageChange={(value: number, limit: number) => {
          if (value === currentPage && limit === currentLimit) return;
          handlePageChange(value, limit);
          handleClearAllClick();
        }}
      >
        <TableHead>
          <TableRow>
            {_map(slotListingColumns, (column: any, index: number) => (
              <TableCell
                key={index}
                align={column?.align}
                width={column?.width}
              >
                {column.orderBy ? (
                  <TableSortLabel
                    active={orderBy === column.orderBy}
                    direction={orderBy === column.orderBy ? order : 'asc'}
                    onClick={() => handleSort(column.orderBy)}
                  >
                    {column.title}
                  </TableSortLabel>
                ) : column.title === 'checkbox' ? (
                  <SingleButton
                    checked={selectedAll}
                    onClick={() => handleSelectAllClick(selectedAll)}
                  />
                ) : (
                  column.title
                )}
              </TableCell>
            ))}
          </TableRow>
        </TableHead>
        <TableBody>
          {loading ? (
            <TableRowsSkeleton
              columnNum={_size(slotListingColumns)}
              rowsNum={_size(slotsList) || 5}
            />
          ) : _size(slotsList) === 0 ? (
            <TableRow>
              <TableCell colSpan={_size(slotListingColumns)} align='center'>
                {filtersFlag ? DATA_NOT_FOUND : START_SEARCHING_TO_SEE_RESULTS}
              </TableCell>
            </TableRow>
          ) : (
            _map(slotsList, (list: any, index: any) => (
              <TableRow key={index}>
                <TableCell>
                  <SingleButton
                    checked={_includes(selected, list?.id)}
                    onClick={() => handleSelectSingleClick(list?.id)}
                  />
                </TableCell>
                <TableCell>
                  {`${setDateFormat(list?.slotdate)} ${list?.slotstarttime} - ${
                    list?.slotendtime
                  }`}
                </TableCell>
                <TableCell align='center'>
                  <Chip
                    label={list?.total_booked}
                    onClick={() => {
                      if (list?.total_booked > 0) {
                        setRecordId({
                          eventId: eventId,
                          slotId: list?.id,
                        });
                        setAttendeeListModal(!attendeeListModal);
                      }
                    }}
                  />
                </TableCell>
                <TableCell>
                  <Stack
                    direction='row'
                    justifyContent='center'
                    alignItems='center'
                  >
                    <Switch
                      defaultChecked={list?.status === 1 ? true : false}
                      onChange={() => {
                        setRecordId({
                          id: list?.id,
                          status: list?.status === 1 ? 0 : 1,
                        });
                        setChangeStatusModal(!changeStatusModal);
                      }}
                    />
                  </Stack>
                </TableCell>
                <TableCell>
                  <Stack direction='row' alignItems='center' spacing={1.3}>
                    <ActionButton
                      icon={<DeleteIcon />}
                      title='Delete'
                      onClick={() => {
                        setRecordId({
                          id: list?.id,
                        });
                        setDeleteConfirmationModal(!deleteConfirmationModal);
                      }}
                    />
                  </Stack>
                </TableCell>
              </TableRow>
            ))
          )}
        </TableBody>
      </TableContainer>
    </Box>
  );
};

export default Table;
