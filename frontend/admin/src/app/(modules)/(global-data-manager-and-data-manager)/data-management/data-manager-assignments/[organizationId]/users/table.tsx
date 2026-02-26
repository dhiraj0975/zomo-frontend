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
import { CustomTableCell } from '@/styles/common';
import Button from '@/components/Button';
import TableContainer from '@/components/Table';
import TableRowsSkeleton from '@/components/Skeleton/tableRowsSkeleton';
import ActionButton from '@/components/Table/actionButton';
import CommentModal from '@/components/Modal/commentModal';
import DeleteConfirmation from '@/components/Modal/deleteConfirmation';
import ApproveDeclineModal from '../../../../data-manager-dashboard/approveDeclineModal';

// Utils
import {
  BUTTON_TYPE,
  BUTTON_VARIANT_TYPE,
  DATA_NOT_FOUND,
  EMPTY_FIELD,
  NULL,
} from '@common/constants/defaults';
import { dataManagerUsersColumns } from '@/utils/tableColumns';
import { updatePageAndRefresh } from '@common/helpers/defaults';
import { downloadDocument } from '@common/helpers/document';
import { useServerToast, useErrorToast } from '@/utils/serverError';
import { useTableControls } from '@/utils/useTableControls';

// Icons
import {
  CommentsIcon,
  DownloadIcon,
  DeleteIcon,
  CancelBoxIcon,
  CancelIcon,
} from '@/images/table';

// API
import { useApiQueries } from '@/api';

const Table = ({
  organizationId,
  loading,
  currentPage,
  currentLimit,
  usersList,
  sortingData,
  paginate,
  setLoading,
  refresh,
}: any) => {
  const { deleteQuery } = useApiQueries();
  const router = useRouter();
  const serverErrorToast = useServerToast();
  const successToast = useErrorToast('success');

  const [recordId, setRecordId] = useState<object | null | any>(null);
  const [commentModal, setCommentModal] = useState(false);
  const [deleteConfirmationModal, setDeleteConfirmationModal] = useState(false);
  const [approveDeclineModal, setApproveDeclineModal] = useState(false);

  const { page, order, orderBy, handleSort, handlePageChange } =
    useTableControls({
      currentPage,
      currentLimit,
      sortingData,
      totalCount: paginate?.total,
      refresh,
      basePath: `/data-management/data-manager-assignments/${organizationId}/users`,
    });

  const deleteRecord = async () => {
    setLoading(true);
    setDeleteConfirmationModal(!deleteConfirmationModal);
    try {
      const response: any = await deleteQuery(
        '/health-checkup/user-forms/delete',
        recordId
      );
      if (response?.data?.success) {
        successToast('Form has been deleted successfully.');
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

  const viewStatus = (list: any) => {
    const statusMapping: Record<number, string> = {
      1: 'Pending Review',
      2: 'Approved',
      3: 'Rejected',
    };

    const statusColors: Record<string, string> = {
      Approved: 'var(--color-text-success)',
      'Pending Review': 'var(--color-text-pending)',
      Rejected: 'var(--color-text-error)',
    };

    const status = statusMapping[list?.status]; // Convert numeric status to text
    if (!status || !statusColors[status]) return NULL; // Fix: return null instead of NULL

    return (
      <Typography fontSize={{ lg: 14, xl: 16 }} color={statusColors[status]}>
        {status}
      </Typography>
    );
  };

  return (
    <Box>
      <CommentModal
        openModal={commentModal}
        toggle={() => setCommentModal(!commentModal)}
        recordId={recordId}
        setRecordId={setRecordId}
      />
      <DeleteConfirmation
        openModal={deleteConfirmationModal}
        toggle={() => setDeleteConfirmationModal(!deleteConfirmationModal)}
        deleteRecord={deleteRecord}
        setRecordId={setRecordId}
        title='form'
      />
      <ApproveDeclineModal
        openModal={approveDeclineModal}
        toggle={() => setApproveDeclineModal(!approveDeclineModal)}
        recordId={recordId}
        setRecordId={setRecordId}
        refresh={() =>
          updatePageAndRefresh(
            currentPage,
            usersList,
            currentLimit,
            sortingData,
            handlePageChange,
            refresh
          )
        }
      />
      <TableContainer
        page={page}
        paginate={paginate}
        handlePageChange={handlePageChange}
      >
        <TableHead>
          <TableRow>
            {_map(dataManagerUsersColumns, (column: any, index: number) => (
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
              columnNum={_size(dataManagerUsersColumns)}
              rowsNum={_size(usersList) || 5}
            />
          ) : _size(usersList) === 0 ? (
            <TableRow>
              <TableCell
                colSpan={_size(dataManagerUsersColumns)}
                align='center'
              >
                {DATA_NOT_FOUND}
              </TableCell>
            </TableRow>
          ) : (
            _map(usersList, (list: any, index: any) => (
              <TableRow key={index}>
                <TableCell>{list?.id}</TableCell>
                <TableCell>{list?.user?.full_name || EMPTY_FIELD}</TableCell>
                <TableCell>{list?.formInstructions?.form}</TableCell>
                <TableCell>{list?.added_date}</TableCell>
                <TableCell>{viewStatus(list)}</TableCell>
                <TableCell align='center'>
                  {list?.decline_reason ? (
                    <Stack
                      direction='row'
                      justifyContent='center'
                      alignItems='center'
                      onClick={() => {
                        setRecordId({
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
                <TableCell>
                  {list?.zip_filename ? (
                    <Stack
                      direction='row'
                      justifyContent='center'
                      alignItems='center'
                      onClick={() => downloadDocument(3, list?.zip_filename)}
                    >
                      <ActionButton icon={<DownloadIcon />} title='Download' />
                    </Stack>
                  ) : (
                    EMPTY_FIELD
                  )}
                </TableCell>
                <TableCell>
                  {list?.status === 3 ? (
                    <Stack
                      direction='row'
                      justifyContent='center'
                      alignItems='center'
                    >
                      <CancelIcon />
                    </Stack>
                  ) : (
                    <Stack direction='row' alignItems='center' spacing={1.3}>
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
                      {list?.status !== 2 && (
                        <ActionButton
                          icon={<CancelBoxIcon />}
                          title='Decline'
                          onClick={() => {
                            setRecordId({
                              id: list?.id,
                              org_id: list?.org_id,
                              user_id: list?.user_id,
                              formName: list?.formInstructions?.form,
                              userName: list?.user?.full_name,
                              submittedDate: list?.added_date,
                            });
                            setApproveDeclineModal(!approveDeclineModal);
                          }}
                        />
                      )}
                    </Stack>
                  )}
                </TableCell>
                <TableCell>
                  {list?.status === 3 ? (
                    'Declined Data'
                  ) : list?.status === 2 ? (
                    'Submitted Data'
                  ) : (
                    <Stack
                      direction='row'
                      justifyContent='center'
                      alignItems='center'
                    >
                      <Button
                        type={BUTTON_TYPE.SUBMIT}
                        variant={BUTTON_VARIANT_TYPE.CONTAINED}
                        text='Enter Data'
                        backgroundColor='var(--color-button-background-alt)'
                        borderColor='var(--color-button-background-alt)'
                        onClick={() =>
                          router.push(
                            `/data-manager-dashboard/${list?.id}?organizationId=${organizationId}`
                          )
                        }
                        width={110}
                      />
                    </Stack>
                  )}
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
