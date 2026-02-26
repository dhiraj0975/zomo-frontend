// Libraries
import * as Yup from 'yup';
import Box from '@mui/material/Box';
import { useRef, useState, useEffect } from 'react';
import { useFormik } from 'formik';
import TableBody from '@mui/material/TableBody';
import TableCell from '@mui/material/TableCell';
import TableHead from '@mui/material/TableHead';
import TableRow from '@mui/material/TableRow';
import _map from 'lodash/map';
import _size from 'lodash/size';
import _join from 'lodash/join';
import _groupBy from 'lodash/groupBy';
import _filter from 'lodash/filter';

// Common Components
import { Form } from '@/styles/common';
import Modal from '@/components/Modal';
import SelectBox from '@/components/SelectBox';
import ActionButton from '@/components/Table/actionButton';
import TableContainer from '@/components/Table';
import TableRowsSkeleton from '@/components/Skeleton/tableRowsSkeleton';
import DeleteConfirmation from '@/components/Modal/deleteConfirmation';

// Utils
import ROLE from '@common/constants/roles';
import { NULL, EMPTY_ARRAY } from '@common/constants/defaults';
import { useServerToast, useErrorToast } from '@/utils/serverError';

// API
import { useApiQueries } from '@/api';

// Icons
import { DeleteIcon } from '@/images/table';

