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
import Button from '@/components/Button';
import Switch from '@/components/Switch';
import Chip from '@/components/Chip';
import TableContainer from '@/components/Table';
import TableRowsSkeleton from '@/components/Skeleton/tableRowsSkeleton';
import ActionButton from '@/components/Table/actionButton';
import ChangeStatusModal from '@/components/Modal/changeStatusModal';
import DeleteConfirmation from '@/components/Modal/deleteConfirmation';
import RemoveUsersModal from './removeUsersModal';
import ViewOrganizationsModal from './viewOrganizationsModal';

// Utils
import {
  BUTTON_TYPE,
  BUTTON_VARIANT_TYPE,
  EMPTY_FIELD,
  DATA_NOT_FOUND,
  START_SEARCHING_TO_SEE_RESULTS,
  NULL,
} from '@common/constants/defaults';
import { eventListColumns } from '@/utils/tableColumns';
import { modulesAccess } from '@/utils/allowRoles';
import {
  updatePageAndRefresh,
  showCommaSeparatorValues,
} from '@common/helpers/defaults';
import { useServerToast, useErrorToast } from '@/utils/serverError';
import { useTableControls } from '@/utils/useTableControls';

// Icons
import { EditIcon, DeleteIcon, CopyIcon } from '@/images/table';

// API
import { useApiQueries } from '@/api';

