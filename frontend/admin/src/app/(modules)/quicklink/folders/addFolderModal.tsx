// Libraries
import * as Yup from 'yup';
import { useState, useEffect, useRef } from 'react';
import { useFormik } from 'formik';
import _map from 'lodash/map';
import _size from 'lodash/size';
import _debounce from 'lodash/debounce';
import _isEmpty from 'lodash/isEmpty';

// Common Components
import Modal from '@/components/Modal';
import Input from '@/components/Input';
import SelectBox from '@/components/SelectBox';
import { Form } from '@/styles/common';
import CheckBoxGroupButtons from '@/components/CheckBox/groupButtons';

// Utils
import {
  EMPTY_STRING,
  NO_CHANGES_FOUND,
  EMPTY_ARRAY,
  UNDEFINED,
  NULL,
} from '@common/constants/defaults';
import { useServerToast, useErrorToast } from '@/utils/serverError';
import {
  setDefaultCheckList,
  getCheckListValues,
  getMultipleSelectBoxIds,
  getPlansList,
  getUpdatedFields,
} from '@common/helpers/defaults';
import { quickLinkCheckList } from '@common/mocks/organizations';

// Redux
import { useDispatch, useSelector, RootState } from '@/redux/store';
import { setOrganizationsList } from '@/redux/slices/commonSlice';

// API
import { useApiQueries } from '@/api';

const AddFolderModal = ({
  userId,
  openModal,
  toggle,
  editDetails,
  refresh,
}: any) => {
  const buttonRef: any = useRef(NULL);
  const serverErrorToast = useServerToast();
  const successToast = useErrorToast('success');
  const errorToast = useErrorToast('error');

  const { getOneQuery, addUpdateQuery, getListQuery } = useApiQueries();

  const dispatch = useDispatch();
  const { isLoading, organizationsList } = useSelector(
    (state: RootState) => state.commonReducer
  );

  const [loading, setLoading] = useState(false);
  const [organizationsSelectLoading, setOrganizationsSelectLoading] =
    useState(false);
  const [healthPlansList, setHealthPlansList] = useState<any>(EMPTY_ARRAY);
  const [initialValues, setInitialValues] = useState<any>({
    organizations: EMPTY_ARRAY,
    title: EMPTY_STRING,
    userHealthPlan: quickLinkCheckList.userHealthPlan,
    selectHealthPlans: EMPTY_ARRAY,
  });

  const resetMultipleSelectBoxValues = () => {
    setHealthPlansList(EMPTY_ARRAY);
    formik.setFieldValue('selectHealthPlans', EMPTY_ARRAY);
  };

  const delayedQuery = useRef(
    _debounce((orgs: any) => {
      if (_size(orgs) === 0) {
        return resetMultipleSelectBoxValues();
      }
      resetMultipleSelectBoxValues();
      getHealthPlansList(orgs);
    }, 1000)
  ).current;

  const getHealthPlansList = async (orgs: any) => {
    setOrganizationsSelectLoading(true);
    try {
      const response: any = await getListQuery('/user/get-health-plan', {
        org_id: getMultipleSelectBoxIds(orgs),
      });
      if (response?.data?.success) {
        setHealthPlansList(getPlansList(response?.data?.data));
        return setOrganizationsSelectLoading(false);
      }
      setOrganizationsSelectLoading(false);
      serverErrorToast(response);
    } catch (error) {
      setOrganizationsSelectLoading(false);
      return serverErrorToast(error);
    }
  };

  const setDefaultValue = async () => {
    setLoading(true);
    try {
      const response: any = await getOneQuery(
        '/quick-link/quick-link-folders/get-one',
        {
          id: editDetails?.id,
          c_companies_id: 0,
        }
      );
      if (response?.data?.success) {
        getHealthPlansList(response?.data?.data?.orglist);
        const newInitialValues = {
          organizations: response?.data?.data?.orglist,
          title: response?.data?.data?.folder_name || EMPTY_STRING,
          userHealthPlan: setDefaultCheckList(
            formik?.values?.userHealthPlan,
            response?.data?.data
          ),
          selectHealthPlans: getPlansList(response?.data?.data?.healthplanname),
        };
        setInitialValues(newInitialValues);
        return setLoading(false);
      }
      serverErrorToast(response);
    } catch (error) {
      setLoading(false);
      return serverErrorToast(error);
    }
  };

  useEffect(() => {
    if (editDetails) setDefaultValue();
  }, []);

  const closeModel = () => {
    formik.resetForm();
    toggle();
  };

  const validationSchema = Yup.object().shape({
    title: Yup.string().required('Title is required.'),
    organizations: Yup.array()
      .required('Organization is required.')
      .min(1, 'Please select at least one organization.'),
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
            ? '/quick-link/quick-link-folders/update'
            : '/quick-link/quick-link-folders/create',
          {
            id: editDetails ? editDetails?.id : UNDEFINED,
            created_by: userId,
            c_companies_id: getMultipleSelectBoxIds(values?.organizations),
            folder_name: updatedFields?.title,
            healthplanname:
              values?.userHealthPlan[0]?.isCheck !== 1
                ? _map(values?.selectHealthPlans, 'name')
                : UNDEFINED,
            ...getCheckListValues(values?.userHealthPlan),
          },
          editDetails ? 'put' : UNDEFINED
        );
        if (response?.data?.success) {
          successToast(
            editDetails
              ? 'Folder has been updated successfully.'
              : 'Folder has been created successfully.'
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
      title={`${editDetails ? 'Edit' : 'Add'} Folder`}
      yesButtonText={editDetails ? 'Update' : 'Create'}
      yesButtonLoading={loading}
      content={
        <Form onSubmit={formik.handleSubmit} noValidate>
          <SelectBox
            list={organizationsList}
            formik={formik}
            name='organizations'
            label='Organizations'
            placeHolder='-Select Organizations-'
            onDropdownOpen={() => dispatch(setOrganizationsList(getListQuery))}
            optionKey='company_name'
            onChange={(value: any) => delayedQuery(value)}
            loading={isLoading === 'organizations'}
            marginBottom={15}
            multiple
            required
          />
          <Input
            formik={formik}
            type='text'
            name='title'
            label='Title'
            marginBottom={15}
            required
          />
          <CheckBoxGroupButtons
            list={formik?.values?.userHealthPlan}
            onClick={(newList: any) =>
              formik.setFieldValue('userHealthPlan', newList)
            }
            marginBottom={2}
          />
          {formik?.values?.userHealthPlan[0]?.isCheck !== 1 && (
            <SelectBox
              list={healthPlansList}
              formik={formik}
              name='selectHealthPlans'
              label='Select a Health Plans'
              placeHolder='-Select Health Plans-'
              optionKey='name'
              loading={organizationsSelectLoading}
              multiple
            />
          )}
          {!loading && (
            <button ref={buttonRef} type='submit' className='hide' />
          )}
        </Form>
      }
    />
  );
};

export default AddFolderModal;
