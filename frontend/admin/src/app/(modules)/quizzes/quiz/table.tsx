// Libraries
import { useState, Fragment } from 'react';
import { useRouter } from 'next/navigation';
import Collapse from '@mui/material/Collapse';
import TableBody from '@mui/material/TableBody';
import TableCell from '@mui/material/TableCell';
import TableHead from '@mui/material/TableHead';
import TableRow from '@mui/material/TableRow';
import TableSortLabel from '@mui/material/TableSortLabel';
import Typography from '@mui/material/Typography';
import Box from '@mui/material/Box';
import Stack from '@mui/material/Stack';
import clsx from 'clsx';
import _map from 'lodash/map';
import _size from 'lodash/size';

// Common Components
import Switch from '@/components/Switch';
import TableContainer from '@/components/Table';
import TableRowsSkeleton from '@/components/Skeleton/tableRowsSkeleton';
import ActionButton from '@/components/Table/actionButton';
import ChangeStatusModal from '@/components/Modal/changeStatusModal';
import DeleteConfirmation from '@/components/Modal/deleteConfirmation';

// Utils
import {
  DATA_NOT_FOUND,
  START_SEARCHING_TO_SEE_RESULTS,
  NULL,
} from '@common/constants/defaults';
import { TableTabStyled } from '@/styles/common';
import { quizListColumns } from '@/utils/tableColumns';
import { updatePageAndRefresh } from '@common/helpers/defaults';
import { useServerToast, useErrorToast } from '@/utils/serverError';
import { useTableControls } from '@/utils/useTableControls';

// Icons
import {
  PreviewIcon,
  EditIcon,
  DeleteIcon,
  DownIcon,
  UpIcon,
} from '@/images/table';
import {
  QuestionsIcon,
  ViewQuestionsIcon,
  ViewIcon,
  AddIcon,
} from '@/images/table';

// API
import { useApiQueries } from '@/api';

const quizTabList = (quizId: number) => [
  {
    id: 1,
    icon: <QuestionsIcon />,
    name: 'Add Questions',
    pathname: `/quizzes/quiz/${quizId}/view-questions`,
  },
  {
    id: 2,
    icon: <ViewQuestionsIcon />,
    name: 'View Questions',
    pathname: `/quizzes/quiz/${quizId}/view-questions`,
  },
  {
    id: 3,
    icon: <AddIcon />,
    name: 'Add Sections',
    pathname: `/quizzes/quiz/${quizId}/view-sections`,
  },
  {
    id: 4,
    icon: <ViewIcon />,
    name: 'View Sections',
    pathname: `/quizzes/quiz/${quizId}/view-sections`,
  },
];

