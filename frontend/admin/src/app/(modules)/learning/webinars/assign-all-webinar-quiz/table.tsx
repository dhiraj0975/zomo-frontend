// Libraries
import { useState } from 'react';
import TableBody from '@mui/material/TableBody';
import TableCell from '@mui/material/TableCell';
import TableHead from '@mui/material/TableHead';
import TableRow from '@mui/material/TableRow';
import TableSortLabel from '@mui/material/TableSortLabel';
import Stack from '@mui/material/Stack';
import Box from '@mui/material/Box';
import _map from 'lodash/map';
import _size from 'lodash/size';

// Common Components
import ActionButton from '@/components/Table/actionButton';
import TableContainer from '@/components/Table';
import TableRowsSkeleton from '@/components/Skeleton/tableRowsSkeleton';
import DeleteConfirmation from '@/components/Modal/deleteConfirmation';
import UpdateAssignWebinarQuizModal from './updateAssignWebinarQuizModal';

// Utils
import { DATA_NOT_FOUND, NULL } from '@common/constants/defaults';
import { assignWebinarQuizColumns } from '@/utils/tableColumns';
import { updatePageAndRefresh } from '@common/helpers/defaults';
import { useServerToast, useErrorToast } from '@/utils/serverError';
import { useTableControls } from '@/utils/useTableControls';

// Icons
import { DeleteIcon, EditIcon } from '@/images/table';

// API
import { useApiQueries } from '@/api';
import { endpoints } from '@/api/endpoints';

const Table = ({
  loading,
  currentPage,
  currentLimit,
  assignWebinarQuiz,
  sortingData,
  paginate,
  refresh,
  setLoading,
}: any) => {
  const { deleteQuery } = useApiQueries();
  const serverErrorToast = useServerToast();
  const successToast = useErrorToast('success');

  const [recordId, setRecordId] = useState<object | null | any>(NULL);
  const [updateAssignWebinarQuizModal, setUpdateAssignWebinarQuizModal] =
    useState(false);
  const [deleteConfirmationModal, setDeleteConfirmationModal] = useState(false);

  const { page, order, orderBy, handleSort, handlePageChange } =
    useTableControls({
      currentPage,
      currentLimit,
      sortingData,
      totalCount: paginate?.total,
      refresh,
      basePath: '/learning/webinars/assign-all-webinar-quiz',
    });

  const deleteRecord = async () => {
    setLoading(true);
    setDeleteConfirmationModal(!deleteConfirmationModal);
    try {
      const response: any = await deleteQuery(
        endpoints?.learning?.scheduling?.delete,
        recordId
      );
      if (response?.data?.success) {
        successToast('Organization has been deleted successfully.');
        setRecordId(NULL);
        return updatePageAndRefresh(
          currentPage,
          assignWebinarQuiz,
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
      {updateAssignWebinarQuizModal && (
        <UpdateAssignWebinarQuizModal
          openModal={updateAssignWebinarQuizModal}
          toggle={() =>
            setUpdateAssignWebinarQuizModal(!updateAssignWebinarQuizModal)
          }
          recordId={recordId}
          setRecordId={setRecordId}
        />
      )}
      <DeleteConfirmation
        openModal={deleteConfirmationModal}
        toggle={() => setDeleteConfirmationModal(!deleteConfirmationModal)}
        deleteRecord={deleteRecord}
        setRecordId={setRecordId}
        title='organization'
      />
      <TableContainer
        page={page}
        paginate={paginate}
        handlePageChange={handlePageChange}
      >
        <TableHead>
          <TableRow>
            {_map(assignWebinarQuizColumns, (column: any, index: number) => (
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
              columnNum={_size(assignWebinarQuizColumns)}
              rowsNum={_size(assignWebinarQuiz) || 5}
            />
          ) : _size(assignWebinarQuiz) === 0 ? (
            <TableRow>
              <TableCell
                colSpan={_size(assignWebinarQuizColumns)}
                align='center'
              >
                {DATA_NOT_FOUND}
              </TableCell>
            </TableRow>
          ) : (
            _map(assignWebinarQuiz, (list: any, index: any) => (
              <TableRow key={index}>
                <TableCell>{list?.id}</TableCell>
                <TableCell>{list?.company?.company_name}</TableCell>
                <TableCell>
                  <Stack direction='row' alignItems='center' spacing={1.3}>
                    <ActionButton
                      icon={<EditIcon />}
                      title='Edit'
                      onClick={() => {
                        setRecordId({
                          id: list?.id,
                          organization_id: list?.organization_id,
                        });
                        setUpdateAssignWebinarQuizModal(
                          !updateAssignWebinarQuizModal
                        );
                      }}
                    />
                    <ActionButton
                      icon={<DeleteIcon />}
                      title='Delete'
                      onClick={() => {
                        setRecordId({
                          id: list?.id,
                          organization_id: list?.organization_id,
                          type: 'assignAllWebinarQuiz',
                        });
                        setDeleteConfirmationModal(!deleteConfirmationModal);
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
