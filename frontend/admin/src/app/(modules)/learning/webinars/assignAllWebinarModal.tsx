// Libraries
import * as Yup from 'yup';
import { useRef, useState } from 'react';
import { useFormik } from 'formik';

// Common Components
import { Form } from '@/styles/common';
import Modal from '@/components/Modal';
import SelectBox from '@/components/SelectBox';

// Utils
import { EMPTY_STRING, EMPTY_ARRAY, NULL } from '@common/constants/defaults';
import { getMultipleSelectBoxIds } from '@common/helpers/defaults';
import { useServerToast, useErrorToast } from '@/utils/serverError';

// Redux
import { useDispatch, useSelector, RootState } from '@/redux/store';
import { setOrganizationsList } from '@/redux/slices/commonSlice';

// API
import { useApiQueries } from '@/api';
import { endpoints } from '@/api/endpoints';

const AssignAllWebinarModal = ({ openModal, toggle }: any) => {
  const buttonRef: any = useRef(NULL);
  const serverErrorToast = useServerToast();
  const successToast = useErrorToast('success');

  const { getListQuery, addUpdateQuery } = useApiQueries();
  const dispatch = useDispatch();
  const { isLoading, organizationsList } = useSelector(
    (state: RootState) => state.commonReducer
  );

  const [loading, setLoading] = useState(false);
  const [initialValues] = useState<any>({
    organizations: EMPTY_ARRAY,
  });

  const validationSchema = Yup.object().shape({
    organizations: Yup.array()
      .required('Organization is required.')
      .min(1, 'Please select at least one organization.'),
  });

  const closeModel = () => {
    formik.resetForm();
    toggle();
  };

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
            status: 1,
            is_webinar: 1,
            type: 'assignAllWebinar',
          }
        );
        if (response?.data?.success) {
          successToast(
            'Webinars have been assigned successfully to selected organizations.'
          );
          formik.resetForm();
          closeModel();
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

  return (
    <Modal
      open={openModal}
      width={800}
      onClose={closeModel}
      onSave={() => buttonRef.current.click()}
      title='Assign All Webinar'
      yesButtonText='Assign'
      yesButtonLoading={loading}
      content={
        <Form onSubmit={formik.handleSubmit} noValidate>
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
          {!loading && (
            <button ref={buttonRef} type={'submit'} className='hide' />
          )}
        </Form>
      }
    />
  );
};

export default AssignAllWebinarModal;
