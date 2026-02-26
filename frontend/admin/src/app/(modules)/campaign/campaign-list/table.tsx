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
import TableContainer from '@/components/Table';
import TableRowsSkeleton from '@/components/Skeleton/tableRowsSkeleton';
import ActionButton from '@/components/Table/actionButton';
import DeleteConfirmation from '@/components/Modal/deleteConfirmation';
import CopyModal from './copyModal';

// Utils
import {
  DATA_NOT_FOUND,
  START_SEARCHING_TO_SEE_RESULTS,
  NULL,
} from '@common/constants/defaults';
import { campaignColumns } from '@/utils/tableColumns';
import { updatePageAndRefresh } from '@common/helpers/defaults';
import { setDateFormat } from '@common/helpers/date';
import { useServerToast, useErrorToast } from '@/utils/serverError';
import { useTableControls } from '@/utils/useTableControls';

// API
import { useApiQueries } from '@/api';

// Icons
import {
  AddIcon,
  EditIcon,
  DeleteIcon,
  CopyIcon,
  ViewIcon,
} from '@/images/table';

const Table = ({
  loading,
  filtersFlag,
  currentPage,
  currentLimit,
  campaignsList,
  sortingData,
  paginate,
  setLoading,
  refresh,
  setCampaignsListRefetch,
  setCampaignsListActions,
}: any) => {
  const { deleteQuery } = useApiQueries();
  const serverErrorToast = useServerToast();
  const successToast = useErrorToast('success');

  const [recordId, setRecordId] = useState<object | any>(NULL);
  const [deleteConfirmationModal, setDeleteConfirmationModal] = useState(false);
  const [copyModal, setCopyModal] = useState(false);

  const { page, order, orderBy, handleSort, handlePageChange } =
    useTableControls({
      currentPage,
      currentLimit,
      sortingData,
      totalCount: paginate?.total,
      refresh,
      basePath: '/campaign/campaign-list',
    });

  const deleteRecord = async () => {
    setLoading(true);
    setDeleteConfirmationModal(!deleteConfirmationModal);
    try {
      const response: any = await deleteQuery(
        '/incentive/campaign/delete',
        recordId
      );
      if (response?.data?.success) {
        successToast('Campaign has been deleted successfully.');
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

  return (
    <Box>
      <DeleteConfirmation
        openModal={deleteConfirmationModal}
        toggle={() => setDeleteConfirmationModal(!deleteConfirmationModal)}
        deleteRecord={deleteRecord}
        setRecordId={setRecordId}
        title='campaign'
      />
      {copyModal && (
        <CopyModal
          openModal={copyModal}
          toggle={() => setCopyModal(!copyModal)}
          recordId={recordId}
          setRecordId={setRecordId}
          setCampaignsListRefetch={setCampaignsListRefetch}
        />
      )}
      <TableContainer
        page={page}
        paginate={paginate}
        handlePageChange={handlePageChange}
      >
        <TableHead>
          <TableRow>
            {_map(campaignColumns, (column: any, index: number) => (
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
              columnNum={_size(campaignColumns)}
              rowsNum={_size(campaignsList) || 5}
            />
          ) : _size(campaignsList) === 0 ? (
            <TableRow>
              <TableCell colSpan={_size(campaignColumns)} align='center'>
                {filtersFlag ? DATA_NOT_FOUND : START_SEARCHING_TO_SEE_RESULTS}
              </TableCell>
            </TableRow>
          ) : (
            _map(campaignsList, (list: any, index: any) => (
              <TableRow key={index}>
                <TableCell>{list?.company?.company_name}</TableCell>
                <TableCell>{list?.campaign_name}</TableCell>
                <TableCell>{setDateFormat(list?.start_date)}</TableCell>
                <TableCell>{setDateFormat(list?.end_date)}</TableCell>
                <TableCell>{setDateFormat(list?.d_start_date)}</TableCell>
                <TableCell>{setDateFormat(list?.d_end_date)}</TableCell>
                <TableCell>
                  <Stack direction='row' alignItems='center' spacing={1.3}>
                    <ActionButton
                      path={`/campaign/campaign-list/add-reward/${list?.id}/${list?.organization_id}`}
                      icon={<AddIcon />}
                      title='Add Reward'
                    />
                    <ActionButton
                      path={`/campaign/campaign-list/add/${list?.id}`}
                      icon={<EditIcon />}
                      title='Edit'
                    />
                    <ActionButton
                      icon={<DeleteIcon />}
                      title='Delete'
                      onClick={() => {
                        setRecordId({
                          campaign_id: list?.id,
                        });
                        setDeleteConfirmationModal(!deleteConfirmationModal);
                      }}
                    />
                    <ActionButton
                      path={`/campaign/campaign-list/view-reward/${list?.id}/${list?.organization_id}`}
                      icon={<ViewIcon />}
                      title='View Reward'
                    />
                    <ActionButton
                      icon={<CopyIcon />}
                      title='Copy'
                      onClick={() => {
                        setRecordId({
                          id: list?.id,
                          campaignName: list?.campaign_name,
                        });
                        setCopyModal(!copyModal);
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
