// Libraries
import React, { Fragment, useEffect, useState } from 'react';
import Visibility from '@mui/icons-material/Visibility';
import { useFormik } from 'formik';
import { useRouter } from 'next/navigation';
import Box from '@mui/material/Box';
import Stack from '@mui/material/Stack';
import Grid from '@mui/material/Grid';
import * as Yup from 'yup';
import _isEmpty from 'lodash/isEmpty';
import _map from 'lodash/map';
import _filter from 'lodash/filter';

// Common Components
import Button from '@/components/Button';
import Input from '@/components/Input';
import RadioButton from '@/components/RadioButton';
import ZipPostalCodeVerification from '@/components/ZipPostalCodeVerification';
import Typography from '@mui/material/Typography';
import useAuth from '@/contexts/useAuth';
import TextFormatter from '@/components/TextFormatter';
import StyledDropZone from '@/components/DropZone';
import FocusError from '@/components/FocusError';
import FileUpload from '@/components/FileUplaod';
import PreviewMailModal from './PreviewMailModal';

// Contexts
import { useTranslation } from '@/contexts/LangContext';

// Utils
import {
  BUTTON_TYPE,
  EMPTY_ARRAY,
  EMPTY_STRING,
  NULL,
  PRIVATE_BUCKET_IMAGE_TYPE,
  validPhoneNumber,
} from '@common/constants/defaults';
import { countryList } from '@common/mocks/defaults';
import { organizationCheckList } from '@common/mocks/organizations';
import { useErrorToast, useServerToast } from '@/utils/serverError';
import { getUserMeta } from '@/utils/localStorage';
import { getUpdatedFields } from '@common/helpers/defaults';
import { downloadDocumentLink } from '@common/helpers/document';

// Redux
import { RootState, useSelector } from '@/redux/store';
import {
  handleDeleteEmailAttachment,
  updateOrganization,
  updateOrganizationMeta,
  updateOrganizationSettings,
} from '@/redux/actions/oragnizationActions/organization';

// API
import { useApiQueries } from '@/api';

