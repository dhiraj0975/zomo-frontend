'use client';

// Libraries
import { Fragment } from 'react';
import React, { useEffect, useState } from 'react';
import _map from 'lodash/map';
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
import Input from '@/components/Input/index';
import SelectBox from '@/components/SelectBox';
import StyledDropZone from '@/components/DropZone';
import TextAreaField from '@/components/TextArea';
import TextFieldStyled from '@/components/DatePicker';

// Styles
import { Form } from '@/styles/common';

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
import { ReimberSvg } from './ReimberSvg';
import Box from '@mui/material/Box';
import moment from 'moment';

const SubmitForm = ({ refreshList, submitcallback }: any) => {
  const { addUpdateQuery, getListQuery } = useApiQueries();
  const { t } = useTranslation();
  const router = useRouter();
  const { user } = useAuth();
  const [uploadedFile, setUploadedFile] = useState<any>([]);
  const [file, setFile] = useState<any>([]);
  const successToast = useErrorToast('success');

  const errotToast = useErrorToast('error');
  const [multipleSelection, setMultipleSelection] = useState(false);
  const [activityList, setactivityList] = useState<any>([]);
  const [attachmentsStatus, setAttachmentsStatus] = useState<any>([]);
  const [ActivityDate, setActivityDate] = useState<any>(0);
  const [loading, setLoading] = useState(false);
  const [formsLoading, setFormsLoading] = useState(false);
  const [formsList, setFormsList] = useState<any>([]);
  const [handleSelectFormChange, sethandleSelectFormChange] = useState(false);
  const [attachmentsReq, setAttachmentsReq] = useState<any>(0);
  const serverErrorToast = useServerToast();
  const [initialValues] = useState<any>({
    selectform: NULL,
    amount: NULL,
    file: NULL,
    notes: '',
    attachments: NULL,
    selectdate: moment(),
    selectactivity: NULL,
  });

  const fromclick = async (selectedValue: any) => {
    setLoading(true);
    setMultipleSelection(true);
    setAttachmentsStatus(selectedValue?.attachments);
    setAttachmentsReq(selectedValue?.attachment_req);
    setActivityDate(selectedValue?.activity_date);

    const activityListResp: any = await getListQuery('/activity/list', {
      id: selectedValue?.activity_id,
      activity_display: '0',
    });

    const submitFormResp: any = await getListQuery(
      'reimbursement/submit-forms/list',
      {
        user_id: user?.id,
        org_id: user?.org_id,
        form_id: selectedValue?.id,
      }
    );

    if (
      activityListResp?.data?.success === 1 ||
      submitFormResp?.data?.success === 1
    ) {
      setLoading(false);
      if (selectedValue.multiple_selection === 1) {
        setactivityList(activityListResp?.data?.data);
      } else {
        const submittedIds = _map(
          submitFormResp?.data?.data,
          (item: any) => item.activity_id
        );

        const filteredSelectLists = activityListResp?.data?.data.filter(
          (selectList: any) => {
            return !submittedIds.includes(selectList.id);
          }
        );
        setactivityList(filteredSelectLists);
      }
      setLoading(false);
    }
    setLoading(false);
    formik.setFieldValue('selectactivity', NULL);
    sethandleSelectFormChange(true);
  };
  const validationSchema = Yup.object().shape({
    selectform: Yup.object().required('Please select form'),
    selectactivity: Yup.object().required('Please select activity'),
    selectdate:
      ActivityDate === 1
        ? Yup.object().required('Select date')
        : Yup.object().notRequired(),
    amount: Yup.number()
      .required('Amount is required')
      .min(0, 'Amount cannot be negative')
      .max(999999, 'Amount cannot exceed 6 digits'),
    file:
      attachmentsReq === 1 && attachmentsStatus === 1
        ? Yup.mixed().required('Attachment is required for submission')
        : Yup.mixed().notRequired(),
  });
  const formik = useFormik({
    initialValues,
    validationSchema,
    onSubmit: async (values) => {
      setLoading(true);
      try {
        let data = new FormData();
        data.append('form_id', values?.selectform?.id);
        data.append('activity_id', values?.selectactivity?.id);
        data.append('reim_amount', values?.amount);
        data.append('attachments', values?.file?.file || '');
        data.append('approval_type', values?.selectform?.approval_type);
        data.append('user_id', user?.id);
        data.append('org_id', user?.org_id);
        data.append('notes', values?.notes || '');

        if (ActivityDate === 1) {
          data.append(
            'activity_date',
            values?.selectdate
              ? moment(values.selectdate).format('MM-DD-YYYY') +
                  ' ' +
                  moment().format('HH:mm:ss')
              : moment().format('MM-DD-YYYY HH:mm:ss')
          );
        }
        const addformsrep: any = await addUpdateQuery(
          'reimbursement/submit-forms/create',
          data
        );
        if (addformsrep?.data?.success === 1) {
          refreshList();
          setLoading(false);
          successToast(addformsrep?.data?.message);
          submitcallback();
          handleCancel();
        }
      } catch (error) {
        setLoading(false);
        return serverErrorToast(error);
      }
    },
  });

  const handleCancel = () => {
    formik.resetForm();
    setActivityDate(0);
    setMultipleSelection(false);
    selectform: NULL;
    setAttachmentsStatus(0);
    formik.values.notes = '';
    setUploadedFile(null);
  };
  const yourUploadFunction = (files: any) => {
    setUploadedFile(files);
    formik.setFieldValue('file', files);
    setFile(files);
  };
  const handleFileDelete = () => {
    setUploadedFile(null);
  };

  const getFormsList = async () => {
    setFormsLoading(true);
    try {
      const formListResp: any = await getListQuery(
        '/reimbursement/create-forms/form-list',
        { org_id: user?.org_id }
      );
      if (formListResp?.data?.success === 1) {
        setFormsList(formListResp?.data?.data);
        setFormsLoading(false);
      }
    } catch (error) {
      setFormsLoading(false);
      return serverErrorToast(error);
    }
  };

  return (
    <Box className='overflow-y-auto' maxHeight={'calc(100vh - 200px)'}>
      <Grid container spacing={2} marginTop={3}>
        <Grid size={{ xs: 12, md: 4, sm: 12 }}>
          <Form onSubmit={formik.handleSubmit}>
            <SelectBox
              list={formsList}
              formik={formik}
              label='Choose the Reimbursement Form'
              name='selectform'
              onDropdownOpen={() => getFormsList()}
              onChange={(selectedValue: any) => fromclick(selectedValue)}
              disableClearable={true}
              loading={formsLoading}
              required={true}
              useFor={'user'}
              mt={0}
              mb={16}
            />
            {multipleSelection ? (
              <SelectBox
                label='Pick the Correct Category Under the Form'
                name='selectactivity'
                formik={formik}
                list={activityList}
                optionKey='activity_name'
                disableClearable={true}
                useFor={'user'}
                loading={loading}
                mb={16}
              />
            ) : (
              ''
            )}

            <Input
              label='Add the Total Amount you’re Claiming'
              type='number'
              name='amount'
              formik={formik}
              minValue={0}
              disableClearable={true}
              required={true}
              mb={16}
              // maxLength={6}
              showEndIcon='( $ )'
            />

            {ActivityDate === 1 ? (
              <TextFieldStyled
                label='Select the Date of the Expense'
                disableFuture={true}
                name='selectdate'
                formik={formik}
              />
            ) : (
              ''
            )}
            {attachmentsStatus === 1 ? (
              <Fragment>
                <InputLabel
                  id='Images'
                  sx={{
                    p: 0,
                    fontSize: '16px',
                    fontWeight: 400,
                    color: 'var(--input-text-color)',
                    mt: 2,
                  }}
                >
                  {t('Attachment')}
                </InputLabel>
                <StyledDropZone
                  formik={formik}
                  error={formik?.touched?.file && formik?.errors?.file}
                  errorToastMsg='Please try to upload a file smaller than 2 MB'
                  height={126}
                  fileTypeError='UPLOAD_EXTENSION_ERROR'
                  borderRadius={8}
                  deleteFile={handleFileDelete}
                  maxSize={2}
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
                />
              </Fragment>
            ) : (
              ''
            )}

            <FormControl
              sx={{
                mt: 1.5,
                mb: 1.5,
                width: '100%',
              }}
            >
              <TextAreaField
                formik={formik}
                name='notes'
                placeHolder='Add Extra Details/Notes you Would like to Mention'
              />
            </FormControl>
            <FormControl
              sx={{ mt: 1.5, mb: 1.5, flexDirection: 'row', gap: 1.3 }}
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
                text={'Cancel'}
                onClick={handleCancel}
              />
            </FormControl>
          </Form>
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
            <ReimberSvg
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
