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

// Common Components
import { Form } from '@/styles/common';
import Modal from '@/components/Modal';
import SelectBox from '@/components/SelectBox';
import ActionButton from '@/components/Table/actionButton';
import TableContainer from '@/components/Table';
import TableRowsSkeleton from '@/components/Skeleton/tableRowsSkeleton';
import DeleteConfirmation from '@/components/Modal/deleteConfirmation';

// Utils
import { EMPTY_ARRAY, LIMIT, NULL } from '@common/constants/defaults';
import { useServerToast, useErrorToast } from '@/utils/serverError';

// Redux
import { useDispatch, useSelector, RootState } from '@/redux/store';
import { setOrganizationsList } from '@/redux/slices/commonSlice';

// API
import { useApiQueries } from '@/api';

// Icons
import { DeleteIcon } from '@/images/table';

const ViewAndInviteModal = ({
  openModal,
  toggle,
  recordId,
  setRecordId,
}: any) => {
  const buttonRef: any = useRef(NULL);
  const serverErrorToast = useServerToast();
  const successToast = useErrorToast('success');

  const { getPaginationQuery, getListQuery, addUpdateQuery, deleteQuery } =
    useApiQueries();
  const dispatch = useDispatch();
  const { isLoading, organizationsList } = useSelector(
    (state: RootState) => state.commonReducer
  );

  const [deleteRecordId, setDeleteRecordId] = useState<object | null | any>(
    NULL
  );
  const [deleteConfirmationModal, setDeleteConfirmationModal] = useState(false);

  const [loading, setLoading] = useState(false);
  const [currentChallengeId, setCurrentChallengeId] = useState(NULL);
  const [tableLoading, setTableLoading] = useState(false);
  const [inviteOrganizationsList, setInviteOrganizationsList] =
    useState(EMPTY_ARRAY);
  const [paginate, setPaginate] = useState({
    page: 1,
    pages: 0,
    limit: LIMIT,
    total: 0,
  });
  const [initialValues] = useState<any>({
    organization: NULL,
  });

  const getInviteOrganizationsList = async (
    newPage: number,
    limit?: number
  ) => {
    setTableLoading(true);
    const paginateData = {
      page: newPage || 1,
      limit: limit || LIMIT,
      challenge_id: recordId?.id,
    };
    try {
      const response: any = await getPaginationQuery(
        '/challenge/org-invites/paginate',
        paginateData
      );
      setTableLoading(false);
      if (response?.data?.success) {
        const {
          data: {
            data: { list, page, pages, limit, total },
          },
        } = response;
        setPaginate({
          page,
          pages,
          limit,
          total,
        });
        setInviteOrganizationsList(list);
        return;
      }
      setInviteOrganizationsList(EMPTY_ARRAY);
      setPaginate({
        page: 1,
        pages: 0,
        limit: LIMIT,
        total: 0,
      });
      serverErrorToast(response);
    } catch (error) {
      setTableLoading(false);
      return serverErrorToast(error);
    }
  };

  useEffect(() => {
    if (openModal && recordId?.id !== currentChallengeId) {
      setCurrentChallengeId(recordId?.id);
      getInviteOrganizationsList(1);
    }
  }, [openModal]);

  const closeModel = () => {
    formik.resetForm();
    setRecordId(NULL);
    toggle();
  };

  const validationSchema = Yup.object().shape({
    organization: Yup.object().required('Organization is required.'),
  });

  const formik = useFormik({
    initialValues,
    validationSchema,
    onSubmit: async (values) => {
      setLoading(true);
      try {
        const response: any = await addUpdateQuery(
          '/challenge/org-invites/create',
          {
            org_id: values?.organization?.id,
            challenge_id: recordId?.id,
          }
        );
        if (response?.data?.success) {
          successToast('Organization has been invited successfully.');
          formik.resetForm();
          getInviteOrganizationsList(paginate?.page, paginate?.limit);
          return setLoading(false);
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
    setTableLoading(true);
    setDeleteConfirmationModal(!deleteConfirmationModal);
    try {
      const response: any = await deleteQuery(
        '/challenge/org-invites/delete',
        deleteRecordId
      );
      if (response?.data?.success) {
        formik.resetForm();
        getInviteOrganizationsList(paginate?.page, paginate?.limit);
        return successToast('Organization has been deleted successfully.');
      }
      setTableLoading(false);
      serverErrorToast(response);
    } catch (error) {
      setTableLoading(false);
      return serverErrorToast(error);
    }
  };

  return (
    <Modal
      open={openModal}
      width={800}
      onClose={closeModel}
      onSave={() => buttonRef.current.click()}
      title='Organization List'
      yesButtonText='Send Invitation'
      yesButtonLoading={loading}
      yesButtonTextWidth={142}
      content={
        <Form onSubmit={formik.handleSubmit} noValidate>
          <DeleteConfirmation
            openModal={deleteConfirmationModal}
            toggle={() => setDeleteConfirmationModal(!deleteConfirmationModal)}
            deleteRecord={deleteRecord}
            setRecordId={setDeleteRecordId}
            title='organization challenge invitation'
          />
          <SelectBox
            list={organizationsList}
            formik={formik}
            name='organization'
            label='Invite Organization'
            placeHolder='-Select Organization-'
            onDropdownOpen={() => dispatch(setOrganizationsList(getListQuery))}
            optionKey='company_name'
            loading={isLoading === 'organizations'}
            marginBottom={15}
            required
          />
          {_size(inviteOrganizationsList) > 0 && (
            <TableContainer
              page={paginate?.page}
              paginate={paginate}
              handlePageChange={(newPage: number) =>
                getInviteOrganizationsList(newPage, paginate?.limit)
              }
            >
              <TableHead>
                <TableRow>
                  <TableCell width='90%'>Organization Name</TableCell>
                  <TableCell width='10%'>Action</TableCell>
                </TableRow>
              </TableHead>
              <TableBody>
                {tableLoading ? (
                  <TableRowsSkeleton
                    columnNum={2}
                    rowsNum={_size(inviteOrganizationsList) || 2}
                  />
                ) : (
                  _map(inviteOrganizationsList, (list: any, index: any) => (
                    <TableRow key={index}>
                      <TableCell>{list?.company_name}</TableCell>
                      <TableCell>
                        <ActionButton
                          icon={<DeleteIcon />}
                          title='Delete'
                          onClick={() => {
                            setDeleteRecordId({
                              id: list?.id,
                              challenge_id: recordId?.id,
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
          )}
          {!loading && (
            <button ref={buttonRef} type='submit' className='hide' />
          )}
        </Form>
      }
    />
  );
};

export default ViewAndInviteModal;
