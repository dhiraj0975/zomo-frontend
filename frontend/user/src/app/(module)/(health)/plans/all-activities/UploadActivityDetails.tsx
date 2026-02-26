'use client';

// React
import React, { useState } from 'react';

// Next.js
import { useParams } from 'next/navigation';

// MUI Components
import styled from '@emotion/styled';
import Box from '@mui/material/Box';
import FormControl from '@mui/material/FormControl';
import Typography from '@mui/material/Typography';

// Third-party Libraries
import { useFormik } from 'formik';
import * as Yup from 'yup';

// Contexts and Hooks
import useAuth from '@/contexts/useAuth';
import { useTranslation } from '@/contexts/LangContext';
import { useApiQueries } from '@/api';
import { useErrorToast, useServerToast } from '@/utils/serverError';

// Components
import Button from '@/components/Button';
import FallbackImage from '@/components/FallBackImage';
import RenderHTMLText from '@/components/HTMLText';
import StyledDropZone from '@/components/DropZone';
import TextAreaField from '@/components/TextArea';

// Constants
import {
  BUTTON_TYPE,
  BUTTON_VARIANT_TYPE,
  NULL,
} from '@common/constants/defaults';

// Styles
import { Form } from '@/styles/common';
const StyledRenderTextWrapper = styled(Box)`
  p {
    margin: 0 0 10px !important;
    font-style: normal;
    font-variant-ligatures: normal;
    font-variant-caps: normal;
    font-variant-numeric: normal;
    font-variant-east-asian: normal;
    font-weight: normal !important;
    font-stretch: normal;
    font-size: 13px;
    line-height: 21px;
    letter-spacing: 0px;
    color: var(--placeholder-text-color);
  }
`;
const StyledImageBox = styled(Box)`
  cursor: pointer;
  width: max-content;
  margin-top: ${({ mt }: { mt: number }) => `${mt}rem`};
`;

const StyledFallbackImage = styled(FallbackImage)`
  width: 100%;
  max-width: 12.5rem;
  height: auto;
  max-height: 12.5rem;
`;

