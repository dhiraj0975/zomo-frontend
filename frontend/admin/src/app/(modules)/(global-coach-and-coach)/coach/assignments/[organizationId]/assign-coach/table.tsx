// Libraries
import { useState } from 'react';
import TableBody from '@mui/material/TableBody';
import TableCell from '@mui/material/TableCell';
import TableHead from '@mui/material/TableHead';
import TableRow from '@mui/material/TableRow';
import Box from '@mui/material/Box';
import Stack from '@mui/material/Stack';
import _map from 'lodash/map';
import _size from 'lodash/size';

// Common Components
import TableContainer from '@/components/Table';
import TableRowsSkeleton from '@/components/Skeleton/tableRowsSkeleton';
import ActionButton from '@/components/Table/actionButton';
import DeleteConfirmation from '@/components/Modal/deleteConfirmation';

// Utils
import { EMPTY_FIELD, DATA_NOT_FOUND, NULL } from '@common/constants/defaults';
import { assignCoachColumns } from '@/utils/tableColumns';
import { useServerToast, useErrorToast } from '@/utils/serverError';

// API
import { useApiQueries } from '@/api';

// Icons
import { CircleCheckIcon, ViewIcon, DeleteIcon } from '@/images/table';

const Table = ({
  organizationId,
  loading,
  assignChampionsList,
  setUserIdForDetails,
  setCoachAssignedListActions,
}: any) => {
  const { deleteQuery } = useApiQueries();
  const serverErrorToast = useServerToast();
  const successToast = useErrorToast('success');

  const [recordId, setRecordId] = useState<object | null | any>(NULL);
  const [deleteConfirmationModal, setDeleteConfirmationModal] = useState(false);

  const deleteRecord = async () => {
    setDeleteConfirmationModal(!deleteConfirmationModal);
    setCoachAssignedListActions({ id: recordId?.user_id });
    setRecordId(NULL);
    try {
      const response: any = await deleteQuery(
        '/coach/coaches/delete',
        recordId
      );
      if (response?.data?.success) {
        return successToast('Coach has been deleted successfully.');
      }
      serverErrorToast(response);
    } catch (error) {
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
        title='coach'
      />
      <TableContainer marginTop={15}>
        <TableHead>
          <TableRow>
            {_map(assignCoachColumns, (column: any, index: number) => (
              <TableCell
                key={index}
                align={column?.align}
                width={column?.width}
              >
                {column.title}
              </TableCell>
            ))}
          </TableRow>
        </TableHead>
        <TableBody>
          {loading ? (
            <TableRowsSkeleton
              columnNum={_size(assignCoachColumns)}
              rowsNum={_size(assignChampionsList) || 5}
            />
          ) : _size(assignChampionsList) === 0 ? (
            <TableRow>
              <TableCell colSpan={_size(assignCoachColumns)} align='center'>
                {DATA_NOT_FOUND}
              </TableCell>
            </TableRow>
          ) : (
            _map(assignChampionsList, (list: any, index: any) => (
              <TableRow key={index}>
                <TableCell>{list?.user?.full_name}</TableCell>
                <TableCell align='center'>
                  {list?.is_global ? (
                    <Stack
                      direction='row'
                      justifyContent='center'
                      alignItems='center'
                    >
                      <CircleCheckIcon />
                    </Stack>
                  ) : (
                    EMPTY_FIELD
                  )}
                </TableCell>
                <TableCell align='center'>
                  {list?.is_location ? (
                    <Stack
                      direction='row'
                      justifyContent='center'
                      alignItems='center'
                    >
                      <CircleCheckIcon />
                    </Stack>
                  ) : (
                    EMPTY_FIELD
                  )}
                </TableCell>
                <TableCell align='center'>
                  {list?.is_department ? (
                    <Stack
                      direction='row'
                      justifyContent='center'
                      alignItems='center'
                    >
                      <CircleCheckIcon />
                    </Stack>
                  ) : (
                    EMPTY_FIELD
                  )}
                </TableCell>
                <TableCell align='center'>
                  {list?.is_state ? (
                    <Stack
                      direction='row'
                      justifyContent='center'
                      alignItems='center'
                    >
                      <CircleCheckIcon />
                    </Stack>
                  ) : (
                    EMPTY_FIELD
                  )}
                </TableCell>
                <TableCell align='center'>
                  {list?.is_city ? (
                    <Stack
                      direction='row'
                      justifyContent='center'
                      alignItems='center'
                    >
                      <CircleCheckIcon />
                    </Stack>
                  ) : (
                    EMPTY_FIELD
                  )}
                </TableCell>
                <TableCell>
                  <Stack direction='row' alignItems='center' spacing={1.3}>
                    {!list?.is_global && (
                      <ActionButton
                        icon={<ViewIcon />}
                        title='View Details'
                        onClick={() => setUserIdForDetails(list?.user_id)}
                      />
                    )}
                    <ActionButton
                      icon={<DeleteIcon />}
                      title='Delete'
                      onClick={() => {
                        setRecordId({
                          org_id: organizationId,
                          user_id: list?.user_id,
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
