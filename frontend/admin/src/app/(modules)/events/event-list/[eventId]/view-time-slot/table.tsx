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

// Common Components
import Button from '@/components/Button';
import TableContainer from '@/components/Table';
import TableRowsSkeleton from '@/components/Skeleton/tableRowsSkeleton';
import ActionButton from '@/components/Table/actionButton';
import DeleteConfirmation from '@/components/Modal/deleteConfirmation';

// Utils
import {
  BUTTON_TYPE,
  BUTTON_VARIANT_TYPE,
  DATA_NOT_FOUND,
  START_SEARCHING_TO_SEE_RESULTS,
  NULL,
} from '@common/constants/defaults';
import { timeSlotColumns } from '@/utils/tableColumns';
import { updatePageAndRefresh } from '@common/helpers/defaults';
import { setDateFormat, setStartEndTimeFormat } from '@common/helpers/date';
import { useServerToast, useErrorToast } from '@/utils/serverError';
import { useTableControls } from '@/utils/useTableControls';

// API
import { useApiQueries } from '@/api';

// Icons
import { EditIcon, DeleteIcon, CopyIcon } from '@/images/table';

const Table = ({
  eventId,
  loading,
  filtersFlag,
  currentPage,
  currentLimit,
  timeSlotsList,
  sortingData,
  paginate,
  setLoading,
  refresh,
  setEventsListRefetch,
  setTimeSlotsListActions,
}: any) => {
  const { deleteQuery } = useApiQueries();
  const router = useRouter();
  const serverErrorToast = useServerToast();
  const successToast = useErrorToast('success');

  const [recordId, setRecordId] = useState<object | null | any>(NULL);
  const [deleteConfirmationModal, setDeleteConfirmationModal] = useState(false);

  const { page, order, orderBy, handleSort, handlePageChange } =
    useTableControls({
      currentPage,
      currentLimit,
      sortingData,
      totalCount: paginate?.total,
      refresh,
      basePath: `/events/event-list/${eventId}/view-time-slot`,
    });

  const deleteRecord = async () => {
    setLoading(true);
    setDeleteConfirmationModal(!deleteConfirmationModal);
    try {
      const response: any = await deleteQuery('/events/slots/delete', recordId);
      if (response?.data?.success) {
        successToast('Time slot has been deleted successfully.');
        setRecordId(NULL);
        if (_size(timeSlotsList) === 1) setEventsListRefetch();
        return updatePageAndRefresh(
          currentPage,
          timeSlotsList,
          currentLimit,
          sortingData,
          handlePageChange,
          refresh
        );
      }
      setLoading(false);
      setRecordId(NULL);
      serverErrorToast(response);
    } catch (error) {
      setLoading(false);
      setRecordId(NULL);
      return serverErrorToast(error);
    }
  };

  return (
    <Box>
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
        handlePageChange={handlePageChange}
      >
        <TableHead>
          <TableRow>
            {_map(timeSlotColumns, (column: any, index: number) => (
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
              columnNum={_size(timeSlotColumns)}
              rowsNum={_size(timeSlotsList) || 5}
            />
          ) : _size(timeSlotsList) === 0 ? (
            <TableRow>
              <TableCell colSpan={_size(timeSlotColumns)} align='center'>
                {filtersFlag ? DATA_NOT_FOUND : START_SEARCHING_TO_SEE_RESULTS}
              </TableCell>
            </TableRow>
          ) : (
            _map(timeSlotsList, (list: any, index: any) => (
              <TableRow key={index}>
                <TableCell>{setDateFormat(list?.start_date)}</TableCell>
                <TableCell>
                  {setStartEndTimeFormat(list?.start_time, list?.end_time)}
                </TableCell>
                <TableCell>
                  <Stack
                    direction='row'
                    justifyContent='center'
                    alignItems='center'
                  >
                    <Button
                      type={BUTTON_TYPE.SUBMIT}
                      variant={BUTTON_VARIANT_TYPE.CONTAINED}
                      text='Slot Listing'
                      backgroundColor='var(--color-button-background-alt)'
                      borderColor='var(--color-button-background-alt)'
                      onClick={() =>
                        router.push(
                          `/events/event-list/${eventId}/view-time-slot/${list?.id}/slot-listing`
                        )
                      }
                      width={116}
                    />
                  </Stack>
                </TableCell>
                <TableCell>
                  <Stack direction='row' alignItems='center' spacing={1.3}>
                    <ActionButton
                      path={`/events/event-list/${eventId}/view-time-slot/add/${list?.id}`}
                      icon={<EditIcon />}
                      title='Edit'
                    />
                    <ActionButton
                      icon={<DeleteIcon />}
                      title='Delete'
                      onClick={() => {
                        setRecordId({
                          id: list?.id,
                          ev_events_id: list?.ev_events_id,
                        });
                        setDeleteConfirmationModal(!deleteConfirmationModal);
                      }}
                    />
                    <ActionButton
                      path={`/events/event-list/${eventId}/view-time-slot/add/${list?.id}?isCopy=1`}
                      icon={<CopyIcon />}
                      title='Copy'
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
