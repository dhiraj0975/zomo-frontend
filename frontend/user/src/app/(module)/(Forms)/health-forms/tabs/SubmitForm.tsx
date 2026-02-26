'use client';

// Libraries
import { Fragment } from 'react';
import React, { useState } from 'react';
import _find from 'lodash/find';

// Third-party Libraries
import { useFormik } from 'formik';
import * as Yup from 'yup';

// Material-UI Components
import FormControl from '@mui/material/FormControl';
import Grid from '@mui/material/Grid';
import InputLabel from '@mui/material/InputLabel';

// Common Components
import Button from '@/components/Button';
import SelectBox from '@/components/SelectBox';
import StyledDropZone from '@/components/DropZone';

// Styles

// Utils
import { BUTTON_TYPE, NULL } from '@common/constants/defaults';
import { useApiQueries } from '@/api';
import { useErrorToast, useServerToast } from '@/utils/serverError';

// Contexts
import useAuth from '@/contexts/useAuth';
import { useTranslation } from '@/contexts/LangContext';

// Next.js
import { useRouter } from 'next/navigation';

// Images
import { HealthFormSvg } from './HealthFormSvg';
import Box from '@mui/material/Box';

const SubmitForm = ({
  formValuesList,
  refreshList,
  listLoading,
  submitcallback,
}: any) => {
  const { addUpdateQuery } = useApiQueries();
  const { t } = useTranslation();
  const router = useRouter();
  const { user } = useAuth();
  const [errorMessage, setErrorMessage] = useState('');
  const [uploadedFile, setUploadedFile] = useState<any>([]);
  const [file, setFile] = useState<any>([]);
  const successToast = useErrorToast('success');
  const errotToast = useErrorToast('error');
  const [attachmentsStatus, setAttachmentsStatus] = useState<any>([]);
  const [loading, setLoading] = useState(false);
  const serverErrorToast = useServerToast();
  const [initialValues] = useState<any>({
    selectform: NULL,
    attachments: NULL,
    file: NULL,
  });

  const validationSchema = Yup.object().shape({
    selectform: Yup.object().required('Please select form'),
    file: Yup.mixed().required(t('Please upload file')),
  });

  const yourUploadFunction = (files: any) => {
    setUploadedFile(files);
    setErrorMessage('');
    formik.setFieldValue('file', files);
    setFile(files);
  };

  const formik = useFormik({
    initialValues,
    validationSchema,
    onSubmit: async (values) => {
      try {
        setLoading(true);
        let data = new FormData();
        data.append('org_id', user?.org_id || NULL);
        data.append('user_id', user?.id || NULL);
        data.append('form_id', values?.selectform?.id || NULL);
        data.append('attachments', values?.file?.file || '');
        if (values?.selectform !== null) {
          // if (values?.attachments === NULL && values?.file === null) {
          //   setErrorMessage('Please upload file');
          //   setLoading(false);
          // }
          const addformsrep: any = await addUpdateQuery(
            '/health-checkup/user-forms/create',
            data
          );

          if (addformsrep?.data?.success === 1) {
            setLoading(false);
            successToast(addformsrep?.data?.message);
            submitcallback();
            refreshList();
            handleCancel();
          }
        } else {
          setLoading(false);
          errotToast('Please fill form');
        }
      } catch (error) {
        setLoading(false);
        return serverErrorToast(error);
      }
    },
  });

  const handleCancel = () => {
    formik.resetForm();
    selectform: NULL;
    setAttachmentsStatus(0);
    setErrorMessage('');
    setUploadedFile(null);
  };

  const handleFileDelete = () => {
    setUploadedFile(null);
  };

  return (
    <Box className='overflow-y-auto' maxHeight={'calc(100vh - 200px)'}>
      <Grid container spacing={2} marginTop={3}>
        <Grid size={{ xs: 12, md: 4, sm: 12 }}>
          <form onSubmit={formik.handleSubmit}>
            <SelectBox
              formik={formik}
              useFor={'user'}
              label='Choose the Relevant Health Form'
              name='selectform'
              mt={0}
              disableClearable={true}
              list={formValuesList}
              loading={listLoading}
            />

            <Fragment>
              <InputLabel
                id='Images'
                sx={{
                  p: 0,
                  fontSize: '16px',
                  fontWeight: 400,
                  color: 'var(--input-text-color)',
                }}
              >
                {t('Attachment')}
              </InputLabel>
              <StyledDropZone
                formik={formik}
                error={formik?.touched?.file && formik?.errors?.file}
                height={126}
                borderRadius={8}
                deleteFile={handleFileDelete}
                width={'100%'}
                uploadedFile={uploadedFile}
                name='attachments'
                uploadFile={yourUploadFunction}
                accept={{
                  'image/*': [
                    '.png',
                    '.jpg',
                    '.jpeg',
                    '.pdf',
                    '.doc',
                    '.docx',
                    '.heic',
                  ],
                }}
                helperText={
                  'JPG, JPEG, PNG, PDF, HEIC, DOCX, or DOC format. (max. 2MB)'
                }
                errorToastMsg={`Please try to upload a file smaller than 2 MB`}
                fileTypeError='UPLOAD_EXTENSION_ERROR'
              />
            </Fragment>

            <FormControl
              sx={{ mt: 2, mb: 1.5, flexDirection: 'row', gap: 1.3 }}
            >
              <Button
                type={BUTTON_TYPE.SUBMIT}
                loading={loading}
                formik={formik}
                effect='progress'
                text='Submit'
                width={119}
                mr={10}
              />
              <Button
                className='outline-primary'
                onClick={handleCancel}
                text={'Cancel'}
              />
            </FormControl>
          </form>
        </Grid>
        <Grid
          size={{ xs: 12, md: 8, sm: 12 }}
          sx={{
            display: { xs: 'none', md: 'flex' },
            textAlign: 'center',
            alignItems: 'center',
            justifyContent: 'center',
          }}
        >
          <Box display='block' textAlign='center' width='47rem' height='27rem'>
            <HealthFormSvg
              fillColor={'var(--primary-button-back-opacity)'}
              fillShirt={'var(--primary-button-background-color)'}
            />
          </Box>
        </Grid>
      </Grid>
    </Box>
  );
};

export default SubmitForm;
