// Libraries
import { useState } from 'react';
import { useRouter } from 'next/navigation';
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

import _includes from 'lodash/includes';

// Common Components
import TableContainer from '@/components/Table';
import TableRowsSkeleton from '@/components/Skeleton/tableRowsSkeleton';
import ActionButton from '@/components/Table/actionButton';
import ChangeStatusModal from '@/components/Modal/changeStatusModal';
import DeleteConfirmation from '@/components/Modal/deleteConfirmation';
import { CustomTableCell } from '@/styles/common';

// Utils
import {
  DATA_NOT_FOUND,
  START_SEARCHING_TO_SEE_RESULTS,
  NULL,
} from '@common/constants/defaults';
import { communicationCampaignsColumns } from '@/utils/tableColumns';
import { updatePageAndRefresh } from '@common/helpers/defaults';
import { useServerToast, useErrorToast } from '@/utils/serverError';
import { useTableControls } from '@/utils/useTableControls';

// Icons
import { EditIcon, DeleteIcon, ViewIcon, CopyIcon } from '@/images/table';

// API
import { useApiQueries } from '@/api';

const Table = ({
  loading,
  filtersFlag,
  currentPage,
  currentLimit,
  campaignsList,
  sortingData,
  paginate,
  refresh,
  setLoading,
}: any) => {
  const { addUpdateQuery, deleteQuery } = useApiQueries();
  const router = useRouter();
  const serverErrorToast = useServerToast();
  const successToast = useErrorToast('success');

  const [recordId, setRecordId] = useState<object | null>(NULL);
  const [changeStatusModal, setChangeStatusModal] = useState(false);
  const [deleteConfirmationModal, setDeleteConfirmationModal] = useState(false);

  const { page, order, orderBy, handleSort, handlePageChange } =
    useTableControls({
      currentPage,
      currentLimit,
      sortingData,
      totalCount: paginate?.total,
      refresh,
      basePath: '/communication/campaigns',
    });

  const deleteRecord = async () => {
    setLoading(true);
    setDeleteConfirmationModal(!deleteConfirmationModal);
    try {
      const response: any = await deleteQuery(
        '/communication/email-configs/delete',
        recordId
      );
      if (response?.data?.success) {
        successToast('Email configure has been deleted successfully.');
        setRecordId(NULL);
        return updatePageAndRefresh(
          currentPage,
          campaignsList,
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
    setLoading(true);
    setChangeStatusModal(!changeStatusModal);
    try {
      const response: any = await addUpdateQuery(
        '/communication/email-configs/update',
        recordId,
        'put'
      );
      if (response?.data?.success) {
        successToast('Email campaign has been paused successfully.');
        setRecordId(NULL);
        return refresh(currentPage, sortingData, currentLimit);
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

  const copyRecord = async (id: number, organizationId: number) => {
    setLoading(true);
    try {
      const response: any = await addUpdateQuery(
        '/incentive/campaign/copy',
        { id, organization_id: organizationId },
        'put'
      );
      if (response?.data?.success) {
        successToast('Campaign has been copied successfully.');
        return router.push(
          `/communication/campaigns/add/${response?.data?.data?.id}`
        );
      }
      setLoading(false);
      serverErrorToast(response);
    } catch (error) {
      setLoading(false);
      return serverErrorToast(error);
    }
  };

  const getStatus = (status: number) => {
    const statusMap: Record<number, { label: string; color: string }> = {
      1: {
        label: 'In Progress',
        color: 'var(--color-button-background-primary)',
      },
      2: { label: 'Complete', color: 'var(--color-button-background-alt)' },
      4: { label: 'Draft', color: 'var(--color-button-background-alt)' },
      6: { label: 'Rejected', color: 'var(--color-button-background-alt)' },
      7: {
        label: 'Get in approval',
        color: 'var(--color-button-background-alt)',
      },
      9: { label: 'Pause', color: 'var(--color-button-background-alt)' },
      10: {
        label: 'Get Restart Request',
        color: 'var(--color-button-background-alt)',
      },
    };

    const { label, color } = statusMap[status] || {
      label: 'Pending',
      color: 'var(--color-button-background-alt)',
    };

    return <Typography color={color}>{label}</Typography>;
  };

  return (
    <Box>
      <ChangeStatusModal
        openModal={changeStatusModal}
        toggle={() => setChangeStatusModal(!changeStatusModal)}
        changeStatus={changeStatus}
        setRecordId={setRecordId}
        modalTitle='Pause Confirmation'
        title='email campaign'
      />
      <DeleteConfirmation
        openModal={deleteConfirmationModal}
        toggle={() => setDeleteConfirmationModal(!deleteConfirmationModal)}
        deleteRecord={deleteRecord}
        setRecordId={setRecordId}
        title='campaign'
      />
      <TableContainer
        page={page}
        paginate={paginate}
        handlePageChange={handlePageChange}
      >
        <TableHead>
          <TableRow>
            {_map(
              communicationCampaignsColumns,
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
              columnNum={_size(communicationCampaignsColumns)}
              rowsNum={_size(campaignsList) || 5}
            />
          ) : _size(campaignsList) === 0 ? (
            <TableRow>
              <TableCell
                colSpan={_size(communicationCampaignsColumns)}
                align='center'
              >
                {filtersFlag ? DATA_NOT_FOUND : START_SEARCHING_TO_SEE_RESULTS}
              </TableCell>
            </TableRow>
          ) : (
            _map(campaignsList, (list: any, index: any) => (
              <TableRow key={index}>
                <TableCell>{list?.id}</TableCell>
                <TableCell>
                  <Typography
                    fontSize={{ lg: 14, xl: 16 }}
                    color='var(--color-title)'
                  >
                    Wellness Campaign 03
                  </Typography>
                  <Typography
                    fontSize={{ lg: 13, xlg: 15 }}
                    color='var(--color-time-text)'
                  >
                    12-28-2023 10:20 AM (Asia/Calcutta)
                  </Typography>
                  <Typography
                    fontSize={{ lg: 12, xlg: 14 }}
                    color='var(--color-text-error)'
                  >
                    (03-20-2024 07:41 AM UTC)
                  </Typography>
                </TableCell>
                <TableCell>{list?.last_name}</TableCell>
                <TableCell>{list?.email}</TableCell>
                <TableCell>{getStatus(1)}</TableCell>
                <TableCell>New one</TableCell>
                <TableCell>
                  <Stack direction='row' alignItems='center' spacing={1.3}>
                    {_includes([2, 3], list?.status) && (
                      <ActionButton
                        path={`/communication/email-configure/add/${list?.id}`}
                        icon={<EditIcon />}
                        title='Edit'
                      />
                    )}
                    {_includes([1], list?.status) && (
                      <ActionButton
                        icon={<EditIcon />}
                        title='Pause'
                        onClick={() => {
                          setRecordId({
                            id: list?.id,
                            status: list?.status === 1 ? 0 : 1,
                          });
                          setChangeStatusModal(!changeStatusModal);
                        }}
                      />
                    )}
                    {_includes([3], list?.status) && (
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
                    )}
                    {_includes([2, 3, 4], list?.status) && (
                      <ActionButton
                        icon={<ViewIcon />}
                        title='View Schedule Email List'
                      />
                    )}
                    <ActionButton
                      icon={<CopyIcon />}
                      title='Copy'
                      onClick={() =>
                        copyRecord(list?.id, list?.organization_id)
                      }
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