const Table = ({
  categoryId,
  userRole,
  isGlobalCoach,
  loading,
  filtersFlag,
  currentPage,
  currentLimit,
  eventsList,
  sortingData,
  paginate,
  refresh,
  setLoading,
  changeUsersUnregistered,
  setEventsListActions,
}: any) => {
  const { deleteQuery, addUpdateQuery } = useApiQueries();
  const router = useRouter();
  const serverErrorToast = useServerToast();
  const successToast = useErrorToast('success');

  const {
    events: {
      eventList: { copy },
    },
  } = modulesAccess;

  const [recordId, setRecordId] = useState<object | null | any>(NULL);
  const [changeStatusModal, setChangeStatusModal] = useState(false);
  const [deleteConfirmationModal, setDeleteConfirmationModal] = useState(false);
  const [removeUsersModal, setRemoveUsersModal] = useState(false);
  const [viewOrganizationsModal, setViewOrganizationsModal] = useState(false);

  const { page, order, orderBy, handleSort, handlePageChange } =
    useTableControls({
      currentPage,
      currentLimit,
      sortingData,
      totalCount: paginate?.total,
      refresh,
      basePath: categoryId
        ? `/events/event-list/${categoryId}`
        : '/events/event-list',
    });

  const deleteRecord = async () => {
    setLoading(true);
    setDeleteConfirmationModal(!deleteConfirmationModal);
    try {
      const response: any = await deleteQuery('/events/event/delete', recordId);
      if (response?.data?.success) {
        successToast('Event has been deleted successfully.');
        setRecordId(NULL);
        return updatePageAndRefresh(
          currentPage,
          eventsList,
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
    setEventsListActions({
      actionName: 'update',
      id: recordId?.id,
      fieldName: 'status',
      newValues: recordId?.status,
    });
    try {
      const response: any = await addUpdateQuery(
        '/events/event/update',
        recordId,
        'put'
      );
      if (response?.data?.success) {
        successToast(
          `Event is ${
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
        title='event'
      />
      <DeleteConfirmation
        openModal={deleteConfirmationModal}
        toggle={() => setDeleteConfirmationModal(!deleteConfirmationModal)}
        deleteRecord={deleteRecord}
        setRecordId={setRecordId}
        title='event'
      />
      <RemoveUsersModal
        openModal={removeUsersModal}
        toggle={() => setRemoveUsersModal(!removeUsersModal)}
        recordId={recordId}
        setRecordId={setRecordId}
        changeUsersUnregistered={changeUsersUnregistered}
      />
      <ViewOrganizationsModal
        openModal={viewOrganizationsModal}
        toggle={() => setViewOrganizationsModal(!viewOrganizationsModal)}
        recordId={recordId}
        setRecordId={setRecordId}
      />
      <TableContainer
        page={page}
        paginate={paginate}
        handlePageChange={handlePageChange}
      >
        <TableHead>
          <TableRow>
            {_map(eventListColumns, (column: any, index: number) => {
              const authorized = _includes(column?.authorized, userRole);
              return (
                authorized && (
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
                )
              );
            })}
          </TableRow>
        </TableHead>
        <TableBody>
          {loading ? (
            <TableRowsSkeleton
              columnNum={isGlobalCoach ? 7 : 6}
              rowsNum={_size(eventsList) || 5}
            />
          ) : _size(eventsList) === 0 ? (
            <TableRow>
              <TableCell colSpan={isGlobalCoach ? 7 : 6} align='center'>
                {filtersFlag ? DATA_NOT_FOUND : START_SEARCHING_TO_SEE_RESULTS}
              </TableCell>
            </TableRow>
          ) : (
            _map(eventsList, (list: any, index: any) => (
              <TableRow key={index}>
                <TableCell>
                  {list?.is_global === 1 ? (
                    <Typography color='var(--color-table-body-text)'>
                      Global
                      <Typography
                        variant='caption'
                        color='var(--color-table-body-text)'
                        marginLeft={1}
                        onClick={() => {
                          setViewOrganizationsModal(!viewOrganizationsModal);
                          setRecordId({
                            id: list?.id,
                          });
                        }}
                        sx={{
                          textDecoration: 'underline',
                          cursor: 'pointer',
                        }}
                      >
                        (View Assigned Org)
                      </Typography>
                    </Typography>
                  ) : list?.organization_id === 0 ? (
                    showCommaSeparatorValues(list?.companies, 'company_name') ||
                    EMPTY_FIELD
                  ) : (
                    list?.company?.company_name || EMPTY_FIELD
                  )}
                </TableCell>
                <TableCell>
                  {list?.is_category === 1
                    ? list?.category_name
                    : list?.event_name || EMPTY_FIELD}
                </TableCell>
                <TableCell align='center'>
                  {list?.is_category !== 1 ? (
                    <Chip
                      label={list?.booking_count}
                      onClick={() => {
                        if (list?.booking_count > 0) {
                          setRecordId({
                            id: list?.id,
                            c_companies_id: list?.c_companies_id,
                          });
                          setRemoveUsersModal(!removeUsersModal);
                        }
                      }}
                    />
                  ) : (
                    EMPTY_FIELD
                  )}
                </TableCell>
                <TableCell align='center'>
                  {list?.is_category !== 1 &&
                  !_includes([1, 2, 3], list?.event_type) ? (
                    <Typography
                      fontSize={{ lg: 14, xl: 16 }}
                      color='var(--color-button-background-alt)'
                      className='cursor-pointer user-select text-decoration'
                      textAlign='center'
                      whiteSpace='nowrap'
                      onClick={() =>
                        router.push(
                          _size(list?.slot) > 0
                            ? `/events/event-list/${list?.id}/view-time-slot`
                            : `/events/event-list/${list?.id}/view-time-slot/add`
                        )
                      }
                    >
                      {_size(list?.slot) > 0
                        ? 'View Timeslots'
                        : 'Add Timeslots'}
                    </Typography>
                  ) : list?.is_category === 1 ? (
                    <Stack
                      direction='row'
                      justifyContent='center'
                      alignItems='center'
                    >
                      <Button
                        type={BUTTON_TYPE.SUBMIT}
                        variant={BUTTON_VARIANT_TYPE.CONTAINED}
                        text='View More Events'
                        backgroundColor='var(--color-button-background-alt)'
                        borderColor='var(--color-button-background-alt)'
                        onClick={() =>
                          router.push(`/events/event-list/${list?.id}`)
                        }
                        width={150}
                      />
                    </Stack>
                  ) : (
                    EMPTY_FIELD
                  )}
                </TableCell>
                {isGlobalCoach && (
                  <TableCell align='center'>
                    {list?.is_category !== 1 ? (
                      <Stack
                        direction='row'
                        justifyContent='center'
                        alignItems='center'
                      >
                        <ActionButton
                          icon={<DeleteIcon />}
                          title='Delete'
                          onClick={() => {
                            setRecordId({
                              id: list?.id,
                              c_companies_id: list?.c_companies_id,
                            });
                            setDeleteConfirmationModal(
                              !deleteConfirmationModal
                            );
                          }}
                        />
                      </Stack>
                    ) : (
                      EMPTY_FIELD
                    )}
                  </TableCell>
                )}
                <TableCell align='center'>
                  {list?.is_category !== 1 ? (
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
                  {list?.is_category !== 1 ? (
                    <Stack direction='row' alignItems='center' spacing={1.3}>
                      <ActionButton
                        path={`/events/event-list/add/${list?.id}`}
                        icon={<EditIcon />}
                        title='Edit'
                      />
                      <ActionButton
                        icon={<DeleteIcon />}
                        title='Delete'
                        onClick={() => {
                          setRecordId({
                            id: list?.id,
                            c_companies_id: list?.c_companies_id,
                          });
                          setDeleteConfirmationModal(!deleteConfirmationModal);
                        }}
                      />
                      {_includes(copy, userRole) && (
                        <ActionButton
                          path={`/events/event-list/add/${list?.id}?isCopy=1`}
                          icon={<CopyIcon />}
                          title='Copy'
                        />
                      )}
                    </Stack>
                  ) : (
                    <ActionButton
                      icon={<DeleteIcon />}
                      title='Delete'
                      onClick={() => {
                        setRecordId({
                          id: list?.id,
                          c_companies_id: list?.c_companies_id,
                        });
                        setDeleteConfirmationModal(!deleteConfirmationModal);
                      }}
                    />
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
