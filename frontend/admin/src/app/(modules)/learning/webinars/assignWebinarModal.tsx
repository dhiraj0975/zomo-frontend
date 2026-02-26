// Libraries
import * as Yup from 'yup';
import { useRef, useState, useEffect } from 'react';
import { useFormik } from 'formik';
import Box from '@mui/material/Box';
import Stack from '@mui/material/Stack';
import TableBody from '@mui/material/TableBody';
import TableCell from '@mui/material/TableCell';
import TableHead from '@mui/material/TableHead';
import TableRow from '@mui/material/TableRow';
import _map from 'lodash/map';
import _size from 'lodash/size';

// Common Components
import { Form } from '@/styles/common';
import Input from '@/components/Input';
import Button from '@/components/Button';
import Modal from '@/components/Modal';
import SelectBox from '@/components/SelectBox';
import ActionButton from '@/components/Table/actionButton';
import TableContainer from '@/components/Table';
import TableRowsSkeleton from '@/components/Skeleton/tableRowsSkeleton';
import DeleteConfirmation from '@/components/Modal/deleteConfirmation';

// Utils
import {
  BUTTON_VARIANT_TYPE,
  DATA_NOT_FOUND,
  START_SEARCHING_TO_SEE_RESULTS,
  EMPTY_ARRAY,
  EMPTY_STRING,
  LIMIT,
  NULL,
} from '@common/constants/defaults';
import { getMultipleSelectBoxIds } from '@common/helpers/defaults';
import { useServerToast, useErrorToast } from '@/utils/serverError';

// Redux
import { useDispatch, useSelector, RootState } from '@/redux/store';
import { setOrganizationsList } from '@/redux/slices/commonSlice';

// API
import { useApiQueries } from '@/api';
import { endpoints } from '@/api/endpoints';

// Icons
import { DeleteIcon } from '@/images/table';

const AssignWebinarModal = ({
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
  const [currentWebinarId, setCurrentWebinarId] = useState(NULL);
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
    organizations: EMPTY_ARRAY,
    search: EMPTY_STRING,
  });

  const getInviteOrganizationsList = async (
    newPage: number,
    limit?: number,
    search?: string
  ) => {
    setTableLoading(true);
    const paginateData = {
      order_by: 'aqo.id',
      order: 'DESC',
      page: newPage || 1,
      limit: limit || LIMIT,
      type: 'assignWebinar',
      webinar_id: recordId?.id,
      search_str: search || EMPTY_STRING,
    };
    try {
      const response: any = await getPaginationQuery(
        endpoints?.learning?.scheduling?.paginate,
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
    if (openModal && (recordId?.id !== currentWebinarId || paginate.page > 1)) {
      setCurrentWebinarId(recordId?.id);
      getInviteOrganizationsList(1);
    }
  }, [openModal]);

  const closeModel = () => {
    formik.resetForm();
    setRecordId(NULL);
    toggle();
  };

  const validationSchema = Yup.object().shape({
    organizations: Yup.array()
      .required('Organization is required.')
      .min(1, 'Please select at least one organization.'),
  });

  const formik = useFormik({
    initialValues,
    validationSchema,
    onSubmit: async (values) => {
      setLoading(true);
      try {
        const response: any = await addUpdateQuery(
          endpoints?.learning?.scheduling?.create,
          {
            organization_id: getMultipleSelectBoxIds(
              values?.organizations,
              'code'
            ),
            webinar_id: recordId?.id,
            status: 1,
            is_webinar: 1,
            type: 'assignWebinar',
          }
        );
        if (response?.data?.success) {
          successToast(
            'Organizations have been assigned successfully to selected webinar.'
          );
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
        endpoints?.learning?.scheduling?.delete,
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
      title='Assign Organization'
      yesButtonText='Assign'
      yesButtonLoading={loading}
      content={
        <Form onSubmit={formik.handleSubmit} noValidate>
          <DeleteConfirmation
            openModal={deleteConfirmationModal}
            toggle={() => setDeleteConfirmationModal(!deleteConfirmationModal)}
            deleteRecord={deleteRecord}
            setRecordId={setDeleteRecordId}
            title='organization'
          />
          <SelectBox
            list={organizationsList}
            formik={formik}
            name='organizations'
            label='Select Organizations'
            placeHolder='-Select Organizations-'
            onDropdownOpen={() => dispatch(setOrganizationsList(getListQuery))}
            optionKey='company_name'
            loading={isLoading === 'organizations'}
            marginBottom={30}
            multiple
            required
          />
          <Stack
            direction='row'
            alignItems='center'
            flexWrap='wrap'
            gap={1.3}
            marginBottom={2.5}
          >
            <Box>
              <Input
                formik={formik}
                type='text'
                placeHolder='Search'
                name='search'
                width={235}
              />
            </Box>
            <Box>
              <Button
                variant={BUTTON_VARIANT_TYPE.CONTAINED}
                text='Filter'
                backgroundColor='var(--color-button-background-alt)'
                borderColor='var(--color-button-background-alt)'
                onClick={() =>
                  formik?.values?.search !== EMPTY_STRING &&
                  getInviteOrganizationsList(
                    1,
                    paginate?.limit,
                    formik?.values?.search
                  )
                }
                width={75}
              />
            </Box>
            <Box>
              <Button
                variant={BUTTON_VARIANT_TYPE.CONTAINED}
                text='Reset'
                backgroundColor='var(--color-button-background-secondary)'
                textColor='var(--color-button-text-secondary)'
                borderColor='var(--color-button-background-secondary)'
                width={79}
                onClick={() => {
                  if (formik.values.search === EMPTY_STRING) return;
                  formik.resetForm();
                  getInviteOrganizationsList(1, paginate?.limit);
                }}
              />
            </Box>
          </Stack>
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
                  rowsNum={_size(inviteOrganizationsList) || 3}
                />
              ) : _size(inviteOrganizationsList) === 0 ? (
                <TableRow>
                  <TableCell colSpan={2} align='center'>
                    {formik?.values?.search
                      ? DATA_NOT_FOUND
                      : START_SEARCHING_TO_SEE_RESULTS}
                  </TableCell>
                </TableRow>
              ) : (
                _map(inviteOrganizationsList, (list: any, index: any) => (
                  <TableRow key={index}>
                    <TableCell>{list?.company?.company_name}</TableCell>
                    <TableCell>
                      <ActionButton
                        icon={<DeleteIcon />}
                        title='Delete'
                        onClick={() => {
                          setDeleteRecordId({
                            id: list?.id,
                            webinar_id: list?.webinar_id,
                            type: 'assignWebinar',
                          });
                          setDeleteConfirmationModal(!deleteConfirmationModal);
                        }}
                      />
                    </TableCell>
                  </TableRow>
                ))
              )}
            </TableBody>
          </TableContainer>
          {!loading && (
            <button ref={buttonRef} type={'submit'} className='hide' />
          )}
        </Form>
      }
    />
  );
};

export default AssignWebinarModal;
