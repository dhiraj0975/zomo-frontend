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
import CopyScheduleChallengeModal from './copyScheduleChallengeModal';
import { CustomTableCell } from '@/styles/common';

// Utils
import {
  DATA_NOT_FOUND,
  START_SEARCHING_TO_SEE_RESULTS,
  NULL,
} from '@common/constants/defaults';
import { activeChallengesListColumns } from '@/utils/tableColumns';
import { updatePageAndRefresh } from '@common/helpers/defaults';
import { setDateFormat } from '@common/helpers/date';
import { useServerToast, useErrorToast } from '@/utils/serverError';
import { useTableControls } from '@/utils/useTableControls';

// Icons
import { CopyIcon, DeleteIcon } from '@/images/table';

// API
import { useApiQueries } from '@/api';

const Table = ({
  loading,
  filtersFlag,
  currentPage,
  currentLimit,
  challengesList,
  sortingData,
  paginate,
  refresh,
  setLoading,
  setSchedulesListActions,
}: any) => {
  const { addUpdateQuery, deleteQuery } = useApiQueries();

  const serverErrorToast = useServerToast();
  const successToast = useErrorToast('success');

  const [recordId, setRecordId] = useState<object | null | any>(NULL);
  const [changeStatusModal, setChangeStatusModal] = useState(false);
  const [deleteConfirmationModal, setDeleteConfirmationModal] = useState(false);
  const [copyScheduleChallengeModal, setCopyScheduleChallengeModal] =
    useState(false);

  const { page, order, orderBy, handleSort, handlePageChange } =
    useTableControls({
      currentPage,
      currentLimit,
      sortingData,
      totalCount: paginate?.total,
      refresh,
      basePath: '/challenges/schedule-challenges',
    });

  const deleteRecord = async () => {
    setLoading(true);
    setDeleteConfirmationModal(!deleteConfirmationModal);
    try {
      const response: any = await deleteQuery(
        '/challenge/schedule-challenge/delete',
        recordId
      );
      if (response?.data?.success) {
        successToast('Challenge has been deleted successfully.');
        setRecordId(NULL);
        return updatePageAndRefresh(
          currentPage,
          challengesList,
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
    setSchedulesListActions({
      actionName: 'update',
      id: recordId?.id,
      fieldName: 'status',
      newValues: recordId?.status,
    });
    try {
      const response: any = await addUpdateQuery(
        '/challenge/schedule-challenge/update',
        recordId,
        'put'
      );
      if (response?.data?.success) {
        successToast(
          `Challenge is ${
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
      <CopyScheduleChallengeModal
        openModal={copyScheduleChallengeModal}
        toggle={() =>
          setCopyScheduleChallengeModal(!copyScheduleChallengeModal)
        }
        recordId={recordId}
        setRecordId={setRecordId}
        refresh={() => refresh(currentPage, sortingData, currentLimit)}
      />
      <ChangeStatusModal
        openModal={changeStatusModal}
        toggle={() => setChangeStatusModal(!changeStatusModal)}
        changeStatus={changeStatus}
        setRecordId={setRecordId}
        title='challenge'
      />
      <DeleteConfirmation
        openModal={deleteConfirmationModal}
        toggle={() => setDeleteConfirmationModal(!deleteConfirmationModal)}
        deleteRecord={deleteRecord}
        setRecordId={setRecordId}
        title='challenge'
      />
      <TableContainer
        page={page}
        paginate={paginate}
        handlePageChange={handlePageChange}
      >
        <TableHead>
          <TableRow>
            {_map(activeChallengesListColumns, (column: any, index: number) => (
              <CustomTableCell
                key={index}
                align={column?.align}
                width={column?.width}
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
              columnNum={_size(activeChallengesListColumns)}
              rowsNum={_size(challengesList) || 5}
            />
          ) : _size(challengesList) === 0 ? (
            <TableRow>
              <TableCell
                colSpan={_size(activeChallengesListColumns)}
                align='center'
              >
                {filtersFlag ? DATA_NOT_FOUND : START_SEARCHING_TO_SEE_RESULTS}
              </TableCell>
            </TableRow>
          ) : (
            _map(challengesList, (list: any, index: any) => (
              <TableRow key={index}>
                <TableCell>{list?.company?.company_name}</TableCell>
                <TableCell>{list?.challenge?.challenge_name}</TableCell>
                <TableCell>{list?.custom_cname}</TableCell>
                <TableCell>{setDateFormat(list?.start_date)}</TableCell>
                <TableCell>{setDateFormat(list?.end_date)}</TableCell>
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
                          challenge_id: list?.challenge_id,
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
                          challenge_id: list?.challenge_id,
                        });
                        setDeleteConfirmationModal(!deleteConfirmationModal);
                      }}
                    />
                    <ActionButton
                      icon={<CopyIcon />}
                      title='Copy'
                      onClick={() => {
                        setRecordId({
                          id: list?.id,
                          challenge_id: list?.challenge_id,
                        });
                        setCopyScheduleChallengeModal(
                          !copyScheduleChallengeModal
                        );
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