const StyledFormControl = styled(FormControl)`
  width: 100%;
`;
const UploadActivityDetails = ({ ActName, getplans, id }: any) => {
  const { addUpdateQuery } = useApiQueries();
  const add_image: Number = ActName?.add_image;
  const params = useParams<any>();
  const { t } = useTranslation();
  const [uploadedFile, setUploadedFile] = useState<any>(null);
  const [fileInfo, setFileInfo] = useState<any>(null);
  const [errorMessage, setErrorMessage] = useState('');
  const [file, setFile] = useState<any>(null);
  const [loading, setLoading] = useState(false);
  const [data, setData] = useState<any>(null);
  const [Downlaod, setDownlaod] = useState(false);
  const serverErrorToast = useServerToast();
  const successToast = useErrorToast('success');
  const errorToast = useErrorToast('error');

  const yourUploadFunction = (files: any, fileInfo: any) => {
    setUploadedFile(files);
    setFileInfo(fileInfo);
    formik.setFieldValue('file', files);
    setErrorMessage('');
    setFile(files);
  };
  const handleFileDelete = () => {
    setFileInfo(null);
    setFile(null);
    formik.setFieldValue('attachments', null);
    formik.resetForm();
    setLoading(false);
  };

  const initialValues = {
    attachments: NULL,
    file: NULL,
    notes: NULL,
  };
  const { user } = useAuth();

  const formik = useFormik({
    initialValues,
    onSubmit: async (values: any) => {
      setLoading(true);
      if (
        add_image === 0 &&
        values?.attachments === NULL &&
        values?.file === null
      ) {
        setLoading(false);
        formik.setFieldError('attachments', 'Please select image');
        return;
      } else if (add_image === 1 && !values?.notes) {
        setLoading(false);
        formik.setFieldError('notes', 'Please add notes');
        return;
      }

      try {
        let data = new FormData();
        data.append('plan_id', id);
        data.append('custom_id', String(ActName?.maa?.activity_id));
        data.append('activity_id', String(ActName?.activity_id));
        data.append('type', ActName?.type);
        if (add_image === 0) {
          data.append('image', values?.file?.file || '');
        } else if (add_image === 1) {
          data.append('notes', values?.notes);
        }
        data.append('user_id', user?.id);
        data.append('org_id', user?.org_id);

        setData(data);

        const createWaterLog: any = await addUpdateQuery(
          '/my-plan/complete-activity/create',
          data
        );
        if (createWaterLog?.data?.success == 1) {
          successToast(createWaterLog?.data?.message);
          formik.resetForm();
          getplans();
          setLoading(false);
        } else {
          setLoading(false);
          errorToast(createWaterLog?.data?.message);
        }
      } catch (error) {
        setLoading(false);
        return serverErrorToast(error);
      }
    },
  });

  const shouldShowUpload =
    (add_image === 0 && ActName?.mca === null) ||
    (add_image === 0 &&
      ActName?.mca?.status === 2 &&
      ActName?.custom_completion === 1);
  const shouldShowImage = add_image === 0 && ActName?.mca?.image;
  const shouldShowNotesInput =
    (add_image === 1 && ActName?.mca === null) ||
    (add_image === 1 &&
      ActName?.mca?.status === 2 &&
      ActName?.custom_completion === 1);
  const shouldShowAddedNotes = add_image === 1 && ActName?.mca?.notes;

  return (
    <div>
      <Form onSubmit={formik.handleSubmit} noValidate>
        <StyledRenderTextWrapper>
          <RenderHTMLText text={ActName?.upload_text} />
        </StyledRenderTextWrapper>
        {shouldShowUpload && (
          <StyledDropZone
            formik={formik}
            fileView={file} // Pass file state
            error={formik?.errors?.attachments}
            height={126}
            borderRadius={8}
            width='100%'
            uploadedFile={uploadedFile} // Pass the upload handler
            name='attachments'
            uploadFile={yourUploadFunction}
            accept={{
              'image/*': ['.png', '.jpg', '.jpeg', '.pdf', '.bmp', '.heic'],
            }}
            helperText={t(
              'JPG, JPEG, PNG, BMP, JFIF, PDF, HEIC format. (max. 2MB)'
            )}
            errorToastMsg={t(
              'Please try to upload a file smaller than 2MB and in the following formats:.jpg,.jpeg,.png,.bmp,.jfif,.pdf,.heic. The selected file is rejected'
            )}
            maxSize={2}
            deleteFile={handleFileDelete} // Pass delete handler
          />
        )}

        {shouldShowImage && (
          <StyledImageBox
            onClick={() => setDownlaod(true)}
            mt={shouldShowUpload ? 2 : 0.25}
          >
            <StyledFallbackImage
              bucketImaga={ActName?.mca?.image}
              src={ActName?.mca?.image}
              alt='Plan Img'
              width={200}
              height={200}
              downloadFile={Downlaod}
              type='7'
              displayPdf={true}
              putDownlaod={() => setDownlaod(false)}
            />
          </StyledImageBox>
        )}

        {shouldShowNotesInput && (
          <StyledFormControl>
            <TextAreaField formik={formik} name='notes' placeHolder='Notes' />
          </StyledFormControl>
        )}

        {shouldShowAddedNotes && (
          <Typography
            fontSize='0.875rem'
            fontWeight={400}
            color='var(--text-color)'
            mt={shouldShowNotesInput ? 2 : 0.25}
          >
            {t('Added Notes')}: {ActName?.mca?.notes}
          </Typography>
        )}
        {(shouldShowUpload || shouldShowNotesInput) && (
          <Button
            type={BUTTON_TYPE.SUBMIT}
            variant={BUTTON_VARIANT_TYPE.CONTAINED}
            text='Submit'
            width='fit-content'
            minwidth='fit-content'
            height={41}
            fontSize={16}
            mt={24}
          />
        )}
      </Form>
    </div>
  );
};

export default UploadActivityDetails;
