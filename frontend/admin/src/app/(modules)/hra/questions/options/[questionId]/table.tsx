// Libraries
import { useState } from 'react';
import TableBody from '@mui/material/TableBody';
import TableCell from '@mui/material/TableCell';
import TableHead from '@mui/material/TableHead';
import TableRow from '@mui/material/TableRow';
import TableSortLabel from '@mui/material/TableSortLabel';
import Typography from '@mui/material/Typography';
import Box from '@mui/material/Box';
import Tooltip from '@mui/material/Tooltip';
import Stack from '@mui/material/Stack';
import _map from 'lodash/map';
import _size from 'lodash/size';

// Common Components
import TableContainer from '@/components/Table';
import TableRowsSkeleton from '@/components/Skeleton/tableRowsSkeleton';
import ActionButton from '@/components/Table/actionButton';
import DeleteConfirmation from '@/components/Modal/deleteConfirmation';

// Utils
import {
  DATA_NOT_FOUND,
  START_SEARCHING_TO_SEE_RESULTS,
  NULL,
} from '@common/constants/defaults';
import {
  questionMultiDropDownOptionColumns,
  questionOptionColumns,
} from '@/utils/tableColumns';
import { updatePageAndRefresh } from '@common/helpers/defaults';
import { useServerToast, useErrorToast } from '@/utils/serverError';
import { useTableControls } from '@/utils/useTableControls';

// Icons
import { EditIcon, DeleteIcon } from '@/images/table';
import FiberSmartRecordIcon from '@mui/icons-material/FiberSmartRecord';

// API
import { useApiQueries } from '@/api';

const Table = ({
  questionDetails,
  questionId,
  loading,
  filtersFlag,
  currentPage,
  currentLimit,
  optionsList,
  sortingData,
  paginate,
  refresh,
  setLoading,
  setQuestionOptionsListActions,
}: any) => {
  const { deleteQuery } = useApiQueries();
  const serverErrorToast = useServerToast();
  const successToast = useErrorToast('success');

  const [recordId, setRecordId] = useState<object | null | any>(NULL);
  const [deleteConfirmationModal, setDeleteConfirmationModal] = useState(false);

  const { page, order, orderBy, handleSort, handlePageChange } =
    useTableControls({
      currentPage,
      currentLimit,
      sortingData,
      totalCount: paginate?.total,
      refresh,
      basePath: `/hra/questions/options/${questionId}`,
    });

  const deleteRecord = async () => {
    setLoading(true);
    setDeleteConfirmationModal(!deleteConfirmationModal);
    try {
      const response: any = await deleteQuery(
        '/health-assessment/options/delete',
        recordId
      );
      if (response?.data?.success) {
        successToast('Option has been deleted successfully.');
        setRecordId(NULL);
        return updatePageAndRefresh(
          currentPage,
          optionsList,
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

  const columns =
    questionDetails?.type === 3
      ? questionMultiDropDownOptionColumns
      : questionOptionColumns;

  return (
    <Box>
      <DeleteConfirmation
        openModal={deleteConfirmationModal}
        toggle={() => setDeleteConfirmationModal(!deleteConfirmationModal)}
        deleteRecord={deleteRecord}
        setRecordId={setRecordId}
        title='option'
      />
      <TableContainer
        page={page}
        paginate={paginate}
        handlePageChange={handlePageChange}
      >
        <TableHead>
          <TableRow>
            {_map(columns, (column: any, index: number) => (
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
              columnNum={_size(columns)}
              rowsNum={_size(optionsList) || 5}
            />
          ) : _size(optionsList) === 0 ? (
            <TableRow>
              <TableCell colSpan={_size(columns)} align='center'>
                {filtersFlag ? DATA_NOT_FOUND : START_SEARCHING_TO_SEE_RESULTS}
              </TableCell>
            </TableRow>
          ) : (
            _map(optionsList, (list: any, index: any) => (
              <TableRow key={index}>
                <TableCell>
                  {list?.parent_id ? (
                    <Stack direction='row' alignItems='flex-start' spacing={1}>
                      <Tooltip
                        id='common-tooltip'
                        placement='top'
                        title={
                          <Box>
                            <Typography
                              variant='caption'
                              fontWeight={600}
                              color='var(--color-button-background-alt)'
                            >
                              Parent
                            </Typography>{' '}
                            : {list?.parent?.option_title}
                          </Box>
                        }
                      >
                        <FiberSmartRecordIcon fontSize='small' />
                      </Tooltip>
                      <Box>{list.option_title}</Box>
                    </Stack>
                  ) : (
                    list.option_title
                  )}
                </TableCell>
                <TableCell align='center'>{list?.algo_value}</TableCell>
                {questionDetails?.type === 3 && (
                  <TableCell>
                    {list?.type === 0 ? 'Dropdown No. 1' : 'Dropdown No. 2'}
                  </TableCell>
                )}
                <TableCell>
                  <Stack direction='row' alignItems='center' spacing={1.3}>
                    <ActionButton
                      path={`/hra/questions/options/${questionId}/add/${list?.id}`}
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
