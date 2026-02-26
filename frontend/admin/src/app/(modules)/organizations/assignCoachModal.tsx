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
import { EMPTY_ARRAY, NULL } from '@common/constants/defaults';
import { useServerToast, useErrorToast } from '@/utils/serverError';

// API
import { useApiQueries } from '@/api';

// Icons
import { DeleteIcon } from '@/images/table';

const AssignCoachModal = ({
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
  const [usersListLoading, setUsersListLoading] = useState(false);
  const [tableLoading, setTableLoading] = useState(false);
  const [globalCoachUsersList, setGlobalCoachUsersList] =
    useState<any>(EMPTY_ARRAY);
  const [coachUsersList, setCoachUsersList] = useState<any>(EMPTY_ARRAY);
  const [globalCoachList, setGlobalCoachList] = useState<any>(EMPTY_ARRAY);
  const [coachList, setCoachList] = useState<any>(EMPTY_ARRAY);
  const [initialValues] = useState<any>({
    globalCoach: NULL,
    coaches: EMPTY_ARRAY,
  });

  const getGlobalCoachesList = async () => {
    setTableLoading(true);
    try {
      const response: any = await getListQuery('/coach/coaches/list', {
        org_id: recordId?.id,
        global_coach: 1,
      });
      if (response?.data?.success) {
        setGlobalCoachList(response?.data?.data);
        return setTableLoading(false);
      }
      setTableLoading(false);
      serverErrorToast(response);
    } catch (error) {
      setTableLoading(false);
      return serverErrorToast(error);
    }
  };

  const getCoachesList = async () => {
    setTableLoading(true);
    try {
      const response: any = await getListQuery('/coach/coaches/list', {
        org_id: recordId?.id,
        coach: 1,
      });
      if (response?.data?.success) {
        setCoachList(response?.data?.data);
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
        org_id: recordId?.id,
        role_id: roles,
      });
      if (response?.data?.success) {
        const usersList = _map(response?.data?.data, ({ full_name, id }) => ({
          full_name,
          id,
        }));
        if (recordId?.isGlobalCoach) {
          setGlobalCoachUsersList(usersList);
        } else {
          setCoachUsersList(usersList);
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
    if (openModal) {
      if (recordId?.isGlobalCoach) {
        getGlobalCoachesList();
      } else {
        getCoachesList();
      }
    }
  }, [openModal]);

  const closeModel = () => {
    formik.resetForm();
    setRecordId(NULL);
    toggle();
  };

  const validationSchemaGlobalCoach = Yup.object().shape({
    globalCoach: Yup.object().required('Global coach is required.'),
  });

  const validationSchemaCoach = Yup.object().shape({
    coaches: Yup.array()
      .required('Coach is required.')
      .min(1, 'Please select at least one coach.'),
  });

  const setUserId = (values: any) => {
    if (recordId?.isGlobalCoach) {
      return { coach_manager_id: values?.globalCoach?.id };
    } else {
      const getUserId = _map(values?.coaches, 'id');
      return { user_id: _join(getUserId, ',') };
    }
  };

  const formik = useFormik({
    initialValues,
    validationSchema: recordId?.isGlobalCoach
      ? validationSchemaGlobalCoach
      : validationSchemaCoach,
    onSubmit: async (values) => {
      setLoading(true);
      try {
        const response: any = await addUpdateQuery(
          '/coach/coaches/update',
          {
            org_id: recordId?.id,
            ...setUserId(values),
          },
          'put'
        );
        if (response?.data?.success) {
          successToast(
            recordId?.isGlobalCoach
              ? 'Global coach has been saved successfully.'
              : 'Coach has been saved successfully.'
          );
          formik.resetForm();
          if (recordId?.isGlobalCoach) {
            getGlobalCoachesList();
          } else {
            getCoachesList();
          }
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
    if (recordId?.isGlobalCoach) {
      setGlobalCoachList(
        _filter(globalCoachList, (list: any) => list?.id !== deleteRecordId?.id)
      );
    } else {
      setCoachList(
        _filter(coachList, (list: any) => list?.id !== deleteRecordId?.id)
      );
    }
    try {
      const response: any = await deleteQuery(
        '/coach/coaches/delete',
        deleteRecordId
      );
      if (response?.data?.success) {
        formik.resetForm();
        setDeleteRecordId(NULL);
        return successToast(
          recordId?.isGlobalCoach
            ? 'Global coach has been deleted successfully.'
            : 'Coach has been deleted successfully.'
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
      title={`Assign ${recordId?.isGlobalCoach ? 'Global Coach' : 'Coach'}`}
      yesButtonText='Save'
      yesButtonLoading={loading}
      content={
        <Form onSubmit={formik.handleSubmit} noValidate>
          <DeleteConfirmation
            openModal={deleteConfirmationModal}
            toggle={() => setDeleteConfirmationModal(!deleteConfirmationModal)}
            deleteRecord={deleteRecord}
            setRecordId={setDeleteRecordId}
            title={recordId?.isGlobalCoach ? 'global coach' : 'coach'}
          />
          {recordId?.isGlobalCoach ? (
            <Box>
              <SelectBox
                list={globalCoachUsersList}
                formik={formik}
                name='globalCoach'
                label='Global Coach'
                placeHolder='-Select Global Coach-'
                onDropdownOpen={() => getUsersList([ROLE.GLOBAL_COACH])}
                optionKey='full_name'
                loading={usersListLoading}
                marginBottom={15}
                required
              />
              {_size(globalCoachList) > 0 && (
                <TableContainer marginTop={15}>
                  <TableHead>
                    <TableRow>
                      <TableCell width='90%'>
                        Assigned Global Coach Name
                      </TableCell>
                      <TableCell width='10%'>Action</TableCell>
                    </TableRow>
                  </TableHead>
                  <TableBody>
                    {tableLoading ? (
                      <TableRowsSkeleton columnNum={2} rowsNum={1} />
                    ) : (
                      _map(
                        globalCoachList,
                        (list: any, index: any) =>
                          list?.coach_manager && (
                            <TableRow key={index}>
                              <TableCell>
                                {list?.coach_manager?.full_name}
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
                list={coachUsersList}
                formik={formik}
                name='coaches'
                label='Coaches'
                placeHolder='-Select Coaches-'
                onDropdownOpen={() => getUsersList([ROLE.COACH])}
                optionKey='full_name'
                loading={usersListLoading}
                marginBottom={15}
                multiple
                required
              />
              {_size(coachList) > 0 && (
                <TableContainer marginTop={15}>
                  <TableHead>
                    <TableRow>
                      <TableCell width='90%'>Assigned Coach Name</TableCell>
                      <TableCell width='10%'>Action</TableCell>
                    </TableRow>
                  </TableHead>
                  <TableBody>
                    {tableLoading ? (
                      <TableRowsSkeleton
                        columnNum={2}
                        rowsNum={_size(coachList) || 2}
                      />
                    ) : (
                      _map(
                        coachList,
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

export default AssignCoachModal;
