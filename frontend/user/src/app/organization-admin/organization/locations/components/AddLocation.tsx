import Input from '@/components/Input';
import ModalStyled from '@/components/Modal';
import {
  BUTTON_TYPE,
  EMPTY_STRING,
  UNDEFINED,
} from '@common/constants/defaults';
import Button from '@/components/Button';
import { useFormik } from 'formik';
import { PropsWithChildren, useEffect, useState } from 'react';
import * as Yup from 'yup';
import { countryList } from '@common/mocks/defaults';
import ZipPostalCodeVerification from '@/components/ZipPostalCodeVerification';
import { useErrorToast, useServerToast } from '@/utils/serverError';
import useAuth from '@/contexts/useAuth';
import { useDispatch } from '@/redux/store';
import {
  getOneLocation,
  addUpdateOrganizationLocation,
} from '@/redux/actions/oragnizationActions/organization';
import Grid from '@mui/material/Grid';
import Stack from '@mui/material/Stack';
import { useRouter } from 'next/navigation';
import { ORG_ROUTE } from '@/utils/routeConstant';
import { setOrgLocationsListRefetch } from '@/redux/slices/organizationSlices/organizationSlice';
import { useApiQueries } from '@/api';

interface AddLocationProps {
  title: string;
  editId?: number | null;
  open: boolean;
  close: () => void;
}

const AddLocation = ({
  title,
  editId,
  open,
  close,
}: PropsWithChildren<AddLocationProps>) => {
  const { addUpdateQuery, getOneQuery } = useApiQueries();
  const [zipPostalCodeVerify, setZipPostalCodeVerify] = useState(false);
  const [loading, setLoading] = useState(false);
  const serverErrorToast = useServerToast();
  const successToast = useErrorToast('success');
  const { user } = useAuth();
  const router = useRouter();
  const dispatch = useDispatch();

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

  const EditData = async (editId: number) => {
    const response = await getOneLocation(getOneQuery, {
      id: editId,
      company_id: user?.org_id,
    });

    if (response?.success === 1) {
      formik.setFieldValue('lname', response?.data?.lname);
      formik.setFieldValue('address1', response?.data?.address1);
      formik.setFieldValue('address2', response?.data?.address2);
      formik.setFieldValue(
        'country',
        countryList.find((o) => o.name === response?.data?.country) ||
          countryList[0]
      );
      formik.setFieldValue('state', response?.data?.state);
      formik.setFieldValue('stateCode', response?.data?.stateCode);
      formik.setFieldValue('city', response?.data?.city);
      formik.setFieldValue('zip', response?.data?.zip);
      setZipPostalCodeVerify(response?.data?.zip ? true : false);
    } else {
      serverErrorToast(response);
    }
  };

  useEffect(() => {
    if (editId) {
      EditData(editId);
    }
  }, [editId]);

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
      handleAddAndEditLocation(values, editId);
    },
    validationSchema: addLocationSchema,
  });

  const handleAddAndEditLocation = async (
    values: any,
    editId: number | null | undefined
  ) => {
    setLoading(true);

    const payload = {
      id: editId || UNDEFINED,
      company_id: user?.org_id,
      ...values,
      state: values.stateCode,
      country: values.country.name,
    };
    const res = await addUpdateOrganizationLocation(
      addUpdateQuery,
      payload,
      editId
    );
    if (res?.success === 1) {
      setLoading(false);
      successToast(res?.message);
      dispatch(setOrgLocationsListRefetch(true));
      router.replace(ORG_ROUTE.LOCATION);
      close();
    } else {
      setLoading(false);
      serverErrorToast(res);
    }
  };

  return (
    <ModalStyled open={open} width={800} onClose={close} title={title}>
      <Stack component={'form'} gap={2} onSubmit={formik.handleSubmit}>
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
        <Stack direction={'row'} mt={'8px'} gap={'14px'} flexWrap={'wrap'}>
          <Button
            type={BUTTON_TYPE.SUBMIT}
            loading={loading}
            formik={formik}
            effect='progress'
            text={editId ? 'Update' : 'Save'}
            width={119}
          />
          <Button className='outline-primary' text='Cancel' onClick={close} />
        </Stack>
      </Stack>
    </ModalStyled>
  );
};

export default AddLocation;
