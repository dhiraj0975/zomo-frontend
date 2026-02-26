// Libraries
import * as Yup from 'yup';
import { useRef, useState, useEffect } from 'react';
import { useFormik } from 'formik';
import TableBody from '@mui/material/TableBody';
import TableCell from '@mui/material/TableCell';
import TableHead from '@mui/material/TableHead';
import TableRow from '@mui/material/TableRow';
import _map from 'lodash/map';
import _size from 'lodash/size';
import _join from 'lodash/join';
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

const AssignDataManagerModal = ({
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
  const [usersList, setUsersList] = useState<any>(EMPTY_ARRAY);
  const [dataManagersList, setDataManagersList] = useState<any>(EMPTY_ARRAY);
  const [initialValues] = useState<any>({
    dataManager: NULL,
  });

  const getDataManagersList = async () => {
    setTableLoading(true);
    try {
      const response: any = await getListQuery(
        '/health-checkup/data-managers/list',
        {
          org_id: recordId?.id,
        }
      );
      if (response?.data?.success) {
        setDataManagersList(response?.data?.data || EMPTY_ARRAY);
        return setTableLoading(false);
      }
      setTableLoading(false);
      serverErrorToast(response);
    } catch (error) {
      setTableLoading(false);
      return serverErrorToast(error);
    }
  };

  const getUsersList = async () => {
    setUsersListLoading(true);
    try {
      const response: any = await getListQuery('/user/list', {
        role_id: [ROLE.DATA_MANAGER],
      });
      if (response?.data?.success) {
        setUsersList(
          _map(response?.data?.data, ({ full_name, id }) => ({ full_name, id }))
        );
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
      getDataManagersList();
    }
  }, [openModal]);

  const closeModel = () => {
    formik.resetForm();
    setRecordId(NULL);
    toggle();
  };

  const validationSchema = Yup.object().shape({
    dataManager: Yup.object().required('Data manager is required.'),
  });

  const formik = useFormik({
    initialValues,
    validationSchema,
    onSubmit: async (values) => {
      setLoading(true);
      try {
        const response: any = await addUpdateQuery(
          '/health-checkup/data-managers/update',
          {
            org_id: recordId?.id,
            user_id: values?.dataManager?.id,
          },
          'put'
        );
        if (response?.data?.success) {
          successToast('Data Manager has been saved successfully.');
          formik.resetForm();
          getDataManagersList();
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
    setDataManagersList(
      _filter(dataManagersList, (list: any) => list?.id !== deleteRecordId?.id)
    );
    try {
      const response: any = await deleteQuery(
        '/health-checkup/data-managers/delete',
        deleteRecordId
      );
      if (response?.data?.success) {
        formik.resetForm();
        setDeleteRecordId(NULL);
        return successToast('Data Manager has been deleted successfully.');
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
      title='Assign Data Manager'
      yesButtonText='Save'
      yesButtonLoading={loading}
      content={
        <Form onSubmit={formik.handleSubmit} noValidate>
          <DeleteConfirmation
            openModal={deleteConfirmationModal}
            toggle={() => setDeleteConfirmationModal(!deleteConfirmationModal)}
            deleteRecord={deleteRecord}
            setRecordId={setDeleteRecordId}
            title='data manager'
          />
          <SelectBox
            list={usersList}
            formik={formik}
            name='dataManager'
            label='Data Manager'
            placeHolder='-Select Data Manager-'
            onDropdownOpen={getUsersList}
            optionKey='full_name'
            loading={usersListLoading}
            marginBottom={15}
            required
          />
          {_size(dataManagersList) > 0 && (
            <TableContainer marginTop={15}>
              <TableHead>
                <TableRow>
                  <TableCell width='90%'>Assigned Data Manager Name</TableCell>
                  <TableCell width='10%'>Action</TableCell>
                </TableRow>
              </TableHead>
              <TableBody>
                {tableLoading ? (
                  <TableRowsSkeleton
                    columnNum={2}
                    rowsNum={_size(dataManagersList) || 2}
                  />
                ) : (
                  _map(
                    dataManagersList,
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
          {!loading && (
            <button ref={buttonRef} type='submit' className='hide' />
          )}
        </Form>
      }
    />
  );
};

export default AssignDataManagerModal;
