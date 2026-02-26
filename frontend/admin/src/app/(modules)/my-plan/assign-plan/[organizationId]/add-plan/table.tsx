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
import _includes from 'lodash/includes';

// Common Components
import TableContainer from '@/components/Table';
import TableRowsSkeleton from '@/components/Skeleton/tableRowsSkeleton';
import ActionButton from '@/components/Table/actionButton';
import DeleteConfirmation from '@/components/Modal/deleteConfirmation';

// Utils
import { DATA_NOT_FOUND, EMPTY_FIELD, NULL } from '@common/constants/defaults';
import { assignmentColumns } from '@/utils/tableColumns';
import { updatePageAndRefresh } from '@common/helpers/defaults';
import { useServerToast, useErrorToast } from '@/utils/serverError';
import { useTableControls } from '@/utils/useTableControls';

// Icons
import { EditIcon, DeleteIcon } from '@/images/table';

// API
import { useApiQueries } from '@/api';

const Table = ({
  userRole,
  isSuperAdmin,
  organizationId,
  loading,
  currentPage,
  currentLimit,
  assignPlanList,
  sortingData,
  paginate,
  refresh,
  setLoading,
  setEditDetails,
  setAddAssignPlanListActions,
}: any) => {
  const { deleteQuery } = useApiQueries();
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
      basePath: `/my-plan/assign-plan/${organizationId}/add-plan`,
    });

  const deleteRecord = async () => {
    setLoading(true);
    setDeleteConfirmationModal(!deleteConfirmationModal);
    try {
      const response: any = await deleteQuery(
        '/my-plan/assign-plan/delete',
        recordId
      );
      if (response?.data?.success) {
        successToast('Plan has been deleted successfully.');
        setEditDetails(NULL);
        setRecordId(NULL);
        return updatePageAndRefresh(
          currentPage,
          assignPlanList,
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
        title='plan'
      />
      <TableContainer
        page={page}
        paginate={paginate}
        handlePageChange={handlePageChange}
      >
        <TableHead>
          <TableRow>
            {_map(assignmentColumns, (column: any, index: number) => {
              const authorized = _includes(column?.authorized, userRole);
              return (
                authorized && (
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
                )
              );
            })}
          </TableRow>
        </TableHead>
        <TableBody>
          {loading ? (
            <TableRowsSkeleton
              columnNum={isSuperAdmin ? 4 : 3}
              rowsNum={_size(assignPlanList) || 5}
            />
          ) : _size(assignPlanList) === 0 ? (
            <TableRow>
              <TableCell colSpan={isSuperAdmin ? 4 : 3} align='center'>
                {DATA_NOT_FOUND}
              </TableCell>
            </TableRow>
          ) : (
            _map(assignPlanList, (list: any, index: any) => (
              <TableRow key={index}>
                <TableCell>{list?.mp?.name}</TableCell>
                {isSuperAdmin && (
                  <TableCell>{list?.user?.full_name || EMPTY_FIELD}</TableCell>
                )}
                <TableCell>{list?.name || EMPTY_FIELD}</TableCell>
                <TableCell>
                  <Stack direction='row' alignItems='center' spacing={1.3}>
                    <ActionButton
                      icon={<EditIcon />}
                      title='Edit'
                      onClick={() => {
                        window.scrollTo({
                          top: 0,
                          behavior: 'smooth',
                        });
                        setEditDetails(list);
                      }}
                    />
                    <ActionButton
                      icon={<DeleteIcon />}
                      title='Delete'
                      onClick={() => {
                        setRecordId({
                          id: list?.id,
                          org_id: list?.org_id,
                          plan_id: list?.plan_id,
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
