'use client';

// Library Imports
import FormControl from '@mui/material/FormControl';
import { useFormik } from 'formik';
import { useRouter, useSearchParams } from 'next/navigation';
import React, { useEffect, useState } from 'react';
import Grid from '@mui/material/Grid';
import * as Yup from 'yup';

// Style and Utility Imports
import { Form } from '@/styles/common';
import {
  BUTTON_TYPE,
  NULL,
  PRIVATE_BUCKET_IMAGE_TYPE,
  UNDEFINED,
} from '@common/constants/defaults';
import { useErrorToast, useServerToast } from '@/utils/serverError';

// Component Imports
import CardStyled from '@/components/Card';
import StyledDropZone from '@/components/DropZone';
import TextAreaField from '@/components/TextArea';
import Input from '@/components/Input/index';
import Button from '@/components/Button';
import { useTranslation } from '@/contexts/LangContext';
import useLangTranslation from '@/contexts/useLangTranslation';

// API Imports
import { useApiQueries } from '@/api';
import useAuth from '@/contexts/useAuth';
import UserContainer from '@/components/Container/userContainer';
import { CovidPassportSvg2 } from '@/images/icons/input';
import NavbarMenuFilter from '@/components/Header/NavbarMenuFilter';
import Typography from '@mui/material/Typography';

const Forms = () => {
  const { addUpdateQuery, getOneQuery } = useApiQueries();
  useLangTranslation({
    menu: ['Trackers'],
    sub_menu: {
      Trackers: ['CovidPassport'],
    },
  });
  const { t } = useTranslation();
  const { user } = useAuth();
  const router = useRouter();
  const searchParams = useSearchParams();
  const { matchedTitlesMap } = NavbarMenuFilter();
  const successToast = useErrorToast('success');
  const errotToast = useErrorToast('error');
  const id = searchParams.get('id');
  const serverErrorToast = useServerToast();
  const [loading, setLoading] = useState(false);
  const [file, setFile] = useState(null);
  const [errorMessage, setErrorMessage] = useState('');
  const [fileInfo, setFileInfo] = useState(null);
  const [initialValues, setInitialValues] = useState<any>({
    title: NULL,
    file: NULL,
    notes: NULL,
    attachments: NULL,
  });

  const validationSchema = Yup.object().shape({
    title: Yup.string().required(t('Title is required for submission')),
    attachments: Yup.mixed().required(t('Attachment is required for submission')),
  });

  const formik = useFormik({
    initialValues,
    validationSchema,
    onSubmit: async (values) => {
      setLoading(true);
      try {
        let data = new FormData();
        data.append('title', values?.title);
        if (values?.attachments?.file)
          data.append('attachment', values?.attachments?.file || '');
        data.append('description', values?.notes || '');
        data.append('org_id', user?.org_id);
        data.append('user_id', user?.id);
        data.append('created_by', user?.id);
        if (id) data.append('id', id);
        const addformsrep: any = await addUpdateQuery(
          id ? 'covid/passport-users/update' : 'covid/passport-users/create',
          data,
          id ? 'put' : UNDEFINED
        );
        if (addformsrep?.data?.success === 1) {
          setLoading(false);
          successToast(addformsrep?.data?.message);
          router.replace('/covid-passport?&Status=1');
        } else {
          setLoading(false);
          errotToast(addformsrep?.data?.message);
        }
      } catch (error) {
        setLoading(false);
        serverErrorToast(error);
      }
    },
  });

  useEffect(() => {
    const EditData = async (editId: number) => {
      const response = await getOneQuery('/covid/passport-users/get-one', {
        id: editId,
        company_id: user?.org_id,
        user_id: user?.id,
        org_id: user?.org_id,
      });

      if (response?.data?.success === 1) {
        formik.setFieldValue('title', response.data?.data?.title || NULL);
        formik.setFieldValue('notes', response.data?.data?.description || NULL);
        formik.setFieldValue(
          'attachments',
          response.data?.data?.attachment
            ? {
                file: NULL,
                fileView: response.data?.data?.attachment,
                bucketImage: response.data?.data?.attachment,
                bucketImageType: PRIVATE_BUCKET_IMAGE_TYPE.COVID_PASSPORT,
              }
            : NULL
        );
      }

      if (response.data.error) {
        serverErrorToast(response);
      }
    };
    if (id) {
      EditData(Number(id));
    }
  }, [id]);

  const handleCancel = () => {
    router.push('/covid-passport');
  };

  return (
    <UserContainer pageTitle={'Covid Passport'} plugin={'Covid'}>
      <CardStyled
        ModelTitle={
          <Grid container spacing={2} justifyContent={'space-between'}>
            <Grid>
              {t(
                `Covid Passport_${user?.org_id}`,
                matchedTitlesMap['Covid Passport'] || 'Covid Passport'
              )}
              {` - ${
                id === null ? t('Upload New Card') : t('Edit Covid Card')
              }`}
            </Grid>
          </Grid>
        }
      >
        <Grid container spacing={2} marginTop={1} alignItems={'center'}>
          <Grid size={{ xs: 12, md: 4 }}>
            <Form onSubmit={formik.handleSubmit}>
              <Input
                formik={formik}
                name='title'
                width='100%'
                placeHolder='Title'
                label={t('Title')}
                value={formik.values.title}
              />
              <Typography fontWeight={500} mt={{ xs: 2, md: 3 }} mb={1}>
                {t('Attachment')}
              </Typography>
              <StyledDropZone
                maxSize={10}
                width={'auto'}
                helperText={t(
                  'JPG, JPEG, PNG, PDF, HEIC, DOCX, or DOC format. (max. 10MB)'
                )}
                accept={{
                  'image/*': ['.png', '.jpg', '.jpeg', '.pdf', '.doc', '.docx'],
                }}
                uploadedFile={formik.values.attachments}
                uploadFile={(file: any) =>
                  formik.setFieldValue('attachments', file)
                }
                isDragActive={true}
                error={formik.touched.attachments && formik.errors.attachments}
                errorToastMsg={t(
                  'Please try to upload a file smaller than 10MB'
                )}
                fileTypeError={t(
                  'Please select a .jpg, .jpeg, .png, .pdf, .docx, .doc file type.'
                )}
              />
              <FormControl
                sx={{
                  mt: { xs: 2, md: 3 },
                  mb: 1.5,
                  width: '100%',
                }}
              >
                <Typography fontWeight={500} mb={1}>
                  {t('Description')}
                </Typography>
                <TextAreaField
                  formik={formik}
                  label={t('Description')}
                  name='notes'
                  placeHolder={t('Description')}
                  multiline
                  value={formik.values.notes}
                />
              </FormControl>
              <FormControl
                sx={{ mt: 1.5, mb: 1.5, flexDirection: 'row', gap: 1.3 }}
              >
                <Button
                  type={BUTTON_TYPE.SUBMIT}
                  loading={loading}
                  text={t('Submit')}
                  formik={formik}
                  effect='progress'
                  width={79}
                  height={42}
                />
                <Button
                  className='outline-primary'
                  onClick={handleCancel}
                  text={'Cancel'}
                  width={79}
                  height={42}
                />
              </FormControl>
            </Form>
          </Grid>
          <Grid
            size={{ xs: 12, md: 8 }}
            sx={{
              display: { xs: 'none', md: 'flex' },
              justifyContent: 'center',
              alignItems: 'center',
              height: '100%',
              svg: {
                width: '100%',
                height: '100%',
              },
            }}
          >
            <CovidPassportSvg2 />
          </Grid>
        </Grid>
      </CardStyled>
    </UserContainer>
  );
};

export default Forms;