const OrganizationInformation = ({ cancelRedirectionPath }: any) => {
  const {
    addUpdateQuery,
    deleteQuery,
    getListQuery,
    getOneQuery,
    getPaginationQuery,
  } = useApiQueries();
  const { t } = useTranslation();
  const router = useRouter();
  const [zipPostalCodeVerify, setZipPostalCodeVerify] = useState(false);
  const [openPreview, setOpenPreview] = useState(false);
  const { user, updateUserProfile } = useAuth();
  const { orgData, orgSettings, orgMeta } = useSelector(
    (state: RootState) => state.organization
  );
  const serverErrorToast = useServerToast();
  const successToast = useErrorToast('success');
  const [loading, setLoading] = useState(false);
  const [initialValues, setInitialValues] = useState<any>({
    company_name: EMPTY_STRING,
    company_logo: NULL,
    company_logo_dark: NULL,
    employeeWelcomeEmail: EMPTY_STRING,
    emailattachment: EMPTY_ARRAY,
    phone: EMPTY_STRING,
    website: EMPTY_STRING,
    street_address: EMPTY_STRING,
    country: countryList[0],
    state: NULL,
    stateCode: EMPTY_STRING,
    city: NULL,
    zipPostalCode: EMPTY_STRING,
    wellnessProgramName: NULL,
    ssnShow: NULL,
    employeeIDShow: NULL,
    ssnRequired: NULL,
    employeeIdRequired: NULL,
  });

  const organizationSchema = Yup.object().shape({
    company_name: Yup.string().required('Organization Name is required'),
    company_logo: Yup.object().required('Company Logo is required'),
    emailattachment: Yup.array().max(
      3,
      'You can select only three attachment files'
    ),
    employeeWelcomeEmail: Yup.string().required(
      'Employee Welcome Email is required'
    ),
    phone: Yup.string()
      .matches(validPhoneNumber, 'please enter valid phone number')
      .required('Phone Number is required'),
    street_address: Yup.string().required('Street Address is required'),
    country: Yup.object()
      .shape({
        id: Yup.string().required(),
        name: Yup.string().required(),
      })
      .required('Country is required'),
    state: Yup.string().required('State is required'),
    city: Yup.string().required('city is required'),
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
    enableReinitialize: true,
    onSubmit: (values) => {
      setLoading(true);
      handleSubmit(values);
    },
    validationSchema: organizationSchema,
  });

  const handleSubmit = async (values: any) => {
    const formData = new FormData();
    const updatedField = getUpdatedFields(initialValues, values);
    formData.append('id', user?.org_id);
    updatedField?.company_name &&
      formData.append('company_name', updatedField.company_name);
    if (updatedField?.company_logo?.file) {
      formData.append('company_logo', updatedField?.company_logo?.file);
    }
    updatedField?.company_logo_dark?.file &&
      formData.append(
        'company_logo_dark',
        updatedField?.company_logo_dark?.file
      );

    !values?.company_logo_dark &&
      formData.append('company_logo_dark', EMPTY_STRING);

    updatedField?.phone && formData.append('phone', updatedField?.phone);
    updatedField?.street_address &&
      formData.append('street_address', updatedField?.street_address);
    updatedField?.country?.name &&
      formData.append('country', updatedField?.country?.name);
    updatedField?.stateCode &&
      formData.append('state', updatedField?.stateCode);
    updatedField?.city && formData.append('city', updatedField?.city);
    updatedField?.zipPostalCode &&
      formData.append('zip', updatedField?.zipPostalCode);

    const orgSettingsPayload = {
      org_id: user?.org_id,
      wellnessprog_name: updatedField?.wellnessProgramName,
      employee_id: values?.employeeIDShow,
      is_reqd_empid: values?.employeeIdRequired,
    };

    const metaFormData = new FormData();
    metaFormData.append('org_id', user?.org_id);
    updatedField.website &&
      metaFormData.append('website', updatedField.website);
    updatedField.employeeWelcomeEmail &&
      metaFormData.append('custom_text', updatedField.employeeWelcomeEmail);

    if (!_isEmpty(updatedField?.emailattachment)) {
      _map(updatedField?.emailattachment, (file: any) => {
        metaFormData.append('emailattachment', file);
      });
    }

    const res = await updateOrganization(addUpdateQuery, formData);

    if (res?.success) {
      const settingRes = await updateOrganizationSettings(
        addUpdateQuery,
        orgSettingsPayload
      );

      if (settingRes?.success) {
        const metaRes = await updateOrganizationMeta(
          addUpdateQuery,
          metaFormData
        );
        if (metaRes?.success) {
          successToast(res?.message);
          if (res?.data?.company_logo) {
            const userData = getUserMeta();
            updateUserProfile({
              ...userData,
              company: {
                ...userData.company,
                company_logo: `${
                  res?.data?.company_logo
                }?${new Date().getTime()}`,
                company_logo_dark: `${
                  res?.data?.company_logo_dark
                }?${new Date().getTime()}`,
              },
            });
          } else {
            serverErrorToast(metaRes);
          }
        } else {
          serverErrorToast(metaRes);
        }
      } else {
        serverErrorToast(settingRes);
      }
    } else {
      serverErrorToast(res);
    }
    setLoading(false);
  };

  const handleDeleteAttachment = async (index: any, file: string) => {
    const payload = {
      id: orgMeta.id,
      org_id: user.org_id,
      emailattachment: file,
    };
    const res = await handleDeleteEmailAttachment(deleteQuery, payload);
    if (res?.success) {
      const updatedFile = _filter(
        formik?.values?.emailattachment,
        (_, i) => i !== index
      );
      formik.setFieldValue('emailattachment', updatedFile);
    } else {
      serverErrorToast(res);
    }
  };

  useEffect(() => {
    if (!_isEmpty(orgData) && !_isEmpty(orgSettings) && !_isEmpty(orgMeta)) {
      const reInitialValues = {
        company_name: orgData.company_name || EMPTY_STRING,
        company_logo: orgData.company_logo
          ? { file: NULL, fileView: orgData.company_logo }
          : NULL,
        company_logo_dark: orgData.company_logo_dark
          ? { file: NULL, fileView: orgData.company_logo_dark }
          : NULL,
        phone: orgData.phone || EMPTY_STRING,
        street_address: orgData.street_address || EMPTY_STRING,
        country: countryList.find((o) => o.name === orgData.country) || NULL,
        state: orgData.state || EMPTY_STRING,
        stateCode: orgData?.statecode || EMPTY_STRING,
        city: orgData.city || EMPTY_STRING,
        zipPostalCode: orgData.zip || EMPTY_STRING,
        wellnessProgramName: orgSettings.wellnessprog_name || EMPTY_STRING,
        ssnShow: orgSettings.ssn,
        employeeIDShow: orgSettings.employee_id,
        ssnRequired: orgSettings.is_reqd_ssn,
        employeeIdRequired: orgSettings.is_reqd_empid,
        website: orgMeta.website || EMPTY_STRING,
        employeeWelcomeEmail: orgMeta.custom_text || EMPTY_STRING,
        emailattachment: orgMeta.emailattachment || EMPTY_ARRAY,
      };

      setInitialValues(reInitialValues);
      setZipPostalCodeVerify(orgData.zip ? true : false);
    }
  }, [orgData, orgSettings, orgMeta]);

  return (
    <Fragment>
      <PreviewMailModal
        value={formik?.values?.employeeWelcomeEmail}
        openPreview={openPreview}
        setOpenPreview={setOpenPreview}
      />
      <Stack
        component={'form'}
        onSubmit={formik.handleSubmit}
        direction={'column'}
        gap={'16px'}
      >
        <FocusError formik={formik} />
        <Grid container spacing={2}>
          <Input
            required
            formik={formik}
            name='company_name'
            label='Organization Name'
          />
          <Grid size={{ xs: 12, sm: 6 }}>
            <StyledDropZone
              label={'Organization Logo (For Light Theme)'}
              minWidth={'100%'}
              helperText={'Logo Ins'} // '(Size : 200x50 px :: Type : PNG only.)'
              accept={{ 'image/*': ['.png'] }}
              uploadedFile={formik?.values?.company_logo}
              uploadFile={(file: any) =>
                formik.setFieldValue('company_logo', file)
              }
              errorMsg={
                'Your selected Logo file type is not valid, Please select a .png file type.'
              }
              required
              error={formik.touched.company_logo && formik.errors.company_logo}
            />
          </Grid>
          <Grid size={{ xs: 12, sm: 6 }}>
            <StyledDropZone
              label={'Organization Logo (For Dark Theme)'}
              minWidth={'100%'}
              helperText={'Logo Ins'} // '(Size : 200x50 px :: Type : PNG only.)'
              accept={{ 'image/*': ['.png'] }}
              uploadedFile={formik?.values?.company_logo_dark}
              uploadFile={(file: any) =>
                formik.setFieldValue('company_logo_dark', file)
              }
              errorMsg={
                'Your selected Logo file type is not valid, Please select a .png file type.'
              }
              error={
                formik.touched.company_logo_dark &&
                formik.errors.company_logo_dark
              }
            />
          </Grid>
          <Grid size={{ xs: 12 }} gap={'8px'}>
            <TextFormatter
              formik={formik}
              required
              name={`employeeWelcomeEmail`}
              value={formik?.values?.employeeWelcomeEmail}
              placeholder='Employee Welcome Email'
              label='Employee Welcome Email'
              fieldTouched={
                !_isEmpty(formik?.touched) &&
                formik?.touched?.employeeWelcomeEmail
              }
              fieldError={
                !_isEmpty(formik?.errors) &&
                formik?.errors?.employeeWelcomeEmail
              }
              helperText={
                'Welcome Email Ins' // 'Customize the email which your employees will see after registration'
              }
            />
            <Box
              display={'flex'}
              justifyContent={'end'}
              alignItems={'center'}
              gap={1}
            >
              <Box
                display={'flex'}
                flexDirection={'row'}
                gap={'8px'}
                alignItems={'center'}
                sx={{ cursor: 'pointer' }}
                onClick={() => setOpenPreview(!openPreview)}
              >
                <Typography color='var(--primary-button-background-color)'>
                  {t('Email Preview')}
                </Typography>
                <Visibility
                  sx={{
                    color: 'var(--primary-button-background-color)',
                  }}
                />
              </Box>
            </Box>
          </Grid>
          <Grid size={{ xs: 12 }}>
            <FileUpload
              label='Employee Welcome Email Attachment'
              uploadedFile={formik?.values?.emailattachment}
              uploadFile={(file: any) => {
                formik.setFieldValue('emailattachment', file);
              }}
              accept={['.pdf', '.doc', '.docx']}
              helperText={
                'Upload or drag & drop .PDF, .DOC and .DOCX file (Max 3 file attach) and max file size 10MB allow.'
              }
              multiple={true}
              maxFile={3}
              maxSize={10}
              errorMsg={
                'Your selected file type is not valid, Please select a .pdf, .doc or .docx file type.'
              }
              handleDelete={(index: any, file?: string) => {
                if (file) {
                  handleDeleteAttachment(index, file);
                } else {
                  const updatedFile = _filter(
                    formik?.values?.emailattachment,
                    (file, i) => i !== index
                  );
                  formik.setFieldValue('emailattachment', updatedFile);
                }
              }}
              downloadFile={(file: any) => {
                downloadDocumentLink(
                  typeof file === 'string' ? file : file?.name,
                  PRIVATE_BUCKET_IMAGE_TYPE.COMPANY_WELCOME_USER_ATTACHMENT
                );
              }}
            />
          </Grid>
          <Grid size={{ xs: 12, md: 4 }}>
            <Input
              required
              formik={formik}
              name='phone'
              maxLength={formik?.values?.country?.['id'] === 'US' ? 10 : 11}
              label='Phone Number'
              fieldTouched={
                !_isEmpty(formik?.touched) && formik?.touched?.phone
              }
              fieldError={!_isEmpty(formik?.errors) && formik?.errors?.phone}
            />
          </Grid>
          <Grid size={{ xs: 12, md: 4 }}>
            <Input formik={formik} name='website' label='Website' />
          </Grid>
          <Grid size={{ xs: 12, md: 4 }}>
            <Input
              formik={formik}
              name='wellnessProgramName'
              label='Wellness Program Name'
            />
          </Grid>
          <Grid size={{ xs: 12 }}>
            <Input
              required
              formik={formik}
              type='textarea'
              name='street_address'
              label='Street Address'
              maxRows={5}
              height={150}
              mb={'0'}
              multiline
            />
          </Grid>
          <ZipPostalCodeVerification
            formik={formik}
            countryLabel='Country'
            stateLabel='State/Province'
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
          <Grid size={{ xs: 12, sm: 6, md: 3 }}>
            <RadioButton
              formik={formik}
              list={organizationCheckList.employeeIDShow}
              label={'Employee ID'}
              name={'employeeIDShow'}
              size={'small'}
            />
            <RadioButton
              formik={formik}
              list={organizationCheckList.employeeIdRequired}
              name={'employeeIdRequired'}
              size={'small'}
            />
          </Grid>
        </Grid>
        <Stack direction={'row'} mt={'8px'} gap={'14px'} flexWrap={'wrap'}>
          <Button
            type={BUTTON_TYPE.SUBMIT}
            text='Save Changes'
            formik={formik}
            effect='progress'
            loading={loading}
            minwidth={'fit-content'}
          />
          <Button
            className='outline-primary'
            text='Cancel'
            onClick={() => {
              router.push(cancelRedirectionPath);
            }}
          />
        </Stack>
      </Stack>
    </Fragment>
  );
};

export default OrganizationInformation;