const AssignBrokerModal = ({
  openModal,
  toggle,
  recordId,
  setRecordId,
}: any) => {
  const buttonRef: any = useRef(NULL);
  const serverErrorToast = useServerToast();
  const successToast = useErrorToast('success');

  const { addUpdateQuery, getListQuery, deleteQuery } = useApiQueries();

  const [deleteRecordId, setDeleteRecordId] = useState<object | null | any>(
    NULL
  );
  const [deleteConfirmationModal, setDeleteConfirmationModal] = useState(false);

  const [loading, setLoading] = useState(false);
  const [currentOrgId, setCurrentOrgId] = useState(NULL);
  const [usersListLoading, setUsersListLoading] = useState(false);
  const [tableLoading, setTableLoading] = useState(false);
  const [brokerAdminUsersList, setBrokerAdminUsersList] =
    useState<any>(EMPTY_ARRAY);
  const [brokerUsersList, setBrokerUsersList] = useState<any>(EMPTY_ARRAY);
  const [brokerAdminList, setBrokerAdminList] = useState<any>(EMPTY_ARRAY);
  const [brokerList, setBrokerList] = useState<any>(EMPTY_ARRAY);
  const [initialValues] = useState<any>({
    brokerAdmin: NULL,
    brokers: EMPTY_ARRAY,
  });

  const getBrokersList = async () => {
    setTableLoading(true);
    try {
      const response: any = await getListQuery('/broker/list', {
        org_id: recordId?.id,
      });
      if (response?.data?.success) {
        const brokers: any = _groupBy(response?.data?.data, 'is_global');
        if (brokers.hasOwnProperty('1')) {
          setBrokerAdminList(brokers[1] || EMPTY_ARRAY);
        } else {
          setBrokerAdminList(EMPTY_ARRAY);
        }
        if (brokers.hasOwnProperty('0')) {
          setBrokerList(brokers[0] || EMPTY_ARRAY);
        } else {
          setBrokerList(EMPTY_ARRAY);
        }
        return setTableLoading(false);
      }
      setTableLoading(false);
      serverErrorToast(response);
    } catch (error) {
      setTableLoading(false);
      return serverErrorToast(error);
    }
  };

  const getUsersList = async (roles: any) => {
    setUsersListLoading(true);
    try {
      const response: any = await getListQuery('/user/list', {
        role_id: roles,
      });
      if (response?.data?.success) {
        const usersList = _map(response?.data?.data, ({ full_name, id }) => ({
          full_name,
          id,
        }));
        if (recordId?.isBrokerAdmin) {
          setBrokerAdminUsersList(usersList);
        } else {
          setBrokerUsersList(usersList);
        }
        return setUsersListLoading(false);
      }
      setUsersListLoading(false);
      serverErrorToast(response);
    } catch (error) {
      setUsersListLoading(false);
      return serverErrorToast(error);
    }
  };

  useEffect(() => {
    if (openModal && recordId?.id !== currentOrgId) {
      setCurrentOrgId(recordId?.id);
      getBrokersList();
    }
  }, [openModal]);

  const closeModel = () => {
    formik.resetForm();
    setRecordId(NULL);
    toggle();
  };

  const validationSchemaBrokerAdmin = Yup.object().shape({
    brokerAdmin: Yup.object().required('Broker admin is required.'),
  });

  const validationSchemaBroker = Yup.object().shape({
    brokers: Yup.array()
      .required('Broker is required.')
      .min(1, 'Please select at least one broker.'),
  });

  const setUserId = (values: any) => {
    if (recordId?.isBrokerAdmin) {
      return { broker_admin_id: values?.brokerAdmin?.id };
    } else {
      const getUserId = _map(values?.brokers, 'id');
      return { user_id: _join(getUserId, ',') };
    }
  };

  const formik = useFormik({
    initialValues,
    validationSchema: recordId?.isBrokerAdmin
      ? validationSchemaBrokerAdmin
      : validationSchemaBroker,
    onSubmit: async (values) => {
      setLoading(true);
      try {
        const response: any = await addUpdateQuery(
          '/broker/update',
          {
            org_id: recordId?.id,
            ...setUserId(values),
          },
          'put'
        );
        if (response?.data?.success) {
          successToast(
            recordId?.isBrokerAdmin
              ? 'Broker admin has been saved successfully.'
              : 'Broker has been saved successfully.'
          );
          formik.resetForm();
          getBrokersList();
          setLoading(false);
          return;
        }
        setLoading(false);
        serverErrorToast(response);
      } catch (error) {
        setLoading(false);
        return serverErrorToast(error);
      }
    },
  });

  const deleteRecord = async () => {
    setDeleteConfirmationModal(!deleteConfirmationModal);
    if (recordId?.isBrokerAdmin) {
      setBrokerAdminList(
        _filter(brokerAdminList, (list: any) => list?.id !== deleteRecordId?.id)
      );
    } else {
      setBrokerList(
        _filter(brokerList, (list: any) => list?.id !== deleteRecordId?.id)
      );
    }
    try {
      const response: any = await deleteQuery('/broker/delete', deleteRecordId);
      if (response?.data?.success) {
        formik.resetForm();
        setDeleteRecordId(NULL);
        return successToast(
          recordId?.isBrokerAdmin
            ? 'Broker admin has been deleted successfully.'
            : 'Broker has been deleted successfully.'
        );
      }
      setDeleteRecordId(NULL);
      serverErrorToast(response);
    } catch (error) {
      setDeleteRecordId(NULL);
      return serverErrorToast(error);
    }
  };

  return (
    <Modal
      open={openModal}
      width={800}
      onClose={closeModel}
      onSave={() => buttonRef.current.click()}
      title={`Assign ${recordId?.isBrokerAdmin ? 'Broker Admin' : 'Broker'}`}
      yesButtonText='Save'
      yesButtonLoading={loading}
      content={
        <Form onSubmit={formik.handleSubmit} noValidate>
          <DeleteConfirmation
            openModal={deleteConfirmationModal}
            toggle={() => setDeleteConfirmationModal(!deleteConfirmationModal)}
            deleteRecord={deleteRecord}
            setRecordId={setDeleteRecordId}
            title={recordId?.isBrokerAdmin ? 'broker admin' : 'broker'}
          />
          {recordId?.isBrokerAdmin ? (
            <Box>
              <SelectBox
                list={brokerAdminUsersList}
                formik={formik}
                name='brokerAdmin'
                label='Broker Admin'
                placeHolder='-Select Broker Admin-'
                onDropdownOpen={() => getUsersList([ROLE.BROKER_ADMIN])}
                optionKey='full_name'
                loading={usersListLoading}
                marginBottom={15}
                required
              />
              {_size(brokerAdminList) > 0 && (
                <TableContainer marginTop={15}>
                  <TableHead>
                    <TableRow>
                      <TableCell width='90%'>
                        Assigned Broker Admin Name
                      </TableCell>
                      <TableCell width='10%'>Action</TableCell>
                    </TableRow>
                  </TableHead>
                  <TableBody>
                    {tableLoading ? (
                      <TableRowsSkeleton columnNum={2} rowsNum={1} />
                    ) : (
                      _map(
                        brokerAdminList,
                        (list: any, index: any) =>
                          list?.broker_admin && (
                            <TableRow key={index}>
                              <TableCell>
                                {list?.broker_admin?.full_name}
                              </TableCell>
                              <TableCell>
                                <ActionButton
                                  icon={<DeleteIcon />}
                                  title='Delete'
                                  onClick={() => {
                                    setDeleteRecordId({
                                      id: list?.id,
                                    });
                                    setDeleteConfirmationModal(
                                      !deleteConfirmationModal
                                    );
                                  }}
                                />
                              </TableCell>
                            </TableRow>
                          )
                      )
                    )}
                  </TableBody>
                </TableContainer>
              )}
            </Box>
          ) : (
            <Box>
              <SelectBox
                list={brokerUsersList}
                formik={formik}
                name='brokers'
                label='Brokers'
                placeHolder='-Select Brokers-'
                onDropdownOpen={() => getUsersList([ROLE.BROKER])}
                optionKey='full_name'
                loading={usersListLoading}
                marginBottom={15}
                multiple
                required
              />
              {_size(brokerList) > 0 && (
                <TableContainer marginTop={15}>
                  <TableHead>
                    <TableRow>
                      <TableCell width='90%'>Assigned Broker Name</TableCell>
                      <TableCell width='10%'>Action</TableCell>
                    </TableRow>
                  </TableHead>
                  <TableBody>
                    {tableLoading ? (
                      <TableRowsSkeleton
                        columnNum={2}
                        rowsNum={_size(brokerList) || 2}
                      />
                    ) : (
                      _map(
                        brokerList,
                        (list: any, index: any) =>
                          list?.user && (
                            <TableRow key={index}>
                              <TableCell>{list?.user?.full_name}</TableCell>
                              <TableCell>
                                <ActionButton
                                  icon={<DeleteIcon />}
                                  title='Delete'
                                  onClick={() => {
                                    setDeleteRecordId({
                                      id: list?.id,
                                    });
                                    setDeleteConfirmationModal(
                                      !deleteConfirmationModal
                                    );
                                  }}
                                />
                              </TableCell>
                            </TableRow>
                          )
                      )
                    )}
                  </TableBody>
                </TableContainer>
              )}
            </Box>
          )}
          {!loading && (
            <button ref={buttonRef} type='submit' className='hide' />
          )}
        </Form>
      }
    />
  );
};

export default AssignBrokerModal;
