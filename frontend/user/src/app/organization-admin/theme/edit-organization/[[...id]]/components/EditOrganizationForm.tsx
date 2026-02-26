import { useApiQueries } from '@/api';
import StyledDropZone from '@/components/DropZone';
import FocusError from '@/components/FocusError';
import { BUTTON_TYPE, EMPTY_STRING, NULL } from '@common/constants/defaults';
import { ORG_ROUTE } from '@/utils/routeConstant';
import { useErrorToast, useServerToast } from '@/utils/serverError';
import Grid from '@mui/material/Grid';
import Stack from '@mui/material/Stack';
import { useFormik } from 'formik';
import { useEffect, useState } from 'react';
import * as Yup from 'yup';
import Button from '@/components/Button';
import { useRouter } from 'next/navigation';
import {
  getAssignedOrganizationLogo,
  updateOrganizationLogo,
} from '@/redux/actions/oragnizationActions/ChampionRole';
import useAuth from '@/contexts/useAuth';

const EditOrganizationForm = ({ editId }: { editId: string | number }) => {
  const { addUpdateQuery, getOneQuery } = useApiQueries();
  const router = useRouter();

  const { user } = useAuth();
  const successToast = useErrorToast('success');
  const serverErrorToast = useServerToast();
  const [loading, setLoading] = useState(false);
  const [addLoading, setAddLoading] = useState(false);

  const organizationSchema = Yup.object().shape({
    company_logo: Yup.object().required('Company Logo is required'),
  });

  const formik = useFormik({
    initialValues: {
      company_logo: NULL,
      company_logo_dark: NULL,
    } as any,
    onSubmit: (values) => {
      handleSubmit(values);
    },
    validationSchema: organizationSchema,
  });

  const handleSubmit = async (values: any) => {
    setAddLoading(true);
    const formData = new FormData();
    editId && formData.append('id', editId as string);
    formData.append('org_id', user?.org_id as string);
    if (values?.company_logo?.file) {
      formData.append('company_logo', values?.company_logo?.file);
    }
    values?.company_logo_dark?.file &&
      formData.append('company_logo_dark', values?.company_logo_dark?.file);

    !values?.company_logo_dark &&
      formData.append('company_logo_dark', EMPTY_STRING);

    const res = await updateOrganizationLogo(addUpdateQuery, formData);

    if (res?.success) {
      successToast(res?.message);
    } else {
      serverErrorToast(res);
    }
    setAddLoading(false);
  };

  useEffect(() => {
    if (editId) {
      setDefaultData(editId);
    }
  }, [editId]);

  const setDefaultData = async (editId: any) => {
    setLoading(true);
    const response = await getAssignedOrganizationLogo(getOneQuery, {
      id: editId,
    });

    if (response?.success) {
      formik.setValues({
        company_logo: response?.data?.company_logo
          ? { file: NULL, fileView: response?.data?.company_logo }
          : NULL,
        company_logo_dark: response?.data?.company_logo_dark
          ? { file: NULL, fileView: response.data?.company_logo_dark }
          : NULL,
      });
    } else {
      serverErrorToast(response);
    }
    setLoading(false);
  };
  return (
    <Stack
      component={'form'}
      onSubmit={formik.handleSubmit}
      direction={'column'}
      gap={'16px'}
    >
      <FocusError formik={formik} />
      <Grid container spacing={2}>
        <Grid size={{ xs: 12, sm: 6 }}>
          <StyledDropZone
            label={'Organization Logo (For Light Theme)'}
            minWidth={'100%'}
            helperText={'(Size : 200x50 px :: Type : PNG only.)'}
            accept={{ 'image/*': ['.png'] }}
            uploadedFile={formik?.values?.company_logo}
            uploadFile={(file: any) =>
              formik.setFieldValue('company_logo', file)
            }
            errorMsg={
              'Your selected logo file type is not valid, Please select a .png file type.'
            }
            required
            error={formik.touched.company_logo && formik.errors.company_logo}
            loading={loading}
          />
        </Grid>
        <Grid size={{ xs: 12, sm: 6 }}>
          <StyledDropZone
            label={'Organization Logo (For Dark Theme)'}
            minWidth={'100%'}
            helperText={'(Size : 200x50 px :: Type : PNG only.)'}
            accept={{ 'image/*': ['.png'] }}
            uploadedFile={formik?.values?.company_logo_dark}
            uploadFile={(file: any) =>
              formik.setFieldValue('company_logo_dark', file)
            }
            errorMsg={
              'Your selected logo file type is not valid, Please select a .png file type.'
            }
            error={
              formik.touched.company_logo_dark &&
              formik.errors.company_logo_dark
            }
            loading={loading}
          />
        </Grid>
      </Grid>
      <Stack direction={'row'} mt={'8px'} gap={'14px'} flexWrap={'wrap'}>
        <Button
          type={BUTTON_TYPE.SUBMIT}
          text='Save Changes'
          formik={formik}
          effect='progress'
          loading={loading || addLoading}
          minwidth={'fit-content'}
        />
        <Button
          className='outline-primary'
          text='Cancel'
          onClick={() => {
            router.push(ORG_ROUTE.DASHBOARD);
          }}
        />
      </Stack>
    </Stack>
  );
};

export default EditOrganizationForm;
