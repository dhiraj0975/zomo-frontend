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
import Switch from '@/components/Switch';
import TableContainer from '@/components/Table';
import TableRowsSkeleton from '@/components/Skeleton/tableRowsSkeleton';
import ActionButton from '@/components/Table/actionButton';
import ChangeStatusModal from '@/components/Modal/changeStatusModal';
import DeleteConfirmation from '../deleteConfirmationModal';

// Utils
import {
  DATA_NOT_FOUND,
  START_SEARCHING_TO_SEE_RESULTS,
  NULL,
} from '@common/constants/defaults';
import { activityListColumns } from '@/utils/tableColumns';
import { updatePageAndRefresh } from '@common/helpers/defaults';
import { useServerToast, useErrorToast } from '@/utils/serverError';
import { useTableControls } from '@/utils/useTableControls';

// Icons
import { CopyIcon, EditIcon, DeleteIcon } from '@/images/table';

// API
import { useApiQueries } from '@/api';
import { endpoints } from '@/api/endpoints';

const Table = ({
  loading,
  filtersFlag,
  currentPage,
  currentLimit,
  activitiesList,
  sortingData,
  paginate,
  refresh,
  setLoading,
  setActivitiesListRefetch,
  setActivitiesListActions,
}: any) => {
  const { addUpdateQuery, deleteQuery } = useApiQueries();
  const router = useRouter();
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
      basePath: '/activities/activity-list',
    });

  const deleteRecord = async () => {
    setLoading(true);
    setDeleteConfirmationModal(!deleteConfirmationModal);
    try {
      const response: any = await deleteQuery(
        endpoints?.activities?.activity?.delete,
        recordId
      );
      if (response?.data?.success) {
        successToast('Activity has been deleted successfully.');
        setRecordId(NULL);
        return updatePageAndRefresh(
          currentPage,
          activitiesList,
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
    setActivitiesListActions({
      actionName: 'update',
      id: recordId?.id,
      fieldName: 'status',
      newValues: recordId?.status,
    });
    try {
      const response: any = await addUpdateQuery(
        endpoints?.activities?.activity?.update,
        recordId,
        'put'
      );
      if (response?.data?.success) {
        successToast(
          `Activity is ${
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

  const copyRecord = async (id: number) => {
    setLoading(true);
    try {
      const response: any = await addUpdateQuery(
        endpoints?.activities?.activity?.copy,
        { id },
        'put'
      );
      if (response?.data?.success) {
        successToast('Activity has been copied successfully.');
        setActivitiesListRefetch();
        return router.push(
          `/activities/activity-list/add/${response?.data?.data?.id}`
        );
      }
      setLoading(false);
      serverErrorToast(response);
    } catch (error) {
      setLoading(false);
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
        title='activity'
      />
      {deleteConfirmationModal && (
        <DeleteConfirmation
          openModal={deleteConfirmationModal}
          toggle={() => setDeleteConfirmationModal(!deleteConfirmationModal)}
          deleteRecord={deleteRecord}
          recordId={recordId}
          setRecordId={setRecordId}
        />
      )}
      <TableContainer
        page={page}
        paginate={paginate}
        handlePageChange={handlePageChange}
      >
        <TableHead>
          <TableRow>
            {_map(activityListColumns, (column: any, index: number) => (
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
              columnNum={_size(activityListColumns)}
              rowsNum={_size(activitiesList) || 5}
            />
          ) : _size(activitiesList) === 0 ? (
            <TableRow>
              <TableCell colSpan={_size(activityListColumns)} align='center'>
                {filtersFlag ? DATA_NOT_FOUND : START_SEARCHING_TO_SEE_RESULTS}
              </TableCell>
            </TableRow>
          ) : (
            _map(activitiesList, (list: any, index: any) => (
              <TableRow key={index}>
                <TableCell>{list?.accebility}</TableCell>
                <TableCell>{list?.category?.category_name}</TableCell>
                <TableCell>{list?.activity_name}</TableCell>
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
                      path={`/activities/activity-list/add/${list?.id}`}
                      icon={<EditIcon />}
                      title='Edit'
                    />
                    <ActionButton
                      icon={<DeleteIcon />}
                      title='Delete'
                      onClick={() => {
                        setRecordId({
                          id: list?.id,
                          title: 'Activity Assigned Campaigns',
                          name: 'activity',
                          apiUrl:
                            endpoints?.activities?.activity
                              ?.checkAssignActivity,
                        });
                        setDeleteConfirmationModal(!deleteConfirmationModal);
                      }}
                    />
                    <ActionButton
                      icon={<CopyIcon />}
                      title='Copy'
                      onClick={() => copyRecord(list?.id)}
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
