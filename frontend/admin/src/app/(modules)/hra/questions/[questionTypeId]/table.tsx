// Libraries
import { useState } from 'react';
import TableBody from '@mui/material/TableBody';
import TableCell from '@mui/material/TableCell';
import TableHead from '@mui/material/TableHead';
import TableRow from '@mui/material/TableRow';
import TableSortLabel from '@mui/material/TableSortLabel';
import Tooltip from '@mui/material/Tooltip';
import Typography from '@mui/material/Typography';
import Box from '@mui/material/Box';
import Stack from '@mui/material/Stack';
import _map from 'lodash/map';
import _size from 'lodash/size';
import _filter from 'lodash/filter';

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
import { questionColumns } from '@/utils/tableColumns';
import { updatePageAndRefresh } from '@common/helpers/defaults';
import {
  hraQuestionTypeList,
  hraQuestionShowToList,
} from '@common/mocks/hraAndEha';
import { useServerToast, useErrorToast } from '@/utils/serverError';
import { useTableControls } from '@/utils/useTableControls';

// Icons
import { EditIcon, DeleteIcon, SortIcon } from '@/images/table';
import FiberSmartRecordIcon from '@mui/icons-material/FiberSmartRecord';

// API
import { useApiQueries } from '@/api';

const Table = ({
  questionTypeId,
  loading,
  filtersFlag,
  currentPage,
  currentLimit,
  questionsList,
  sortingData,
  paginate,
  refresh,
  setLoading,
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
      basePath: `/hra/questions/${questionTypeId}`,
    });

  const deleteRecord = async () => {
    setLoading(true);
    setDeleteConfirmationModal(!deleteConfirmationModal);
    try {
      const response: any = await deleteQuery(
        '/health-assessment/questions/delete',
        recordId
      );
      if (response?.data?.success) {
        successToast('Question has been deleted successfully.');
        setRecordId(NULL);
        return updatePageAndRefresh(
          currentPage,
          questionsList,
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
        title='question'
      />
      <TableContainer
        page={page}
        paginate={paginate}
        handlePageChange={handlePageChange}
      >
        <TableHead>
          <TableRow>
            {_map(questionColumns, (column: any, index: number) => (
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
              columnNum={_size(questionColumns)}
              rowsNum={_size(questionsList) || 5}
            />
          ) : _size(questionsList) === 0 ? (
            <TableRow>
              <TableCell colSpan={_size(questionColumns)} align='center'>
                {filtersFlag ? DATA_NOT_FOUND : START_SEARCHING_TO_SEE_RESULTS}
              </TableCell>
            </TableRow>
          ) : (
            _map(questionsList, (list: any, index: any) => (
              <TableRow key={index}>
                <TableCell>{list?.sr_no}</TableCell>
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
                            : {list?.parent?.question_title}
                          </Box>
                        }
                      >
                        <FiberSmartRecordIcon fontSize='small' />
                      </Tooltip>
                      <Box>{list.question_title}</Box>
                    </Stack>
                  ) : (
                    list.question_title
                  )}
                </TableCell>
                <TableCell>{hraQuestionTypeList[list.type]?.name}</TableCell>
                <TableCell>{hraQuestionShowToList[list.show]?.name}</TableCell>
                <TableCell>
                  <Stack
                    direction='row'
                    justifyContent='center'
                    alignItems='center'
                    spacing={1.3}
                  >
                    <ActionButton
                      path={`/hra/questions/options/${list?.id}`}
                      icon={<SortIcon />}
                      title='Options'
                    />
                  </Stack>
                </TableCell>
                <TableCell>
                  <Stack direction='row' alignItems='center' spacing={1.3}>
                    <ActionButton
                      path={`/hra/questions/${questionTypeId}/add/${list?.id}`}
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
