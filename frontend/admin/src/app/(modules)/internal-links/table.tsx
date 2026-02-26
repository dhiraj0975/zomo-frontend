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
import _includes from 'lodash/includes';

// Common Components
import Switch from '@/components/Switch';
import TableContainer from '@/components/Table';
import TableRowsSkeleton from '@/components/Skeleton/tableRowsSkeleton';
import ActionButton from '@/components/Table/actionButton';
import ChangeStatusModal from '@/components/Modal/changeStatusModal';
import DeleteConfirmation from '@/components/Modal/deleteConfirmation';

// Utils
import { DATA_NOT_FOUND, EMPTY_FIELD, NULL } from '@common/constants/defaults';
import { internalLinkColumns } from '@/utils/tableColumns';
import { updatePageAndRefresh } from '@common/helpers/defaults';
import { useServerToast, useErrorToast } from '@/utils/serverError';
import { useTableControls } from '@/utils/useTableControls';

// Icons
import { EditIcon, DeleteIcon } from '@/images/table';

// API
import { useApiQueries } from '@/api';

const FIX_INTERNAL_LINKS = [
  2, 3, 4, 5, 6, 7, 8, 9, 10, 12, 13, 14, 15, 16, 17, 18, 19, 20, 21, 22, 23,
  24, 25, 26, 27, 28, 29, 30, 31, 33,
];

const Table = ({
  loading,
  currentPage,
  currentLimit,
  internalLinkList,
  sortingData,
  paginate,
  refresh,
  setLoading,
  setInterLinksListActions,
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
      basePath: '/internal-links',
    });

  const deleteRecord = async () => {
    setLoading(true);
    setDeleteConfirmationModal(!deleteConfirmationModal);
    try {
      const response: any = await deleteQuery('/interlinks/delete', recordId);
      if (response?.data?.success) {
        successToast('Internal link has been deleted successfully.');
        setRecordId(NULL);
        return updatePageAndRefresh(
          currentPage,
          internalLinkList,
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
    setInterLinksListActions({
      actionName: 'update',
      id: recordId?.id,
      fieldName: 'status',
      newValues: recordId?.status,
    });
    try {
      const response: any = await addUpdateQuery(
        '/interlinks/update',
        recordId,
        'put'
      );
      if (response?.data?.success) {
        successToast(
          `Internal link is ${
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
        title='internal link'
      />
      <DeleteConfirmation
        openModal={deleteConfirmationModal}
        toggle={() => setDeleteConfirmationModal(!deleteConfirmationModal)}
        deleteRecord={deleteRecord}
        setRecordId={setRecordId}
        title='internal link'
      />
      <TableContainer
        page={page}
        paginate={paginate}
        handlePageChange={handlePageChange}
      >
        <TableHead>
          <TableRow>
            {_map(internalLinkColumns, (column: any, index: number) => (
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
              columnNum={_size(internalLinkColumns)}
              rowsNum={_size(internalLinkList) || 5}
            />
          ) : _size(internalLinkList) === 0 ? (
            <TableRow>
              <TableCell colSpan={_size(internalLinkColumns)} align='center'>
                {DATA_NOT_FOUND}
              </TableCell>
            </TableRow>
          ) : (
            _map(internalLinkList, (list: any, index: any) => (
              <TableRow key={index}>
                <TableCell>{list?.linktitle}</TableCell>
                <TableCell align='center'>
                  {!_includes(FIX_INTERNAL_LINKS, list?.id) ? (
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
                  ) : (
                    EMPTY_FIELD
                  )}
                </TableCell>
                <TableCell>
                  {!_includes(FIX_INTERNAL_LINKS, list?.id) ? (
                    <Stack direction='row' alignItems='center' spacing={1.3}>
                      <ActionButton
                        path={`/internal-links/add/${list?.id}`}
                        icon={<EditIcon />}
                        title='Edit'
                      />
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
                    </Stack>
                  ) : (
                    EMPTY_FIELD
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
