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
import Switch from '@/components/Switch';
import TableContainer from '@/components/Table';
import TableRowsSkeleton from '@/components/Skeleton/tableRowsSkeleton';
import ActionButton from '@/components/Table/actionButton';
import DeleteConfirmation from '@/components/Modal/deleteConfirmation';
import ChangeStatusModal from '@/components/Modal/changeStatusModal';
import ResetPasswordModal from '@/components/Modal/resetPasswordModal';
import { CustomTableCell } from '@/styles/common';

// Utils
import ROLE from '@common/constants/roles';
import {
  EMPTY_FIELD,
  DATA_NOT_FOUND,
  START_SEARCHING_TO_SEE_RESULTS,
  NULL,
} from '@common/constants/defaults';
import { userColumns } from '@/utils/tableColumns';
import { updatePageAndRefresh } from '@common/helpers/defaults';
import { useServerToast, useErrorToast } from '@/utils/serverError';
import { useTableControls } from '@/utils/useTableControls';

// API
import { useApiQueries } from '@/api';

// Icons
import {
  EditIcon,
  DeleteIcon,
  ResetPasswordIcon,
  TabSettingIcon,
} from '@/images/table';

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
  setUsersListActions,
}: any) => {
  const { deleteQuery, addUpdateQuery } = useApiQueries();
  const serverErrorToast = useServerToast();
  const successToast = useErrorToast('success');

  const [recordId, setRecordId] = useState<object | null | any>(NULL);
  const [deleteConfirmationModal, setDeleteConfirmationModal] = useState(false);
  const [changeStatusModal, setChangeStatusModal] = useState(false);
  const [resetPasswordModal, setResetPasswordModal] = useState(false);

  const { page, order, orderBy, handleSort, handlePageChange } =
    useTableControls({
      currentPage,
      currentLimit,
      sortingData,
      totalCount: paginate?.total,
      refresh,
      basePath: '/users/users-list',
    });

  const deleteRecord = async () => {
    setLoading(true);
    setDeleteConfirmationModal(!deleteConfirmationModal);
    try {
      const response: any = await deleteQuery('/user/delete', recordId);
      if (response?.data?.success) {
        successToast('User has been deleted successfully.');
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

  const changeStatus = async () => {
    setChangeStatusModal(!changeStatusModal);
    setUsersListActions({
      actionName: 'update',
      id: recordId?.id,
      fieldName: 'status',
      newValues: recordId?.status,
    });
    try {
      const response: any = await addUpdateQuery(
        '/user/update',
        recordId,
        'put'
      );
      if (response?.data?.success) {
        successToast(
          `User is ${
            recordId?.status === 1 ? 'activated' : 'deactivated'
          } successfully.`
        );
        return setRecordId(NULL);
      }
      setRecordId(NULL);
      serverErrorToast(response);
    } catch (error) {
      setRecordId(NULL);
      return serverErrorToast(error);
    }
  };

  const resetPassword = async () => {
    setResetPasswordModal(!resetPasswordModal);
    try {
      const response: any = await addUpdateQuery(
        '/user/reset-password',
        recordId
      );
      if (response?.data?.success) {
        successToast('Password has been reset successfully.');
        return setRecordId(NULL);
      }
      setRecordId(NULL);
      serverErrorToast(response);
    } catch (error) {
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
        title='user'
      />
      <ChangeStatusModal
        openModal={changeStatusModal}
        toggle={() => setChangeStatusModal(!changeStatusModal)}
        changeStatus={changeStatus}
        setRecordId={setRecordId}
        title='user'
      />
      <ResetPasswordModal
        openModal={resetPasswordModal}
        toggle={() => setResetPasswordModal(!resetPasswordModal)}
        resetPassword={resetPassword}
        setRecordId={setRecordId}
        messages='Are you sure you want to reset user password?'
      />
      <TableContainer
        page={page}
        paginate={paginate}
        handlePageChange={handlePageChange}
      >
        <TableHead>
          <TableRow>
            {_map(userColumns, (column: any, index: number) => (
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
            ))}
          </TableRow>
        </TableHead>
        <TableBody>
          {loading ? (
            <TableRowsSkeleton
              columnNum={_size(userColumns)}
              rowsNum={_size(usersList) || 5}
            />
          ) : _size(usersList) === 0 ? (
            <TableRow>
              <TableCell colSpan={_size(userColumns)} align='center'>
                {filtersFlag ? DATA_NOT_FOUND : START_SEARCHING_TO_SEE_RESULTS}
              </TableCell>
            </TableRow>
          ) : (
            _map(usersList, (list: any, index: any) => (
              <TableRow key={index}>
                <TableCell>{list?.id}</TableCell>
                <TableCell>{list?.code}</TableCell>
                <TableCell>{list?.role?.title}</TableCell>
                <TableCell>{list?.username}</TableCell>
                <TableCell>{list?.full_name}</TableCell>
                <TableCell>{list?.company?.name || EMPTY_FIELD}</TableCell>
                <TableCell>{list?.department?.name || EMPTY_FIELD}</TableCell>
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
                      path={`/users/users-list/add/${list?.id}`}
                      icon={<EditIcon />}
                      title='Edit'
                    />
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
                    <ActionButton
                      icon={<ResetPasswordIcon />}
                      title='Reset Password'
                      onClick={() => {
                        setRecordId({
                          user_id: list?.id,
                        });
                        setResetPasswordModal(!resetPasswordModal);
                      }}
                    />
                    {ROLE.CHAMPION === list?.role_id && (
                      <ActionButton
                        path={`/users/users-list/${list?.id}/tab-settings`}
                        icon={<TabSettingIcon />}
                        title='Tab Settings'
                      />
                    )}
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
