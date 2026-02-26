// Libraries
import { useState } from 'react';
import TableBody from '@mui/material/TableBody';
import TableCell from '@mui/material/TableCell';
import TableHead from '@mui/material/TableHead';
import TableRow from '@mui/material/TableRow';
import TableSortLabel from '@mui/material/TableSortLabel';
import Typography from '@mui/material/Typography';
import Box from '@mui/material/Box';
import Stack from '@mui/material/Stack';
import _map from 'lodash/map';
import _size from 'lodash/size';

// Common Components
import { CustomTableCell } from '@/styles/common';
import TableContainer from '@/components/Table';
import TableRowsSkeleton from '@/components/Skeleton/tableRowsSkeleton';
import ActionButton from '@/components/Table/actionButton';
import DeleteConfirmation from '@/components/Modal/deleteConfirmation';
import EditModal from './editModal';

// Utils
import {
  DATA_NOT_FOUND,
  START_SEARCHING_TO_SEE_RESULTS,
  NULL,
} from '@common/constants/defaults';
import { physicianCreditRemoveColumns } from '@/utils/tableColumns';
import {
  updatePageAndRefresh,
  getUserFullName,
} from '@common/helpers/defaults';
import { setDateFormat } from '@common/helpers/date';
import { useServerToast, useErrorToast } from '@/utils/serverError';
import { useTableControls } from '@/utils/useTableControls';

// API
import { useApiQueries } from '@/api';

// Icons
import { EditIcon, DeleteIcon } from '@/images/table';

const Table = ({
  loading,
  filtersFlag,
  currentPage,
  currentLimit,
  usersList,
  sortingData,
  paginate,
  refresh,
  setLoading,
}: any) => {
  const { deleteQuery } = useApiQueries();
  const serverErrorToast = useServerToast();
  const successToast = useErrorToast('success');

  const [recordId, setRecordId] = useState<object | null>(NULL);
  const [deleteConfirmationModal, setDeleteConfirmationModal] = useState(false);
  const [editModal, setEditModal] = useState(false);

  const { page, order, orderBy, handleSort, handlePageChange } =
    useTableControls({
      currentPage,
      currentLimit,
      sortingData,
      totalCount: paginate?.total,
      refresh,
      basePath: '/hra/physician-credit-remove',
    });

  const deleteRecord = async () => {
    setLoading(true);
    setDeleteConfirmationModal(!deleteConfirmationModal);
    try {
      const response: any = await deleteQuery(
        '/health-checkup/biometrics/physician-credit-update',
        recordId
      );
      if (response?.data?.success) {
        successToast('Physician credit has been deleted successfully.');
        setRecordId(NULL);
        return updatePageAndRefresh(
          currentPage,
          usersList,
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
      {editModal && (
        <EditModal
          openModal={editModal}
          toggle={() => setEditModal(!editModal)}
          recordId={recordId}
          setRecordId={setRecordId}
          refresh={() => refresh(currentPage, sortingData, currentLimit)}
        />
      )}
      <DeleteConfirmation
        openModal={deleteConfirmationModal}
        toggle={() => setDeleteConfirmationModal(!deleteConfirmationModal)}
        deleteRecord={deleteRecord}
        setRecordId={setRecordId}
        title='user'
      />
      <TableContainer
        page={page}
        paginate={paginate}
        handlePageChange={handlePageChange}
      >
        <TableHead>
          <TableRow>
            {_map(
              physicianCreditRemoveColumns,
              (column: any, index: number) => (
                <CustomTableCell
                  key={index}
                  align={column?.align}
                  columnMinWidth={column?.minWidth}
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
                </CustomTableCell>
              )
            )}
          </TableRow>
        </TableHead>
        <TableBody>
          {loading ? (
            <TableRowsSkeleton
              columnNum={_size(physicianCreditRemoveColumns)}
              rowsNum={_size(usersList) || 5}
            />
          ) : _size(usersList) === 0 ? (
            <TableRow>
              <TableCell
                colSpan={_size(physicianCreditRemoveColumns)}
                align='center'
              >
                {filtersFlag ? DATA_NOT_FOUND : START_SEARCHING_TO_SEE_RESULTS}
              </TableCell>
            </TableRow>
          ) : (
            _map(usersList, (list: any, index: any) => (
              <TableRow key={index}>
                <TableCell>{list?.user?.code}</TableCell>
                <TableCell>
                  {getUserFullName(list?.user?.full_name, list?.user?.email)}
                </TableCell>
                <TableCell>{list?.bmi || 'No data Entered'}</TableCell>
                <TableCell>
                  <Typography
                    fontSize={{ lg: 14, xl: 16 }}
                    color='var(--color-title)'
                  >
                    <Typography
                      variant='caption'
                      fontSize={{ lg: 14, xl: 16 }}
                      marginRight={0.375}
                    >
                      Systolic :
                    </Typography>
                    {list?.systolic || 'No data Entered'}
                  </Typography>
                  <Typography
                    fontSize={{ lg: 14, xl: 16 }}
                    color='var(--color-title)'
                  >
                    <Typography
                      variant='caption'
                      fontSize={{ lg: 14, xl: 16 }}
                      marginRight={0.375}
                    >
                      Diastolic :
                    </Typography>
                    {list?.diastolic || 'No data Entered'}
                  </Typography>
                </TableCell>
                <TableCell>
                  {list?.blood_glucose || 'No data Entered'}
                </TableCell>
                <TableCell>{list?.alc || 'No data Entered'}</TableCell>
                <TableCell>
                  {list?.total_cholesterol || 'No data Entered'}
                </TableCell>
                <TableCell>{list?.hdl || 'No data Entered'}</TableCell>
                <TableCell>{list?.ldl || 'No data Entered'}</TableCell>
                <TableCell>
                  {list?.triglycerides || 'No data Entered'}
                </TableCell>
                <TableCell>{list?.waist || 'No data Entered'}</TableCell>
                <TableCell>
                  {list?.total_cholesterol || 'No data Entered'}
                </TableCell>
                <TableCell>{setDateFormat(list?.created_date)}</TableCell>
                <TableCell>
                  <Stack direction='row' alignItems='center' spacing={1.3}>
                    <ActionButton
                      icon={<EditIcon />}
                      title='Edit'
                      onClick={() => {
                        setRecordId({
                          id: list?.id,
                          code: list?.user?.code,
                          name: `${list?.user?.first_name} ${list?.user?.last_name}`,
                          date: setDateFormat(list?.created_date),
                          frm: list?.frm,
                        });
                        setEditModal(!editModal);
                      }}
                    />
                    <ActionButton
                      icon={<DeleteIcon />}
                      title='Delete'
                      onClick={() => {
                        setRecordId({
                          id: list?.id,
                          frm: list?.frm,
                          delete: 1,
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
