// Libraries
import * as Yup from 'yup';
import { useRef, useState, useEffect } from 'react';
import { useFormik } from 'formik';
import _find from 'lodash/find';
import _isEmpty from 'lodash/isEmpty';

// Common Components
import Modal from '@/components/Modal';
import Input from '@/components/Input';
import ZipPostalCodeVerification from '@/components/ZipPostalCodeVerification';
import { Form } from '@/styles/common';

// Utils
import {
  EMPTY_STRING,
  NO_CHANGES_FOUND,
  UNDEFINED,
  NULL,
} from '@common/constants/defaults';
import { useServerToast, useErrorToast } from '@/utils/serverError';
import { countryList } from '@common/mocks/defaults';
import { getUpdatedFields } from '@common/helpers/defaults';

// API
import { useApiQueries } from '@/api';

const AddLocationModal = ({
  openModal,
  toggle,
  organizationId,
  editDetails,
  refresh,
}: any) => {
  const buttonRef: any = useRef(NULL);
  const serverErrorToast = useServerToast();
  const successToast = useErrorToast('success');
  const errorToast = useErrorToast('error');

  const { addUpdateQuery } = useApiQueries();

  const [loading, setLoading] = useState(false);
  const [zipPostalCodeVerify, setZipPostalCodeVerify] = useState(false);
  const [initialValues, setInitialValues] = useState<any>({
    locationName: EMPTY_STRING,
    address1: EMPTY_STRING,
    address2: EMPTY_STRING,
    country: countryList[0],
    state: EMPTY_STRING,
    stateCode: EMPTY_STRING,
    city: EMPTY_STRING,
    zipPostalCode: EMPTY_STRING,
    lastUpdatedDate: EMPTY_STRING,
  });

  const setDefaultValue = async () => {
    const newInitialValues = {
      country:
        _find(countryList, { name: editDetails?.country }) || countryList[0],
      state: editDetails?.state || EMPTY_STRING,
      stateCode: editDetails?.statecode || EMPTY_STRING,
      city: editDetails?.city || EMPTY_STRING,
      locationName: editDetails?.lname || EMPTY_STRING,
      address1: editDetails?.address1 || EMPTY_STRING,
      address2: editDetails?.address2 || EMPTY_STRING,
      zipPostalCode: editDetails?.zip || EMPTY_STRING,
    };
    setInitialValues(newInitialValues);
    setZipPostalCodeVerify(editDetails?.zip ? true : false);
  };

  useEffect(() => {
    if (editDetails) setDefaultValue();
  }, []);

  const closeModel = () => {
    formik.resetForm();
    setZipPostalCodeVerify(false);
    toggle();
  };

  const validationSchema = Yup.object().shape({
    locationName: Yup.string().required('Location name is required.'),
    address1: Yup.string().required('Address 1 is required.'),
    zipPostalCode: Yup.string().test(
      'zip-postal-code',
      'Please verify zip/postal code.',
      () => {
        return zipPostalCodeVerify;
      }
    ),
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
          editDetails ? '/location/update' : '/location/create',
          {
            id: editDetails ? editDetails?.id : UNDEFINED,
            company_id: organizationId,
            lname: updatedFields?.locationName,
            address1: updatedFields?.address1,
            address2: updatedFields?.address2,
            country: updatedFields?.country?.name,
            state: updatedFields?.stateCode,
            city: updatedFields?.city,
            zip: updatedFields?.zipPostalCode,
          },
          editDetails ? 'put' : UNDEFINED
        );
        if (response?.data?.success) {
          successToast(
            editDetails
              ? 'Location has been updated successfully.'
              : 'Location has been created successfully.'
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
      title={`${editDetails ? 'Edit' : 'Add'} Location`}
      yesButtonText={editDetails ? 'Update' : 'Create'}
      yesButtonLoading={loading}
      content={
        <Form onSubmit={formik.handleSubmit} noValidate>
          <Input
            formik={formik}
            type='text'
            name='locationName'
            label='Location Name'
            marginBottom={15}
            required
          />
          <Input
            formik={formik}
            type='text'
            name='address1'
            label='Work Address 1'
            marginBottom={15}
            required
          />
          <Input
            formik={formik}
            type='text'
            name='address2'
            label='Work Address 2'
            marginBottom={15}
          />
          <ZipPostalCodeVerification
            formik={formik}
            countryLabel='Country'
            stateLabel='State'
            cityLabel='City'
            label='Zip/Postal Code'
            countryFieldName='country'
            stateFieldName='state'
            stateCodeFieldName='stateCode'
            cityFieldName='city'
            zipPostalCodeFieldName='zipPostalCode'
            countryId={formik?.values?.country?.id}
            zipPostalCodeVerify={zipPostalCodeVerify}
            setZipPostalCodeVerify={setZipPostalCodeVerify}
          />
          {!loading && (
            <button ref={buttonRef} type='submit' className='hide' />
          )}
        </Form>
      }
    />
  );
};

export default AddLocationModal;
