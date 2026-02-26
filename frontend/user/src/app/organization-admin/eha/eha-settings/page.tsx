'use client';

import Button from '@/components/Button';
import PageContainer from '@/components/Container/pageContainer';
import Input from '@/components/Input';
import { BUTTON_TYPE, EMPTY_STRING, NULL } from '@common/constants/defaults';
import { ORG_ROUTE } from '@/utils/routeConstant';
import Stack from '@mui/material/Stack';
import { useFormik } from 'formik';
import { useRouter } from 'next/navigation';
import { useEffect, useState } from 'react';
import * as Yup from 'yup';
import useAuth from '@/contexts/useAuth';
import useLangTranslation from '@/contexts/useLangTranslation';
import ControlledCheckbox from '@/components/CheckBox';
import TextFormatter from '@/components/TextFormatter';
import StyledDropZone from '@/components/DropZone';
import {
  addUpdateEhaSurveySettings,
  getOneEhaSurveySettings,
} from '@/redux/actions/oragnizationActions/eha';
import { useErrorToast, useServerToast } from '@/utils/serverError';
import WithRole from '@/utils/withRole';
import FocusError from '@/components/FocusError';
import { useApiQueries } from '@/api';
import { modulesAccess } from '@/utils/allowRoles';

const AddEHASettings = () => {
  const { addUpdateQuery, getOneQuery } = useApiQueries();
  useLangTranslation({
    menu: ['OrgAdmin'],
    sub_menu: {
      OrgAdmin: ['Menu', 'Eha'],
    },
  });
  const [loading, setLoading] = useState(false);
  const router = useRouter();
  const { user } = useAuth();
  const successToast = useErrorToast('success');
  const serverErrorToast = useServerToast();
  const [editId, setEditId] = useState(null);

  const validationSchema = Yup.object().shape({
    banner_title: Yup.string().required('Banner Title is required'),
  });

  const formik = useFormik({
    initialValues: {
      banner_title: EMPTY_STRING,
      banner_description: EMPTY_STRING,
      banner_image: NULL,
      result_top_decscription: EMPTY_STRING,
      result_bottom_decscription: EMPTY_STRING,
      status: 0,
    },
    validationSchema,
    onSubmit: async (values) => {
      handleAddUpdateQuestion(values);
    },
  });

  const handleAddUpdateQuestion = async (values: any) => {
    setLoading(true);
    const formData = new FormData();
    if (editId) {
      formData.append('id', editId);
    }
    formData.append('banner_title', values.banner_title);
    formData.append('banner_description', values.banner_description);
    if (values.banner_image?.file) {
      formData.append('banner_image', values.banner_image.file);
    }
    formData.append('result_top_decscription', values.result_top_decscription);
    formData.append(
      'result_bottom_decscription',
      values.result_bottom_decscription
    );
    formData.append('status', values.status);

    const res = await addUpdateEhaSurveySettings(
      addUpdateQuery,
      formData,
      editId
    );
    if (res?.success === 1) {
      successToast(res?.message);
    } else {
      serverErrorToast(res);
    }
    setLoading(false);
  };

  useEffect(() => {
    setDefaultValues();
  }, []);

  const setDefaultValues = async () => {
    setLoading(true);
    const res = await getOneEhaSurveySettings(getOneQuery, {
      organization_id: user.org_id,
    });
    if (res?.success === 1) {
      if (res?.data) {
        setEditId(res?.data?.id);
        formik.setFieldValue('banner_title', res?.data?.banner_title);
        formik.setFieldValue(
          'banner_description',
          res?.data?.banner_description
        );
        formik.setFieldValue('banner_image', {
          file: NULL,
          fileView: res?.data?.banner_image,
        });
        formik.setFieldValue(
          'result_top_decscription',
          res?.data?.result_top_decscription
        );
        formik.setFieldValue(
          'result_bottom_decscription',
          res?.data?.result_bottom_decscription
        );
        formik.setFieldValue('status', res?.data?.status);
      }

      setLoading(false);
    } else {
      serverErrorToast(res);
    }
    setLoading(false);
  };

  return (
    <PageContainer
      moduleTitle='EHA'
      pageTitle={'Emotional Well-Being Survey Settings'}
      plugin='Hra'
    >
      <Stack
        component={'form'}
        onSubmit={formik.handleSubmit}
        direction={'column'}
        gap={'16px'}
      >
        <FocusError formik={formik} />
        <Input
          formik={formik}
          name='banner_title'
          label='Banner Title'
          required
        />
        <TextFormatter
          formik={formik}
          name='banner_description'
          label='Banner Description'
        />
        <StyledDropZone
          label='Attachment'
          minWidth={'100%'}
          accept={{
            'image/*': ['.png', '.jpg', '.jpeg'],
          }}
          message='(Maximum file size: 2 MB)'
          fileSize={2}
          uploadedFile={formik.values.banner_image}
          uploadFile={(file: any) => formik.setFieldValue('banner_image', file)}
          isDragActive={true}
        />
        <TextFormatter
          formik={formik}
          name='result_top_decscription'
          label='Result Top Description'
        />
        <TextFormatter
          formik={formik}
          name='result_bottom_decscription'
          label='Result Bottom Description'
        />
        <ControlledCheckbox
          formik={formik}
          label='Show Emotional Well-Being Survey'
          name='status'
          tooltip={false}
        />
        <Stack direction={'row'} mt={'8px'} gap={'14px'} flexWrap={'wrap'}>
          <Button
            type={BUTTON_TYPE.SUBMIT}
            loading={loading}
            formik={formik}
            effect='progress'
            text='Save'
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
    </PageContainer>
  );
};

export default WithRole(AddEHASettings, modulesAccess.eha, 'Hra');
