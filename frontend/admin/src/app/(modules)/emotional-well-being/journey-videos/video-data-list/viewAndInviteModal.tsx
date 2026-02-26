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
import { EMPTY_ARRAY, NULL } from '@common/constants/defaults';
import { useServerToast, useErrorToast } from '@/utils/serverError';
import { getMultipleSelectBoxIds } from '@common/helpers/defaults';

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

  const { getListQuery, addUpdateQuery, deleteQuery } = useApiQueries();

  const [deleteRecordId, setDeleteRecordId] = useState<object | null | any>(
    NULL
  );
  const [deleteConfirmationModal, setDeleteConfirmationModal] = useState(false);

  const [loading, setLoading] = useState(false);
  const [currentTagId, setCurrentTagId] = useState(NULL);
  const [tableLoading, setTableLoading] = useState(false);
  const [tagsListLoading, setTagsListLoading] = useState(false);
  const [tagsList, setTagsList] = useState(EMPTY_ARRAY);
  const [tagAssignList, setTagAssignList] = useState<any>(EMPTY_ARRAY);
  const [initialValues] = useState<any>({
    selectTags: EMPTY_ARRAY,
  });

  const getTagsList = async () => {
    setTagsListLoading(true);
    try {
      const response: any = await getListQuery('/emotional-wellbeing/tag/list');
      if (response?.data?.success) {
        setTagsList(response?.data?.data);
        return setTagsListLoading(false);
      }
      setTagsListLoading(false);
      serverErrorToast(response);
    } catch (error) {
      setTagsListLoading(false);
      return serverErrorToast(error);
    }
  };

  const getAssignTagsList = async () => {
    setTableLoading(true);
    try {
      const response: any = await getListQuery(
        '/emotional-wellbeing/tag-assign/list',
        {
          v_id: recordId?.id,
        }
      );
      if (response?.data?.success) {
        setTagAssignList(response?.data?.data);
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
    if (openModal && recordId?.id !== currentTagId) {
      setCurrentTagId(recordId?.id);
      getAssignTagsList();
    }
  }, [openModal]);

  const closeModel = () => {
    formik.resetForm();
    setRecordId(NULL);
    toggle();
  };

  const validationSchema = Yup.object().shape({
    selectTags: Yup.array()
      .required('Tag is required.')
      .min(1, 'Please select at least one tag.'),
  });

  const formik = useFormik({
    initialValues,
    validationSchema,
    onSubmit: async (values) => {
      setLoading(true);
      try {
        const response: any = await addUpdateQuery(
          '/emotional-wellbeing/tag-assign/create',
          {
            v_id: recordId?.id,
            t_id: getMultipleSelectBoxIds(values?.selectTags),
          }
        );
        if (response?.data?.success) {
          successToast('Tag successfully assigned.');
          formik.resetForm();
          getAssignTagsList();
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
    setDeleteConfirmationModal(!deleteConfirmationModal);
    setTagAssignList(
      _filter(tagAssignList, (list: any) => list?.id !== deleteRecordId?.id)
    );
    try {
      const response: any = await deleteQuery(
        '/emotional-wellbeing/tag-assign/delete',
        deleteRecordId
      );
      if (response?.data?.success) {
        formik.resetForm();
        setDeleteRecordId(NULL);
        return successToast('Tag has been deleted successfully.');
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
      title='Assign Tag & Assign Tag List'
      yesButtonLoading={loading}
      content={
        <Form onSubmit={formik.handleSubmit} noValidate>
          <DeleteConfirmation
            openModal={deleteConfirmationModal}
            toggle={() => setDeleteConfirmationModal(!deleteConfirmationModal)}
            deleteRecord={deleteRecord}
            setRecordId={setDeleteRecordId}
            title='tag'
          />
          <SelectBox
            list={tagsList}
            formik={formik}
            name='selectTags'
            label='Select Tags'
            placeHolder='-Select Tags-'
            onDropdownOpen={getTagsList}
            optionKey='name'
            loading={tagsListLoading}
            marginBottom={15}
            multiple
            required
          />
          {_size(tagAssignList) > 0 && (
            <TableContainer>
              <TableHead>
                <TableRow>
                  <TableCell width='90%'>Tag Name</TableCell>
                  <TableCell width='10%'>Action</TableCell>
                </TableRow>
              </TableHead>
              <TableBody>
                {tableLoading ? (
                  <TableRowsSkeleton
                    columnNum={2}
                    rowsNum={_size(tagAssignList) || 2}
                  />
                ) : (
                  _map(
                    tagAssignList,
                    (list: any, index: any) =>
                      list?.t_id !== 0 && (
                        <TableRow key={index}>
                          <TableCell>{list?.tag?.name}</TableCell>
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

export default ViewAndInviteModal;
