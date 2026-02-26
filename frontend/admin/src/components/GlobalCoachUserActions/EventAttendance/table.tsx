// Libraries

import { useState } from 'react';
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
import TableContainer from '@/components/Table';
import ActionButton from '@/components/Table/actionButton';
import TableRowsSkeleton from '@/components/Skeleton/tableRowsSkeleton';
import ChangeStatusModal from '@/components/Modal/changeStatusModal';

// Utils
import {
  DATA_NOT_FOUND,
  START_SEARCHING_TO_SEE_RESULTS,
  NULL,
} from '@common/constants/defaults';
import { eventAttendanceColumns } from '@/utils/tableColumns';
import { useTableControls } from '@/utils/useTableControls';
import { useServerToast, useErrorToast } from '@/utils/serverError';

// API
import { useApiQueries } from '@/api';

// Icons
import { CheckBoxIcon, CancelBoxIcon } from '@/images/table';

const Table = ({
  redirectionPath,
  loading,
  setLoading,
  filtersFlag,
  currentPage,
  currentLimit,
  eventsList,
  sortingData,
  paginate,
  refresh,
}: any) => {
  const { addUpdateQuery } = useApiQueries();
  const serverErrorToast = useServerToast();
  const successToast = useErrorToast('success');

  const [recordId, setRecordId] = useState<object | null | any>(NULL);
  const [changeStatusModal, setChangeStatusModal] = useState(false);

  const { page, order, orderBy, handleSort, handlePageChange } =
    useTableControls({
      currentPage,
      currentLimit,
      sortingData,
      totalCount: paginate?.total,
      refresh,
      basePath: redirectionPath,
    });

  const changeStatus = async () => {
    setLoading(true);
    setChangeStatusModal(!changeStatusModal);
    try {
      const response: any = await addUpdateQuery(
        '/events/event/mark-attendance',
        recordId
      );
      if (response?.data?.success) {
        successToast(
          `Attendance has been ${
            recordId?.status === 1 ? 'add' : 'remove'
          } successfully.`
        );
        setRecordId(NULL);
        return refresh();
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
      <ChangeStatusModal
        openModal={changeStatusModal}
        toggle={() => setChangeStatusModal(!changeStatusModal)}
        changeStatus={changeStatus}
        setRecordId={setRecordId}
        customTitle={`Are you sure that you want to  ${
          recordId?.status === 1 ? 'add' : 'remove'
        } this attendance?`}
      />
      <TableContainer
        page={page}
        paginate={paginate}
        handlePageChange={handlePageChange}
      >
        <TableHead>
          <TableRow>
            {_map(eventAttendanceColumns, (column: any, index: number) => (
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
              columnNum={_size(eventAttendanceColumns)}
              rowsNum={_size(eventsList) || 5}
            />
          ) : _size(eventsList) === 0 ? (
            <TableRow>
              <TableCell colSpan={_size(eventAttendanceColumns)} align='center'>
                {filtersFlag ? DATA_NOT_FOUND : START_SEARCHING_TO_SEE_RESULTS}
              </TableCell>
            </TableRow>
          ) : (
            _map(eventsList, (list: any, index: any) => (
              <TableRow key={index}>
                <TableCell>{list?.event_name}</TableCell>
                <TableCell align='center'>
                  <Stack
                    direction='row'
                    justifyContent='center'
                    alignItems='center'
                    spacing={1.3}
                  >
                    {list?.userBookingList?.ev_attend_status === 1 ? (
                      <ActionButton
                        icon={<CheckBoxIcon />}
                        title='Remove Attendance'
                        onClick={() => {
                          setRecordId({
                            id: list?.userBookingList?.id,
                            status: 0,
                          });
                          setChangeStatusModal(!changeStatusModal);
                        }}
                      />
                    ) : list?.userBookingList?.ev_attend_status === 0 ? (
                      <ActionButton
                        icon={<CancelBoxIcon />}
                        title='Add Attendance'
                        onClick={() => {
                          setRecordId({
                            id: list?.userBookingList?.id,
                            status: 1,
                          });
                          setChangeStatusModal(!changeStatusModal);
                        }}
                      />
                    ) : (
                      'Not Registered'
                    )}
                  </Stack>
                </TableCell>
                <TableCell align='center'>
                  {list?.status === 1 ? 'Active' : 'Deactivate'}
                </TableCell>
                <TableCell align='center'>{list?.event_action}</TableCell>
              </TableRow>
            ))
          )}
        </TableBody>
      </TableContainer>
    </Box>
  );
};

export default Table;
