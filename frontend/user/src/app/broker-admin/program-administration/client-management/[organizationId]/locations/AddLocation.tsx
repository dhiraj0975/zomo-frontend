// Libraries
import React, { PropsWithChildren, useState } from 'react';
import * as Yup from 'yup';
import { useFormik } from 'formik';
import Grid from '@mui/material/Grid';
import Stack from '@mui/material/Stack';

// Common Components
import Input from '@/components/Input';
import ModalStyled from '@/components/Modal';
import Button from '@/components/Button';
import ZipPostalCodeVerification from '@/components/ZipPostalCodeVerification';

// Utils
import { BUTTON_TYPE, EMPTY_STRING } from '@common/constants/defaults';
import { countryList } from '@common/mocks/defaults';
import { useErrorToast, useServerToast } from '@/utils/serverError';

// Redux
import { addUpdateClientManagementLocation } from '@/redux/actions/brokerActions/firmManagement';

// API
import { useApiQueries } from '@/api';
import useAuth from '@/contexts/useAuth';

interface AddLocationProps {
  organizationId: number | null;
  title: string;
  editId?: number | null;
  openModal: boolean;
  toggle: () => void;
  refresh: () => void;
}

const AddLocation = ({
  organizationId,
  title,
  openModal,
  toggle,
  refresh,
}: PropsWithChildren<AddLocationProps>) => {
  const { addUpdateQuery } = useApiQueries();
  const { user } = useAuth();
  const serverErrorToast = useServerToast();
  const successToast = useErrorToast('success');

  const [zipPostalCodeVerify, setZipPostalCodeVerify] = useState(false);
  const [loading, setLoading] = useState(false);

  const addLocationSchema = Yup.object().shape({
    lname: Yup.string().required('Location Name Is Required'),
    address1: Yup.string().required('Work location 1 Is Required'),
    country: Yup.object()
      .shape({
        id: Yup.string().required(),
        name: Yup.string().required(),
      })
      .required('Country Is Required'),
    state: Yup.string().required('Work State/Province Is Required'),
    city: Yup.string().required('Work City Is Required'),
    zip: Yup.string()
      .required('Work Zip/Postal Code Is Required')
      .min(3)
      .max(10)
      .trim()
      .test('zip-postal-code', 'Please Verify Work Zip/Postal Code.', () => {
        return zipPostalCodeVerify;
      }),
  });

  const formik = useFormik({
    initialValues: {
      lname: EMPTY_STRING,
      address1: EMPTY_STRING,
      address2: EMPTY_STRING,
      country: countryList[0],
      state: EMPTY_STRING,
      stateCode: EMPTY_STRING,
      city: EMPTY_STRING,
      zip: EMPTY_STRING,
    } as any,
    onSubmit: (values) => {
      if (loading) return;
      handleAddAndEditLocation(values);
    },
    validationSchema: addLocationSchema,
  });

  const handleAddAndEditLocation = async (values: any) => {
    setLoading(true);

    const payload = {
      company_id: organizationId,
      ...values,
      state: values.stateCode,
      country: values.country.name,
      assign_org: user.assign_org,
    };
    const response = await addUpdateClientManagementLocation(
      addUpdateQuery,
      payload
    );
    if (response?.success === 1) {
      successToast(response?.message);
      toggle();
      refresh();
    } else {
      setLoading(false);
      serverErrorToast(response);
    }
  };

  return (
    <ModalStyled open={openModal} width={800} onClose={toggle} title={title}>
      <Stack component='form' gap={2} onSubmit={formik.handleSubmit}>
        <Input formik={formik} required name='lname' label='Location Name' />
        <Input
          formik={formik}
          required
          name='address1'
          label='Work Address 1'
        />
        <Input formik={formik} name='address2' label='Work Address 2' />
        <Grid container spacing={2}>
          <ZipPostalCodeVerification
            formik={formik}
            countryLabel='Work Country'
            stateLabel='Work_State/Province'
            cityLabel='Work_City'
            label='Work Zip/Postal_Code'
            countryFieldName='country'
            stateFieldName='state'
            stateCodeFieldName='stateCode'
            cityFieldName='city'
            zipPostalCodeFieldName='zip'
            countryId={formik?.values?.country?.id}
            zipPostalCodeVerify={zipPostalCodeVerify}
            setZipPostalCodeVerify={setZipPostalCodeVerify}
            grid={{ xs: 12, md: 6 }}
            required
          />
        </Grid>
        <Stack direction='row' mt='8px' gap='14px' flexWrap='wrap'>
          <Button
            type={BUTTON_TYPE.SUBMIT}
            loading={loading}
            formik={formik}
            effect='progress'
            text='Save'
            width={119}
          />
          <Button className='outline-primary' text='Cancel' onClick={toggle} />
        </Stack>
      </Stack>
    </ModalStyled>
  );
};

export default AddLocation;
