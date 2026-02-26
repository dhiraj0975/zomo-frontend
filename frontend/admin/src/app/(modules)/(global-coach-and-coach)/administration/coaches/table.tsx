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
import Button from '@/components/Button';
import Switch from '@/components/Switch';
import TableContainer from '@/components/Table';
import TableRowsSkeleton from '@/components/Skeleton/tableRowsSkeleton';
import ActionButton from '@/components/Table/actionButton';
import ChangeStatusModal from '@/components/Modal/changeStatusModal';

// Utils
import {
  BUTTON_TYPE,
  BUTTON_VARIANT_TYPE,
  DATA_NOT_FOUND,
  START_SEARCHING_TO_SEE_RESULTS,
  EMPTY_FIELD,
  NULL,
} from '@common/constants/defaults';
import { coachesColumns } from '@/utils/tableColumns';
import { useServerToast, useErrorToast } from '@/utils/serverError';
import { useTableControls } from '@/utils/useTableControls';

// Icons
import { EditIcon, AssessmentsIcon } from '@/images/table';

// API
import { useApiQueries } from '@/api';

const Table = ({
  loading,
  filtersFlag,
  currentPage,
  currentLimit,
  coachesList,
  sortingData,
  paginate,
  refresh,
  setCoachesListActions,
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
      basePath: '/administration/coaches',
    });

  const changeCoachArea = async (
    userId: number,
    setting: number,
    coachArea: number
  ) => {
    setCoachesListActions({
      actionName: 'coach_area',
      id: userId,
      fieldName: 'coach_area',
      newValues: coachArea,
    });
    try {
      const response: any = await addUpdateQuery(
        '/user/settings/update',
        {
          id: setting,
          user_id: userId,
          coach_area: coachArea,
        },
        'put'
      );
      if (response?.data?.success) {
        return successToast('Coach area has been changed successfully.');
      }
      serverErrorToast(response);
    } catch (error) {
      return serverErrorToast(error);
    }
  };

  const changeStatus = async () => {
    setChangeStatusModal(!changeStatusModal);
    setCoachesListActions({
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

  return (
    <Box>
      <ChangeStatusModal
        openModal={changeStatusModal}
        toggle={() => setChangeStatusModal(!changeStatusModal)}
        changeStatus={changeStatus}
        setRecordId={setRecordId}
        title='coach'
      />
      <TableContainer
        page={page}
        paginate={paginate}
        handlePageChange={handlePageChange}
      >
        <TableHead>
          <TableRow>
            {_map(coachesColumns, (column: any, index: number) => (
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
              columnNum={_size(coachesColumns)}
              rowsNum={_size(coachesList) || 5}
            />
          ) : _size(coachesList) === 0 ? (
            <TableRow>
              <TableCell colSpan={_size(coachesColumns)} align='center'>
                {filtersFlag ? DATA_NOT_FOUND : START_SEARCHING_TO_SEE_RESULTS}
              </TableCell>
            </TableRow>
          ) : (
            _map(coachesList, (list: any, index: any) => (
              <TableRow key={index}>
                <TableCell>{list?.full_name}</TableCell>
                <TableCell>{list?.username}</TableCell>
                <TableCell>
                  {list?.settings?.communication_name || EMPTY_FIELD}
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
                      text={
                        list?.settings?.coach_area === 0
                          ? 'All Events'
                          : 'Assigned Events'
                      }
                      backgroundColor='var(--color-button-background-alt)'
                      borderColor='var(--color-button-background-alt)'
                      onClick={() =>
                        changeCoachArea(
                          list?.id,
                          list?.settings?.id,
                          list?.settings?.coach_area === 0 ? 1 : 0
                        )
                      }
                      width={150}
                    />
                  </Stack>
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
                      path={`/coach/assignments/add/${list?.id}?isEdit=1`}
                      icon={<EditIcon />}
                      title='Edit'
                    />
                    <ActionButton
                      path={`/administration/coaches/${list?.id}/assessments`}
                      icon={<AssessmentsIcon />}
                      title='Assessments'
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
