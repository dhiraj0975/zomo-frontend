// Libraries
import { useState, useEffect } from 'react';
import { useFormik } from 'formik';
import TableBody from '@mui/material/TableBody';
import TableCell from '@mui/material/TableCell';
import TableHead from '@mui/material/TableHead';
import TableRow from '@mui/material/TableRow';
import Box from '@mui/material/Box';
import _map from 'lodash/map';
import _size from 'lodash/size';
import _filter from 'lodash/filter';

// Common Components
import { Form } from '@/styles/common';
import Modal from '@/components/Modal';
import Input from '@/components/Input';
import ActionButton from '@/components/Table/actionButton';
import TableContainer from '@/components/Table';
import TableRowsSkeleton from '@/components/Skeleton/tableRowsSkeleton';
import DeleteConfirmation from '@/components/Modal/deleteConfirmation';

// Utils
import {
  DATA_NOT_FOUND,
  EMPTY_ARRAY,
  EMPTY_STRING,
  NULL,
} from '@common/constants/defaults';
import { useServerToast, useErrorToast } from '@/utils/serverError';
import { customSearchByKeyPath } from '@common/helpers/defaults';
import { setDateFormat, setStartEndTimeFormat } from '@common/helpers/date';

// API
import { useApiQueries } from '@/api';

// Icons
import { DeleteIcon } from '@/images/table';

const RemoveUsersModal = ({
  openModal,
  toggle,
  recordId,
  setRecordId,
  changeUsersUnregistered,
}: any) => {
  const { getOneQuery, deleteQuery } = useApiQueries();

  const serverErrorToast = useServerToast();
  const successToast = useErrorToast('success');

  const [tableLoading, setTableLoading] = useState(false);
  const [currentEventId, setCurrentEventId] = useState(NULL);
  const [deleteRecordId, setDeleteRecordId] = useState<object | null | any>(
    NULL
  );
  const [deleteConfirmationModal, setDeleteConfirmationModal] = useState(false);
  const [usersList, setUsersList] = useState<any>(EMPTY_ARRAY);
  const [initialValues] = useState<any>({
    search: EMPTY_STRING,
  });

  const refresh = async () => {
    setTableLoading(true);
    try {
      const response: any = await getOneQuery('/events/event/get-one', {
        id: recordId?.id,
      });
      if (response?.data?.success) {
        setUsersList(response?.data?.data?.bookings);
        return setTableLoading(false);
      }
      setTableLoading(false);
      serverErrorToast(response);
    } catch (error) {
      setTableLoading(false);
      return serverErrorToast(error);
    }
  };

  useEffect(() => {
    if (openModal && recordId?.id !== currentEventId) {
      setUsersList(EMPTY_ARRAY);
      setCurrentEventId(recordId?.id);
      refresh();
    }
  }, [openModal]);

  const closeModel = () => {
    formik.resetForm();
    setRecordId(NULL);
    toggle();
  };

  const formik = useFormik({
    initialValues,
    onSubmit: async (values) => {},
  });

  const deleteRecord = async () => {
    setDeleteConfirmationModal(!deleteConfirmationModal);
    setUsersList(
      _filter(usersList, (list: any) => list?.id !== deleteRecordId?.id)
    );
    try {
      const response: any = await deleteQuery(
        '/events/user-booking-lists/delete',
        deleteRecordId
      );
      if (response?.data?.success) {
        setDeleteRecordId(NULL);
        changeUsersUnregistered(recordId?.id);
        return successToast('Users has been deleted successfully.');
      }
      setDeleteRecordId(NULL);
      serverErrorToast(response);
    } catch (error) {
      setDeleteRecordId(NULL);
      return serverErrorToast(error);
    }
  };

  const filteredList = customSearchByKeyPath(
    usersList,
    formik?.values?.search,
    'user.full_name'
  );

  return (
    <Modal
      open={openModal}
      width={850}
      onClose={closeModel}
      title='Removed Users'
      hideButtons
      showCloseIcon
      content={
        <Box>
          <DeleteConfirmation
            openModal={deleteConfirmationModal}
            toggle={() => setDeleteConfirmationModal(!deleteConfirmationModal)}
            deleteRecord={deleteRecord}
            setRecordId={setDeleteRecordId}
            title='user'
          />
          <Form onSubmit={formik.handleSubmit} noValidate>
            <Input
              formik={formik}
              type='text'
              name='search'
              placeHolder='Search'
              marginBottom={20}
            />
            <TableContainer marginTop={15}>
              <TableHead>
                <TableRow>
                  <TableCell width='20%'>Full Name</TableCell>
                  <TableCell width='30%'>Email</TableCell>
                  <TableCell width='30%'>Slot Time</TableCell>
                  <TableCell width='10%' align='center'>
                    Users Unregistered
                  </TableCell>
                  <TableCell width='10%'>Action</TableCell>
                </TableRow>
              </TableHead>
              <TableBody>
                {tableLoading ? (
                  <TableRowsSkeleton
                    columnNum={5}
                    rowsNum={_size(filteredList) || 3}
                  />
                ) : _size(filteredList) === 0 ? (
                  <TableRow>
                    <TableCell colSpan={5} align='center'>
                      {DATA_NOT_FOUND}
                    </TableCell>
                  </TableRow>
                ) : (
                  _map(filteredList, (list: any, index: any) => (
                    <TableRow key={index}>
                      <TableCell>{list?.user?.full_name}</TableCell>
                      <TableCell>{list?.user?.email}</TableCell>
                      <TableCell>
                        {!list?.slotTiming
                          ? 'Deleted'
                          : `${setDateFormat(
                              list?.slotTiming?.slotdate
                            )} ${setStartEndTimeFormat(
                              list?.slotTiming?.slotstarttime,
                              list?.slotTiming?.slotendtime
                            )}`}
                      </TableCell>
                      <TableCell align='center'>{list?.count}</TableCell>
                      <TableCell>
                        <ActionButton
                          icon={<DeleteIcon />}
                          title='Delete'
                          onClick={() => {
                            setDeleteRecordId({
                              id: list?.id,
                              ev_events_id: list?.ev_events_id,
                            });
                            setDeleteConfirmationModal(
                              !deleteConfirmationModal
                            );
                          }}
                        />
                      </TableCell>
                    </TableRow>
                  ))
                )}
              </TableBody>
            </TableContainer>
          </Form>
        </Box>
      }
    />
  );
};

export default RemoveUsersModal;
