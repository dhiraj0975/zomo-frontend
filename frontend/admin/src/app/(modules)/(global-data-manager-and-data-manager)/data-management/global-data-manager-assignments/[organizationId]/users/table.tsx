// Libraries
import { useState } from 'react';
import { useRouter } from 'next/navigation';
import TableBody from '@mui/material/TableBody';
import TableCell from '@mui/material/TableCell';
import TableHead from '@mui/material/TableHead';
import TableRow from '@mui/material/TableRow';
import Typography from '@mui/material/Typography';
import TableSortLabel from '@mui/material/TableSortLabel';
import Box from '@mui/material/Box';
import Stack from '@mui/material/Stack';
import _map from 'lodash/map';
import _size from 'lodash/size';
import _includes from 'lodash/includes';

// Common Components
import SingleButton from '@/components/CheckBox/singleButton';
import TableContainer from '@/components/Table';
import TableRowsSkeleton from '@/components/Skeleton/tableRowsSkeleton';
import ActionButton from '@/components/Table/actionButton';
import CommentModal from '@/components/Modal/commentModal';
import ApproveDeclineModal from '@/components/Forms/approveDeclineModal';
import { CustomTableCell } from '@/styles/common';

// Utils
import {
  DATA_NOT_FOUND,
  START_SEARCHING_TO_SEE_RESULTS,
  EMPTY_FIELD,
  NULL,
} from '@common/constants/defaults';
import { globalDataManagerUsersColumns } from '@/utils/tableColumns';
import { useTableControls } from '@/utils/useTableControls';
import { downloadDocument } from '@common/helpers/document';

// Icons
import {
  CheckIcon,
  CancelIcon,
  CommentsIcon,
  ViewIcon,
  EditIcon,
} from '@/images/table';

const Table = ({
  organizationId,
  loading,
  filtersFlag,
  currentPage,
  currentLimit,
  reviewList,
  sortingData,
  paginate,
  selectedAll,
  selected,
  handleClearAllClick,
  handleSelectAllClick,
  handleSelectSingleClick,
  refresh,
}: any) => {
  const router = useRouter();

  const [recordId, setRecordId] = useState<object | null | any>(NULL);
  const [commentModal, setCommentModal] = useState(false);
  const [approveDeclineModal, setApproveDeclineModal] = useState(false);

  const { page, order, orderBy, handleSort, handlePageChange } =
    useTableControls({
      currentPage,
      currentLimit,
      sortingData,
      totalCount: paginate?.total,
      refresh,
      basePath: `/data-management/global-data-manager-assignments/${organizationId}/users`,
    });

  const viewStatus = (list: any) => {
    if (list?.status === 0) {
      return (
        <Typography
          fontSize={{ lg: 14, xl: 16 }}
          color='var(--color-text-error)'
          className='cursor-pointer user-select'
          onClick={() =>
            router.push(
              `/data-management/global-data-manager-assignments/${organizationId}/users/${list?.id}/view-form`
            )
          }
        >
          Pending
        </Typography>
      );
    } else {
      return (
        <ActionButton
          icon={list?.status === 1 ? <CheckIcon /> : <CancelIcon />}
          title={list?.status === 1 ? 'Decline' : 'Approve'}
          onClick={() => {
            setRecordId({
              id: list?.id,
              formId: list?.form_id,
              activityId: list?.activity_id,
              formName: list?.createForm?.title,
              userName: list?.user?.full_name,
              submittedDate: list?.added_date,
              status: list?.status === 1 ? 2 : 1,
            });
            setApproveDeclineModal(!approveDeclineModal);
          }}
        />
      );
    }
  };

  return (
    <Box>
      <CommentModal
        openModal={commentModal}
        toggle={() => setCommentModal(!commentModal)}
        recordId={recordId}
        setRecordId={setRecordId}
      />
      <ApproveDeclineModal
        openModal={approveDeclineModal}
        toggle={() => setApproveDeclineModal(!approveDeclineModal)}
        recordId={recordId}
        setRecordId={setRecordId}
        refresh={() => refresh(currentPage, sortingData, currentLimit)}
      />
      <TableContainer
        page={page}
        paginate={paginate}
        handlePageChange={(value: number, limit: number) => {
          if (value === currentPage && limit === currentLimit) return;
          handlePageChange(value, limit);
          handleClearAllClick();
        }}
      >
        <TableHead>
          <TableRow>
            {_map(
              globalDataManagerUsersColumns,
              (column: any, index: number) => (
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
                  ) : column.title === 'checkbox' ? (
                    <SingleButton
                      checked={selectedAll}
                      onClick={() => handleSelectAllClick(selectedAll)}
                    />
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
              columnNum={_size(globalDataManagerUsersColumns)}
              rowsNum={_size(reviewList) || 5}
            />
          ) : _size(reviewList) === 0 ? (
            <TableRow>
              <TableCell
                colSpan={_size(globalDataManagerUsersColumns)}
                align='center'
              >
                {filtersFlag ? DATA_NOT_FOUND : START_SEARCHING_TO_SEE_RESULTS}
              </TableCell>
            </TableRow>
          ) : (
            _map(reviewList, (list: any, index: any) => (
              <TableRow key={index}>
                <TableCell>
                  <SingleButton
                    checked={_includes(selected, list?.id)}
                    onClick={() => handleSelectSingleClick(list?.id)}
                  />
                </TableCell>
                <TableCell>{list?.id}</TableCell>
                <TableCell>{list?.createForm?.title}</TableCell>
                <TableCell>{list?.user?.full_name}</TableCell>
                <TableCell>{list?.activity?.activity_name}</TableCell>
                <TableCell>{list?.activity_date}</TableCell>
                <TableCell>{list?.added_date}</TableCell>
                <TableCell>
                  {list?.attachments ? (
                    <Typography
                      fontSize={{ lg: 14, xl: 16 }}
                      color='var(--color-link)'
                      onClick={() => downloadDocument(2, list?.attachments)}
                      className='cursor-pointer'
                    >
                      {list?.attachments}
                    </Typography>
                  ) : (
                    EMPTY_FIELD
                  )}
                </TableCell>
                <TableCell>
                  {(
                    { 1: 'Approved', 2: 'Not Approved' } as Record<
                      number,
                      string
                    >
                  )[Number(list?.status)] || 'Pending Review'}
                </TableCell>
                <TableCell align='center'>
                  {list?.decline_reason ? (
                    <Stack
                      direction='row'
                      justifyContent='center'
                      alignItems='center'
                      onClick={() => {
                        setRecordId({
                          id: list?.id,
                          declineReason: list?.decline_reason,
                        });
                        setCommentModal(!commentModal);
                      }}
                    >
                      <ActionButton icon={<CommentsIcon />} title='Comment' />
                    </Stack>
                  ) : (
                    EMPTY_FIELD
                  )}
                </TableCell>
                <TableCell>{viewStatus(list)}</TableCell>
                <TableCell>
                  <Stack direction='row' alignItems='center' spacing={1.3}>
                    <ActionButton
                      path={`/data-management/global-data-manager-assignments/${organizationId}/users/${list?.id}/edit-form`}
                      icon={<EditIcon />}
                      title='Edit'
                    />
                    <ActionButton
                      path={`/data-management/global-data-manager-assignments/${organizationId}/users/${list?.id}/view-form`}
                      icon={<ViewIcon />}
                      title='View'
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
