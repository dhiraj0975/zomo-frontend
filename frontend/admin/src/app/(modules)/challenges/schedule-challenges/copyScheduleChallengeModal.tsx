// Libraries
import * as Yup from 'yup';
import { useRef, useState, useEffect } from 'react';
import { useFormik } from 'formik';
import _size from 'lodash/size';

// Common Components
import { Form } from '@/styles/common';
import Modal from '@/components/Modal';
import SelectBox from '@/components/SelectBox';

// Utils
import { NULL, EMPTY_ARRAY } from '@common/constants/defaults';
import { useServerToast, useErrorToast } from '@/utils/serverError';

// API
import { useApiQueries } from '@/api';

const CopyScheduleChallengeModal = ({
  openModal,
  toggle,
  recordId,
  setRecordId,
  refresh,
}: any) => {
  const buttonRef: any = useRef(NULL);
  const serverErrorToast = useServerToast();
  const successToast = useErrorToast('success');

  const { getPaginationQuery, addUpdateQuery } = useApiQueries();

  const [loading, setLoading] = useState(false);
  const [currentChallengeId, setCurrentChallengeId] = useState(NULL);
  const [organizationsListLoading, setOrganizationsListLoading] =
    useState(false);
  const [organizationsList, setOrganizationsList] = useState(EMPTY_ARRAY);
  const [paginate, setPaginate] = useState({
    page: 1,
    pages: 0,
    limit: 50,
    total: 0,
  });
  const [initialValues] = useState<any>({
    organization: NULL,
  });

  const getOrganizationsList = async () => {
    setOrganizationsListLoading(true);
    const paginateData = {
      page: 1,
      limit: 50,
      challenge_id: recordId?.challenge_id,
    };
    try {
      const response: any = await getPaginationQuery(
        '/challenge/org-invites/paginate',
        paginateData
      );
      setOrganizationsListLoading(false);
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
        setOrganizationsList(list);
        return;
      }
      setOrganizationsList(EMPTY_ARRAY);
      setPaginate({
        page: 1,
        pages: 0,
        limit: 50,
        total: 0,
      });
      serverErrorToast(response);
    } catch (error) {
      setOrganizationsListLoading(false);
      return serverErrorToast(error);
    }
  };

  useEffect(() => {
    if (openModal && recordId?.id !== currentChallengeId) {
      setCurrentChallengeId(recordId?.challenge_id);
      getOrganizationsList();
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
          '/challenge/schedule-challenge/copy',
          {
            id: recordId?.id,
            org_id: values.organization?.org_id,
          },
          'put'
        );
        if (response?.data?.success) {
          successToast('Organization has been copied successfully.');
          setLoading(false);
          closeModel();
          return refresh();
        }
        setLoading(false);
        serverErrorToast(response);
      } catch (error) {
        setLoading(false);
        return serverErrorToast(error);
      }
    },
  });

  return (
    <Modal
      open={openModal}
      width={600}
      onClose={closeModel}
      onSave={() => buttonRef.current.click()}
      title='Copy Schedule Challenge'
      yesButtonText='Copy'
      yesButtonLoading={loading}
      content={
        <Form onSubmit={formik.handleSubmit} noValidate>
          <SelectBox
            list={organizationsList}
            formik={formik}
            name='organization'
            label='Select Organization'
            placeHolder='-Select Organization-'
            optionKey='company_name'
            loading={organizationsListLoading}
            required
          />
          {!loading && (
            <button ref={buttonRef} type='submit' className='hide' />
          )}
        </Form>
      }
    />
  );
};

export default CopyScheduleChallengeModal;
