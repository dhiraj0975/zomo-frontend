// Libraries
import { useState, Fragment } from 'react';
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
import TableContainer from '@/components/Table';
import TableRowsSkeleton from '@/components/Skeleton/tableRowsSkeleton';
import ActionButton from '@/components/Table/actionButton';
import ChangeStatusModal from '@/components/Modal/changeStatusModal';
import { CustomTableCell } from '@/styles/common';

// Utils
import {
  EMPTY_FIELD,
  DATA_NOT_FOUND,
  START_SEARCHING_TO_SEE_RESULTS,
  NULL,
} from '@common/constants/defaults';
import { activityApprovalColumns } from '@/utils/tableColumns';

import { setDateFormat } from '@common/helpers/date';
import { useServerToast, useErrorToast } from '@/utils/serverError';
import { useTableControls } from '@/utils/useTableControls';

// API
import { useApiQueries } from '@/api';

// Icons
import { ViewIcon, CheckBoxIcon, CancelBoxIcon } from '@/images/table';

const Table = ({
  loading,
  filtersFlag,
  currentPage,
  currentLimit,
  activitiesList,
  sortingData,
  paginate,
  setLoading,
  refresh,
  setApprovalActivitiesListActions,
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
      basePath: '/my-plan/activity-approvals',
    });

  const changeStatus = async () => {
    setChangeStatusModal(!changeStatusModal);
    setApprovalActivitiesListActions({
      id: recordId?.id,
      fieldName: 'status',
      newValues: recordId?.status,
    });
    try {
      const response: any = await addUpdateQuery(
        '/my-plan/complete-activity/update',
        recordId,
        'put'
      );
      if (response?.data?.success) {
        successToast(
          `Activity has been ${
            recordId?.status === 1 ? 'approved' : 'decline'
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

  const viewStatus = (list: any) => {
    const { status, mac } = list || {};

    let text = 'Pending';
    let color = 'var(--color-text-pending)';

    if (status === 1) {
      text = mac?.type !== 3 ? 'Auto Approved' : 'Approved';
      color = 'var(--color-text-success)';
    } else if (status === 2) {
      text = 'Decline';
      color = 'var(--color-text-error)';
    }

    return (
      <Typography fontSize={{ lg: 14, xl: 16 }} color={color}>
        {text}
      </Typography>
    );
  };

  return (
    <Box>
      <ChangeStatusModal
        openModal={changeStatusModal}
        toggle={() => setChangeStatusModal(!changeStatusModal)}
        changeStatus={changeStatus}
        setRecordId={setRecordId}
        customTitle={`Are you sure that you want to  ${
          recordId?.status === 1 ? 'approve' : 'decline'
        } this activity?`}
      />
      <TableContainer
        page={page}
        paginate={paginate}
        handlePageChange={handlePageChange}
      >
        <TableHead>
          <TableRow>
            {_map(activityApprovalColumns, (column: any, index: number) => (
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
              columnNum={_size(activityApprovalColumns)}
              rowsNum={_size(activitiesList) || 5}
            />
          ) : _size(activitiesList) === 0 ? (
            <TableRow>
              <TableCell
                colSpan={_size(activityApprovalColumns)}
                align='center'
              >
                {filtersFlag ? DATA_NOT_FOUND : START_SEARCHING_TO_SEE_RESULTS}
              </TableCell>
            </TableRow>
          ) : (
            _map(activitiesList, (list: any, index: any) => (
              <TableRow key={index}>
                <TableCell>{list?.users?.code || EMPTY_FIELD}</TableCell>
                <TableCell>{list?.users?.username || EMPTY_FIELD}</TableCell>
                <TableCell>{list?.users?.full_name || EMPTY_FIELD}</TableCell>
                <TableCell>{list?.mp?.name}</TableCell>
                <TableCell>{list?.mb?.name}</TableCell>
                <TableCell>
                  {list?.aac?.name || list?.ac?.activity_name}
                </TableCell>
                <TableCell>{setDateFormat(list?.created)}</TableCell>
                <TableCell>{viewStatus(list)}</TableCell>
                <TableCell>
                  <Stack direction='row' alignItems='center' spacing={1.3}>
                    <ActionButton
                      path={`/my-plan/activity-approvals/view/${list?.id}/${list?.user_id}`}
                      icon={<ViewIcon />}
                      title='View'
                    />
                    {list?.status === 0 && (
                      <Fragment>
                        <ActionButton
                          icon={<CheckBoxIcon />}
                          title='Approve'
                          onClick={() => {
                            setRecordId({
                              id: list?.id,
                              user_id: list?.user_id,
                              status: 1,
                            });
                            setChangeStatusModal(!changeStatusModal);
                          }}
                        />
                        <ActionButton
                          icon={<CancelBoxIcon />}
                          title='Decline'
                          onClick={() => {
                            setRecordId({
                              id: list?.id,
                              user_id: list?.user_id,
                              status: 2,
                            });
                            setChangeStatusModal(!changeStatusModal);
                          }}
                        />
                      </Fragment>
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
