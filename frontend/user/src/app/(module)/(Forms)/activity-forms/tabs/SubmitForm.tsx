'use client';

import { act, Fragment } from 'react';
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
import { useRouter, useSearchParams } from 'next/navigation';

// Images
import { SubmitFormsvg } from './SubmitFormSvg';
import Box from '@mui/material/Box';
import moment from 'moment';
import ActivityFromPopup from '@/components/GlobalPopupModel/activityFromPopup';
import GlobalModel from '@/components/Modal/GlobalModel';

const SubmitForm = ({ refreshList, formValuesList, submitcallback }: any) => {
  const { addUpdateQuery, getListQuery } = useApiQueries();
  const { t } = useTranslation();
  const router = useRouter();
  const { user } = useAuth();
  const [loading, setLoading] = useState(false);
  const successToast = useErrorToast('success');
  const errotToast = useErrorToast('error');
  const [ActivityDate, setActivityDate] = useState<any>(0);
  const [handleSelectFormChange, sethandleSelectFormChange] = useState(false);
  const [AttachmentsStatus, setAttachmentsStatus] = useState<any>(0);
  const [ReqAttachement, setReqAttachement] = useState<any>(0);
  const [MultipleSelection, setMultipleSelection] = useState(false);
  const [file, setFile] = useState(null);
  const [uploadedFile, setUploadedFile] = useState(null);
  const [activityList, setactivityList] = useState([]);
  const [errorMessage, setErrorMessage] = useState<any>('');
  const serverErrorToast = useServerToast();
  const [fileInfo, setFileInfo] = useState<any>(null);
  const [listLoading, setListLoading] = useState(false);
  const [initialValues] = useState<any>({
    selectactivity: NULL,
    selectform: NULL,
    selectdate: moment(),
    attachments: NULL,
    notes: '',
    file: NULL,
  });
  const [popupDetails, setPopupDetails] = useState<any>({
    open: false,
    details: null,
  });
  const fromclick = async (selectedValue: any) => {
    // on change of form set seleted form value in formik
    setListLoading(true);
    setMultipleSelection(true);
    setAttachmentsStatus(selectedValue?.attachments);
    setReqAttachement(selectedValue?.attachment_req);
    setActivityDate(selectedValue?.activity_date);

    const activityListResp: any = await getListQuery('/activity/list', {
      id: selectedValue?.activity_id,
      activity_display: '0',
    });

    const submitFormResp: any = await getListQuery(
      'activitytracker/submit-forms/list',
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
      if (selectedValue.multiple_selection === 1) {
        setListLoading(false);
        setactivityList(activityListResp?.data?.data);
      } else {
        setListLoading(false);
        const submittedIds = _map(
          submitFormResp?.data?.data,
          (item: any) => item?.activity_id
        );

        const filteredSelectLists = activityListResp?.data?.data.filter(
          (selectList: any) => {
            return !submittedIds.includes(selectList.id);
          }
        );
        setactivityList(filteredSelectLists);
      }
      setListLoading(false);
      setLoading(false);
    }
    formik.setFieldValue('selectactivity', NULL);
    sethandleSelectFormChange(true);
  };

  const getPopupopen = async () => {
    const response = await getListQuery('/user/get-popup-status-new');
    if (response?.data?.success === 1) {
      if (response?.data?.data?.popup_name === 'activity_popup') {
        setPopupDetails({
          open: true,
          details: response?.data?.data,
        });
      } else {
        submitcallback();
      }
    }
  };

  const validationSchema = Yup.object().shape({
    selectform: Yup.object().required(t('Please select form')),
    selectactivity: Yup.object().required(t('Please select activity')),
    selectdate:
      ActivityDate === 1
        ? Yup.object().required(t('Select date'))
        : Yup.object().notRequired(),
    attachments:
      AttachmentsStatus === 1 && ReqAttachement === 1
        ? Yup.mixed().required(t('Attachment is required for submission'))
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
        if (values?.attachments?.['file']) {
          data.append('attachments', values?.attachments?.['file'] || '');
        }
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

        if (values?.selectform !== null) {
          const addformsrep: any = await addUpdateQuery(
            'activitytracker/submit-forms/create',
            data
          );
          if (addformsrep?.data?.success === 1) {
            getPopupopen();
            setLoading(false);
            successToast(addformsrep?.data?.message);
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
    formik.values.notes = '';
    formik.resetForm();
    setActivityDate(0);
    setErrorMessage('');
    setMultipleSelection(false);
    setAttachmentsStatus(0);
    setUploadedFile(NULL);
    setFileInfo(null);
    setFile(null);
    formik.setFieldValue('file', null);
    setLoading(false);
    sethandleSelectFormChange(false);
  };

  return (
    <Box className='overflow-y-auto' maxHeight={'calc(100vh - 200px)'}>
      <GlobalModel
        width={800}
        openModal={popupDetails?.open}
        backgroundColor={'transparent'}
        boxShadow={'none'}
      >
        <ActivityFromPopup
          close={() => {
            setPopupDetails({ open: false, details: null });
            submitcallback();
          }}
          popupDetails={popupDetails?.details?.details}
          userData={user}
        />
      </GlobalModel>
      <Grid container spacing={2} mt={3}>
        <Grid size={{ xs: 12, md: 4, sm: 12 }}>
          <Form onSubmit={formik.handleSubmit}>
            <SelectBox
              formik={formik}
              useFor={'user'}
              label='Choose the Activity Form'
              name='selectform'
              mt={0}
              list={formValuesList}
              onChange={(selectedValue: any) => fromclick(selectedValue)}
              disableClearable={true}
              loading={listLoading}
              mb={handleSelectFormChange ? '24' : '0'}
            />
            {MultipleSelection && !listLoading ? (
              <SelectBox
                label='Pick the Specific Activity you Completed'
                useFor={'user'}
                name='selectactivity'
                formik={formik}
                list={activityList}
                optionKey='activity_name'
                disableClearable={true}
                loading={listLoading}
                mb={handleSelectFormChange ? '8' : '16'}
              />
            ) : (
              ''
            )}
            {ActivityDate === 1 && !listLoading ? (
              <TextFieldStyled
                label='Select the Date the Activity was Done'
                disableFuture={true}
                name='selectdate'
                formik={formik}
                sx={{ mt: handleSelectFormChange ? 1.5 : 2 }}
              />
            ) : (
              ''
            )}

            {AttachmentsStatus === 1 && !listLoading ? (
              <Fragment>
                <InputLabel
                  id='Images'
                  sx={{
                    p: 0,
                    fontSize: '16px',
                    fontWeight: 400,
                    color: 'var(--body-text-color)',
                    mt: 2,
                  }}
                >
                  {t('Attachment')}
                </InputLabel>
                <StyledDropZone
                  formik={formik}
                  fileView={file}
                  error={
                    formik?.touched?.attachments && formik?.errors?.attachments
                  }
                  height={126}
                  borderRadius={8}
                  width={'100%'}
                  uploadedFile={formik.values.attachments}
                  name='attachments'
                  isDragActive={true}
                  uploadFile={(file: any) =>
                    formik.setFieldValue('attachments', file)
                  }
                  errorMsg='UPLOAD_EXTENSION_ERROR'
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
                mt: 2,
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
                onClick={handleCancel}
                text={'Cancel'}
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
            <SubmitFormsvg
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
