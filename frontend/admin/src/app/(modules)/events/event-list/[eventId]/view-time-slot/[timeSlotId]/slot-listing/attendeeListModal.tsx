// Libraries
import { useState, useEffect } from 'react';
import { useFormik } from 'formik';
import TableBody from '@mui/material/TableBody';
import TableCell from '@mui/material/TableCell';
import TableHead from '@mui/material/TableHead';
import TableRow from '@mui/material/TableRow';
import Typography from '@mui/material/Typography';
import Box from '@mui/material/Box';
import Stack from '@mui/material/Stack';
import _map from 'lodash/map';
import _size from 'lodash/size';
import _filter from 'lodash/filter';
import _assign from 'lodash/assign';

// Common Components
import { Form } from '@/styles/common';
import Modal from '@/components/Modal';
import Input from '@/components/Input';
import ActionButton from '@/components/Table/actionButton';
import TableContainer from '@/components/Table';
import TableRowsSkeleton from '@/components/Skeleton/tableRowsSkeleton';
import ChangeStatusModal from '@/components/Modal/changeStatusModal';

// Utils
import {
  DATA_NOT_FOUND,
  EMPTY_ARRAY,
  EMPTY_STRING,
  NULL,
} from '@common/constants/defaults';
import { useServerToast, useErrorToast } from '@/utils/serverError';
import { slotAttendeeListingColumns } from '@/utils/tableColumns';
import { customSearchByKeyPath } from '@common/helpers/defaults';

// API
import { useApiQueries } from '@/api';

// Icons
import { CheckBoxIcon, CancelBoxIcon } from '@/images/table';

const AttendeeListModal = ({
  openModal,
  toggle,
  recordId,
  setRecordId,
}: any) => {
  const { getOneQuery, addUpdateQuery } = useApiQueries();

  const serverErrorToast = useServerToast();
  const successToast = useErrorToast('success');

  const [changeStatusId, setChangeStatusId] = useState<object | null | any>(
    NULL
  );
  const [changeStatusModal, setChangeStatusModal] = useState(false);

  const [tableLoading, setTableLoading] = useState(false);
  const [currentSlotId, setSlotId] = useState(NULL);
  const [attendeesList, setAttendeesList] = useState<any>(EMPTY_ARRAY);
  const [initialValues] = useState<any>({
    search: EMPTY_STRING,
  });

  const refresh = async () => {
    setTableLoading(true);
    try {
      const response: any = await getOneQuery('/events/event/attendee-list', {
        event_id: recordId?.eventId,
        slot_id: recordId?.slotId,
      });
      if (response?.data?.success) {
        setAttendeesList(response?.data?.data);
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
    if (openModal && recordId?.slotId !== currentSlotId) {
      setAttendeesList(EMPTY_ARRAY);
      setSlotId(recordId?.slotId);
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

  const changeStatus = async () => {
    setChangeStatusModal(!changeStatusModal);
    const updatedData = _map(attendeesList, (item) =>
      item.id === changeStatusId?.id
        ? _assign({}, item, { ev_attend_status: changeStatusId?.status })
        : item
    );
    setAttendeesList(updatedData);
    try {
      const response: any = await addUpdateQuery(
        '/events/event/mark-attendance',
        changeStatusId
      );
      if (response?.data?.success) {
        successToast(
          `Attendance has been ${
            changeStatusId?.status === 1 ? 'approved' : 'declined'
          } successfully.`
        );
        return setChangeStatusId(NULL);
      }
      setChangeStatusId(NULL);
      serverErrorToast(response);
    } catch (error) {
      setChangeStatusId(NULL);
      return serverErrorToast(error);
    }
  };

  const filteredList = customSearchByKeyPath(
    attendeesList,
    formik?.values?.search,
    'user.full_name'
  );

  return (
    <Modal
      open={openModal}
      width={800}
      onClose={closeModel}
      title='Attendee List'
      hideButtons
      showCloseIcon
      content={
        <Box>
          <ChangeStatusModal
            openModal={changeStatusModal}
            toggle={() => setChangeStatusModal(!changeStatusModal)}
            changeStatus={changeStatus}
            setRecordId={setChangeStatusId}
            customTitle={`Are you sure that you want to  ${
              changeStatusId?.status === 1 ? 'approve' : 'decline'
            } this attendance?`}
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
                  {_map(
                    slotAttendeeListingColumns,
                    (column: any, index: number) => (
                      <TableCell
                        key={index}
                        align={column?.align}
                        width={column?.width}
                      >
                        {column.title}
                      </TableCell>
                    )
                  )}
                </TableRow>
              </TableHead>
              <TableBody>
                {tableLoading ? (
                  <TableRowsSkeleton
                    columnNum={_size(slotAttendeeListingColumns)}
                    rowsNum={_size(filteredList) || 3}
                  />
                ) : _size(filteredList) === 0 ? (
                  <TableRow>
                    <TableCell
                      colSpan={_size(slotAttendeeListingColumns)}
                      align='center'
                    >
                      {DATA_NOT_FOUND}
                    </TableCell>
                  </TableRow>
                ) : (
                  _map(filteredList, (list: any, index: any) => (
                    <TableRow key={index}>
                      <TableCell>{list?.user?.full_name}</TableCell>
                      <TableCell>
                        {list?.ev_attend_status === 1 ? (
                          <Typography
                            fontSize={{ lg: 14, xl: 16 }}
                            color='var(--color-text-success)'
                          >
                            Attended
                          </Typography>
                        ) : (
                          <Typography
                            fontSize={{ lg: 14, xl: 16 }}
                            color='var(--color-text-error)'
                          >
                            Not Attended
                          </Typography>
                        )}
                      </TableCell>
                      <TableCell>
                        <Stack
                          direction='row'
                          alignItems='center'
                          spacing={1.3}
                        >
                          {list?.ev_attend_status === 0 ? (
                            <ActionButton
                              icon={<CheckBoxIcon />}
                              title='Attended'
                              onClick={() => {
                                setChangeStatusId({
                                  id: list?.id,
                                  status: 1,
                                });
                                setChangeStatusModal(!changeStatusModal);
                              }}
                            />
                          ) : (
                            <ActionButton
                              icon={<CancelBoxIcon />}
                              title='Not Attended'
                              onClick={() => {
                                setChangeStatusId({
                                  id: list?.id,
                                  status: 0,
                                });
                                setChangeStatusModal(!changeStatusModal);
                              }}
                            />
                          )}
                        </Stack>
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

export default AttendeeListModal;
