// Libraries
import * as Yup from 'yup';
import { useRef, useState, useEffect } from 'react';
import { useFormik } from 'formik';
import _find from 'lodash/find';
import _size from 'lodash/size';
import _map from 'lodash/map';
import _isEmpty from 'lodash/isEmpty';

// Common Components
import { Form } from '@/styles/common';
import Modal from '@/components/Modal';
import SelectBox from '@/components/SelectBox';
import TextFormatter from '@/components/TextFormatter';

// Utils
import {
  EMPTY_STRING,
  NO_CHANGES_FOUND,
  UNDEFINED,
  NULL,
} from '@common/constants/defaults';
import { useServerToast, useErrorToast } from '@/utils/serverError';
import { modulesList } from '@common/mocks/myPlans';
import { getUpdatedFields } from '@common/helpers/defaults';

// Redux
import { useDispatch, useSelector, RootState } from '@/redux/store';
import {
  setOrganizationsList,
  setGlobalCoachOrganizationsList,
} from '@/redux/slices/commonSlice';

// API
import { useApiQueries } from '@/api';

const AddDescriptionModal = ({
  isGlobalCoach,
  user,
  openModal,
  toggle,
  editDetails,
  refresh,
}: any) => {
  const buttonRef: any = useRef(NULL);
  const serverErrorToast = useServerToast();
  const successToast = useErrorToast('success');
  const errorToast = useErrorToast('error');

  const { getListQuery, addUpdateQuery } = useApiQueries();
  const dispatch = useDispatch();
  const { isLoading, organizationsList } = useSelector(
    (state: RootState) => state.commonReducer
  );

  const [loading, setLoading] = useState(false);
  const [initialValues, setInitialValues] = useState<any>({
    organization: NULL,
    module: NULL,
    description: EMPTY_STRING,
  });

  const setDefaultValue = async () => {
    const newInitialValues = {
      organization: editDetails?.company || NULL,
      module: _find(modulesList, { id: editDetails?.module_id }) || NULL,
      description: editDetails?.description || EMPTY_STRING,
    };
    setInitialValues(newInitialValues);
  };

  useEffect(() => {
    if (editDetails) setDefaultValue();
  }, []);

  const closeModel = () => {
    formik.resetForm();
    toggle();
  };

  const validationSchema = Yup.object().shape({
    organization: Yup.object().required('Organization is required.'),
    module: Yup.object().required('Module is required.'),
  });

  const formik = useFormik({
    initialValues,
    validationSchema,
    enableReinitialize: editDetails ? true : false,
    onSubmit: async (values) => {
      const updatedFields = getUpdatedFields(initialValues, values);
      if (_isEmpty(updatedFields)) return errorToast(NO_CHANGES_FOUND);
      setLoading(true);
      try {
        const response: any = await addUpdateQuery(
          editDetails
            ? '/my-plan/description/update'
            : '/my-plan/description/create',
          {
            id: editDetails ? editDetails?.id : UNDEFINED,
            organization_id: updatedFields?.organization?.id,
            module_id: updatedFields?.module?.id,
            description: updatedFields?.description,
          },
          editDetails ? 'put' : UNDEFINED
        );
        if (response?.data?.success) {
          successToast(
            editDetails
              ? 'Description has been updated successfully.'
              : 'Description has been created successfully.'
          );
          refresh();
          setLoading(false);
          closeModel();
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

  return (
    <Modal
      open={openModal}
      width={800}
      onClose={closeModel}
      onSave={() => buttonRef.current.click()}
      title={`${editDetails ? 'Edit' : 'Add'} Description`}
      yesButtonText={editDetails ? 'Update' : 'Create'}
      yesButtonLoading={loading}
      content={
        <Form onSubmit={formik.handleSubmit} noValidate>
          <SelectBox
            list={organizationsList}
            formik={formik}
            name='organization'
            label='Organization Name'
            placeHolder='-Select Organization-'
            onDropdownOpen={() => {
              if (isGlobalCoach) {
                dispatch(
                  setGlobalCoachOrganizationsList(user?.id, getListQuery)
                );
              } else {
                dispatch(setOrganizationsList(getListQuery));
              }
            }}
            optionKey='company_name'
            loading={
              isLoading ===
              (isGlobalCoach ? 'globalCoachOrganizations' : 'organizations')
            }
            marginBottom={15}
            required
          />
          <SelectBox
            list={modulesList}
            formik={formik}
            name='module'
            label='Module Name'
            placeHolder='-Select Module-'
            optionKey='name'
            marginBottom={15}
            required
          />
          <TextFormatter
            formik={formik}
            name='description'
            label='Description'
          />
          {!loading && (
            <button ref={buttonRef} type='submit' className='hide' />
          )}
        </Form>
      }
    />
  );
};

export default AddDescriptionModal;