const Table = ({
  loading,
  filtersFlag,
  currentPage,
  currentLimit,
  quizzesList,
  sortingData,
  paginate,
  refresh,
  setLoading,
  setQuizzesListActions,
}: any) => {
  const { deleteQuery, addUpdateQuery } = useApiQueries();
  const router = useRouter();
  const serverErrorToast = useServerToast();
  const successToast = useErrorToast('success');

  const [openCollapsibleRow, setOpenCollapsibleRow] = useState(false);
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
      basePath: '/quizzes/quiz',
    });

  const deleteRecord = async () => {
    setLoading(true);
    setDeleteConfirmationModal(!deleteConfirmationModal);
    try {
      const response: any = await deleteQuery('/quiz/quizzes/delete', recordId);
      if (response?.data?.success) {
        successToast('Quiz has been deleted successfully.');
        setRecordId(NULL);
        return updatePageAndRefresh(
          currentPage,
          quizzesList,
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
    setQuizzesListActions({
      actionName: 'update',
      id: recordId?.id,
      fieldName: 'status',
      newValues: recordId?.status,
    });
    try {
      const response: any = await addUpdateQuery(
        '/quiz/quizzes/update',
        recordId,
        'put'
      );
      if (response?.data?.success) {
        successToast(
          `Quiz is ${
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

  const handleActions = (tabId: number, route: string) => {
    const isAddRoute = tabId === 1 || tabId === 3;
    return router.push(isAddRoute ? `${route}/add` : route);
  };

  return (
    <Box>
      <ChangeStatusModal
        openModal={changeStatusModal}
        toggle={() => setChangeStatusModal(!changeStatusModal)}
        changeStatus={changeStatus}
        setRecordId={setRecordId}
        title='quiz'
      />
      <DeleteConfirmation
        openModal={deleteConfirmationModal}
        toggle={() => setDeleteConfirmationModal(!deleteConfirmationModal)}
        deleteRecord={deleteRecord}
        setRecordId={setRecordId}
        title='quiz'
      />
      <TableContainer
        page={page}
        paginate={paginate}
        handlePageChange={handlePageChange}
      >
        <TableHead>
          <TableRow>
            {_map(quizListColumns, (column: any, index: number) => (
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
              columnNum={_size(quizListColumns)}
              rowsNum={_size(quizzesList) || 5}
            />
          ) : _size(quizzesList) === 0 ? (
            <TableRow>
              <TableCell colSpan={_size(quizListColumns)} align='center'>
                {filtersFlag ? DATA_NOT_FOUND : START_SEARCHING_TO_SEE_RESULTS}
              </TableCell>
            </TableRow>
          ) : (
            _map(quizzesList, (list: any, index: any) => {
              let backgroundColor =
                (index + 1) % 2 === 0
                  ? 'expand-table-bg-white'
                  : 'expand-table-bg-gray';
              return (
                <Fragment key={index}>
                  <TableRow className={clsx('cursor-pointer', backgroundColor)}>
                    <TableCell
                      onClick={() =>
                        setOpenCollapsibleRow(
                          openCollapsibleRow === list?.id ? false : list?.id
                        )
                      }
                    >
                      <Stack
                        direction='row'
                        alignItems='center'
                        flexWrap='wrap'
                        columnGap={6}
                        rowGap={2}
                        marginTop={1}
                        marginBottom={1.2}
                      >
                        <Box minWidth={300} maxWidth={300}>
                          <Typography
                            fontSize={{ lg: 14, xl: 16 }}
                            color='var(--color-table-body-text)'
                          >
                            {list?.quiz_name}
                          </Typography>
                        </Box>
                        <Box>
                          <Typography
                            fontSize={{ lg: 14, xl: 16 }}
                            color='var(--color-table-body-text)'
                          >
                            <Typography
                              variant='caption'
                              fontSize={{ lg: 14, xl: 16 }}
                              marginRight={0.375}
                            >
                              ID :
                            </Typography>
                            {list?.id}
                          </Typography>
                        </Box>
                      </Stack>
                      <Box>
                        <Typography
                          fontSize={{ lg: 14, xl: 16 }}
                          color='var(--color-table-body-text)'
                        >
                          <Typography
                            variant='caption'
                            fontSize={{ lg: 14, xl: 16 }}
                            marginRight={0.375}
                          >
                            Type :
                          </Typography>
                          {list?.quiz_type}
                        </Typography>
                      </Box>
                    </TableCell>
                    <TableCell>
                      <Stack direction='row' alignItems='center' spacing={1.3}>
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
                        <ActionButton
                          path={`/quizzes/quiz/add/${list?.id}`}
                          icon={<EditIcon />}
                          title='Edit'
                        />
                        <ActionButton
                          icon={<DeleteIcon />}
                          title='Delete'
                          onClick={() => {
                            setRecordId({
                              id: list?.id,
                              cat_id: list?.cat_id,
                            });
                            setDeleteConfirmationModal(
                              !deleteConfirmationModal
                            );
                          }}
                        />
                        <ActionButton
                          path={`/quizzes/quiz/${list?.id}/preview`}
                          icon={<PreviewIcon />}
                          title='Preview'
                        />
                      </Stack>
                    </TableCell>
                    <TableCell>
                      <ActionButton
                        icon={
                          list?.id === openCollapsibleRow ? (
                            <UpIcon />
                          ) : (
                            <DownIcon />
                          )
                        }
                        title={
                          list?.id === openCollapsibleRow
                            ? 'Collapse'
                            : 'Expand'
                        }
                        onClick={() =>
                          setOpenCollapsibleRow(
                            openCollapsibleRow === list?.id ? false : list?.id
                          )
                        }
                      />
                    </TableCell>
                  </TableRow>
                  <TableRow className={clsx(backgroundColor)}>
                    <TableCell className='expand-table-padding' colSpan={1}>
                      <Collapse
                        in={list?.id === openCollapsibleRow}
                        timeout='auto'
                        unmountOnExit
                      >
                        <Box margin='0 0 20px 0'>
                          <Stack
                            direction='row'
                            alignItems='center'
                            flexWrap='wrap'
                            gap={1.3}
                          >
                            {_map(quizTabList(list?.id), (items, key) => {
                              return (
                                <TableTabStyled
                                  key={key}
                                  onClick={() =>
                                    handleActions(items?.id, items?.pathname)
                                  }
                                >
                                  {items?.icon}
                                  <Typography
                                    className='tab-name'
                                    color='var(--color-button-background-alt)'
                                    fontSize={14}
                                    marginLeft={1.25}
                                  >
                                    {items?.name}
                                  </Typography>
                                </TableTabStyled>
                              );
                            })}
                          </Stack>
                        </Box>
                      </Collapse>
                    </TableCell>
                    <TableCell className='expand-table-padding' colSpan={2} />
                  </TableRow>
                </Fragment>
              );
            })
          )}
        </TableBody>
      </TableContainer>
    </Box>
  );
};

export default Table;
