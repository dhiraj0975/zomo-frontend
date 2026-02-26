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
import TableContainer from '@/components/Table';
import TableRowsSkeleton from '@/components/Skeleton/tableRowsSkeleton';
import ActionButton from '@/components/Table/actionButton';
import ChangeStatusModal from '@/components/Modal/changeStatusModal';
import { CustomTableCell } from '@/styles/common';

// Utils
import {
  APPROVAL_TYPE,
  EMPTY_FIELD,
  DATA_NOT_FOUND,
  START_SEARCHING_TO_SEE_RESULTS,
  NULL,
} from '@common/constants/defaults';
import { reimbursementReviewColumns } from '@/utils/tableColumns';
import { setDateFormat } from '@common/helpers/date';
import { downloadDocument } from '@common/helpers/document';
import { amountFormatter } from '@common/helpers/setCurrency';
import { useServerToast, useErrorToast } from '@/utils/serverError';
import { useTableControls } from '@/utils/useTableControls';

// API
import { useApiQueries } from '@/api';
import { endpoints } from '@/api/endpoints';

// Icons
import { ViewIcon, AttachmentsIcon } from '@/images/table';

const Table = ({
  loading,
  filtersFlag,
  currentPage,
  currentLimit,
  reviewList,
  sortingData,
  paginate,
  setLoading,
  refresh,
  setReviewListActions,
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
      basePath: '/reimbursements/review',
    });

  const changeStatus = async () => {
    setChangeStatusModal(!changeStatusModal);
    setReviewListActions({
      id: recordId?.id,
      fieldName: 'status',
      newValues: recordId?.status,
    });
    try {
      const response: any = await addUpdateQuery(
        endpoints?.reimbursements?.review?.update,
        recordId,
        'put'
      );
      if (response?.data?.success) {
        successToast(
          `Form has been ${
            recordId?.status === 1 ? 'approved' : 'declined'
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
    const { status, approval_type } = list || {};
    let statusText = 'Approved';

    if (status === 0) {
      statusText = 'Pending';
    } else if (approval_type === 1 && status !== 2) {
      statusText = 'Auto Approved';
    } else if (status === 2) {
      statusText = `${approval_type === 1 ? 'Auto ' : ''}Not Approved`;
    }

    const textColor =
      status === 0
        ? 'var(--color-text-error)'
        : status === 1
        ? 'var(--color-text-success)'
        : 'var(--color-table-body-text)';

    return (
      <Typography fontSize={{ lg: 14, xl: 16 }} color={textColor}>
        {statusText}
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
        title='review'
      />
      <TableContainer
        page={page}
        paginate={paginate}
        handlePageChange={handlePageChange}
      >
        <TableHead>
          <TableRow>
            {_map(reimbursementReviewColumns, (column: any, index: number) => (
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
              columnNum={_size(reimbursementReviewColumns)}
              rowsNum={_size(reviewList) || 5}
            />
          ) : _size(reviewList) === 0 ? (
            <TableRow>
              <TableCell
                colSpan={_size(reimbursementReviewColumns)}
                align='center'
              >
                {filtersFlag ? DATA_NOT_FOUND : START_SEARCHING_TO_SEE_RESULTS}
              </TableCell>
            </TableRow>
          ) : (
            _map(reviewList, (list: any, index: any) => (
              <TableRow key={index}>
                <TableCell>{list?.id}</TableCell>
                <TableCell>{list?.createForm?.title || EMPTY_FIELD}</TableCell>
                <TableCell>{list?.user?.full_name || EMPTY_FIELD}</TableCell>
                <TableCell>{list?.company?.company_name}</TableCell>
                <TableCell>
                  {list?.activity?.activity_name || EMPTY_FIELD}
                </TableCell>
                <TableCell>{setDateFormat(list?.added_date)}</TableCell>
                <TableCell align='center'>
                  {list?.attachments ? (
                    <Stack
                      direction='row'
                      justifyContent='center'
                      alignItems='center'
                      className='cursor-pointer'
                      onClick={() => downloadDocument(4, list?.attachments)}
                    >
                      <AttachmentsIcon />
                    </Stack>
                  ) : (
                    EMPTY_FIELD
                  )}
                </TableCell>
                <TableCell>{amountFormatter(list?.reim_amount)}</TableCell>
                <TableCell>
                  {list?.approval_type === 1
                    ? APPROVAL_TYPE.AUTO
                    : APPROVAL_TYPE.MANUAL}
                </TableCell>
                <TableCell>{viewStatus(list)}</TableCell>
                <TableCell>
                  <Stack direction='row' alignItems='center' spacing={1.3}>
                    <ActionButton
                      path={`/reimbursements/review/${list?.id}/view`}
                      icon={<ViewIcon />}
                      title='Review'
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
