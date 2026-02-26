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
import ChangeStatusModal from '@/components/Modal/changeStatusModal';
import DeleteConfirmation from '@/components/Modal/deleteConfirmation';

// Utils
import {
  DATA_NOT_FOUND,
  START_SEARCHING_TO_SEE_RESULTS,
  POSSIBLE_TYPE,
  EMPTY_FIELD,
  NULL,
} from '@common/constants/defaults';
import { locationColumns } from '@/utils/tableColumns';
import { updatePageAndRefresh } from '@common/helpers/defaults';
import { useServerToast, useErrorToast } from '@/utils/serverError';
import { useTableControls } from '@/utils/useTableControls';

// API
import { useApiQueries } from '@/api';

// Icons
import { EditIcon, DeleteIcon } from '@/images/table';

const Table = ({
  organizationId,
  loading,
  filtersFlag,
  currentPage,
  currentLimit,
  locationsList,
  sortingData,
  paginate,
  refresh,
  setLoading,
  editRecord,
  setLocationsListActions,
}: any) => {
  const { deleteQuery, addUpdateQuery } = useApiQueries();
  const serverErrorToast = useServerToast();
  const successToast = useErrorToast('success');

  const [recordId, setRecordId] = useState<object | null | any>(NULL);
  const [changeStatusModal, setChangeStatusModal] = useState(false);
  const [deleteConfirmationModal, setDeleteConfirmationModal] = useState(false);

  const { page, order, orderBy, handleSort, handlePageChange } =
    useTableControls({
      currentPage,
      currentLimit,
      sortingData,
      totalCount: paginate?.total,
      refresh,
      basePath: `/organizations/${organizationId}/locations`,
    });

  const deleteRecord = async () => {
    setLoading(true);
    setDeleteConfirmationModal(!deleteConfirmationModal);
    try {
      const response: any = await deleteQuery('/location/delete', recordId);
      if (response?.data?.success) {
        successToast('Location has been deleted successfully.');
        setRecordId(NULL);
        return updatePageAndRefresh(
          currentPage,
          locationsList,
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
    setLocationsListActions({
      actionName: 'update',
      id: recordId?.id,
      fieldName: 'status',
      newValues: recordId?.status,
    });
    try {
      const response: any = await addUpdateQuery(
        '/location/update',
        recordId,
        'put'
      );
      if (response?.data?.success) {
        successToast(
          `Location is ${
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

  return (
    <Box>
      <ChangeStatusModal
        openModal={changeStatusModal}
        toggle={() => setChangeStatusModal(!changeStatusModal)}
        changeStatus={changeStatus}
        setRecordId={setRecordId}
        title='location'
      />
      <DeleteConfirmation
        openModal={deleteConfirmationModal}
        toggle={() => setDeleteConfirmationModal(!deleteConfirmationModal)}
        deleteRecord={deleteRecord}
        setRecordId={setRecordId}
        title='location'
      />
      <TableContainer
        page={page}
        paginate={paginate}
        handlePageChange={handlePageChange}
      >
        <TableHead>
          <TableRow>
            {_map(locationColumns, (column: any, index: number) => (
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
              columnNum={_size(locationColumns)}
              rowsNum={_size(locationsList) || 5}
            />
          ) : _size(locationsList) === 0 ? (
            <TableRow>
              <TableCell colSpan={_size(locationColumns)} align='center'>
                {filtersFlag ? DATA_NOT_FOUND : START_SEARCHING_TO_SEE_RESULTS}
              </TableCell>
            </TableRow>
          ) : (
            _map(locationsList, (list: any, index: any) => (
              <TableRow key={index}>
                <TableCell>{list?.id}</TableCell>
                <TableCell>{list?.code}</TableCell>
                <TableCell>{list?.location_name}</TableCell>
                <TableCell>
                  {list?.is_default ? POSSIBLE_TYPE.YES : POSSIBLE_TYPE.NO}
                </TableCell>
                <TableCell align='center'>
                  {list?.is_default ? (
                    EMPTY_FIELD
                  ) : (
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
                            company_id: list?.company_id,
                            status: list?.status === 1 ? 0 : 1,
                          });
                          setChangeStatusModal(!changeStatusModal);
                        }}
                      />
                    </Stack>
                  )}
                </TableCell>
                <TableCell>
                  <Stack direction='row' alignItems='center' spacing={1.3}>
                    <ActionButton
                      icon={<EditIcon />}
                      title='Edit'
                      onClick={() => editRecord(list)}
                    />
                    {!list?.is_default && (
                      <ActionButton
                        icon={<DeleteIcon />}
                        title='Delete'
                        onClick={() => {
                          setRecordId({
                            id: list?.id,
                            company_id: list?.company_id,
                          });
                          setDeleteConfirmationModal(!deleteConfirmationModal);
                        }}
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
