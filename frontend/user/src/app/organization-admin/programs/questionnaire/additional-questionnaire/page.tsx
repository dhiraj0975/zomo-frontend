'use client';

import { EMPTY_STRING, NULL, UNDEFINED } from '@common/constants/defaults';
import { useFormik } from 'formik';
import { useEffect, useState } from 'react';
import Button from '@/components/Button';
import { BUTTON_TYPE } from '@common/constants/defaults';
import Stack from '@mui/material/Stack';
import Input from '@/components/Input';
import TextFormatter from '@/components/TextFormatter';
import SelectBox from '@/components/SelectBox';
import CheckBoxGroup from '@/components/CheckBox/groupButtons';
import * as Yup from 'yup';
import useAuth from '@/contexts/useAuth';
import {
  addUpdateQuestionnaireSettings,
  getQuestionnaireSettings,
} from '@/redux/actions/oragnizationActions/programs';
import { useErrorToast, useServerToast } from '@/utils/serverError';
import { eligibilityList } from '@common/mocks/defaults';
import _find from 'lodash/find';
import _map from 'lodash/map';
import { useRouter } from 'next/navigation';
import { ORG_ROUTE } from '@/utils/routeConstant';
import WithRole from '@/utils/withRole';
import { useApiQueries } from '@/api';
import { modulesAccess } from '@/utils/allowRoles';

const Additional_Questionnaire = () => {
  const { addUpdateQuery, getOneQuery } = useApiQueries();
  const { user } = useAuth();
  const [loading, setLoading] = useState(false);
  const [editId, setEditId] = useState(NULL);
  const router = useRouter();
  const serverErrorToast = useServerToast();
  const successToast = useErrorToast('success');

  const handleSubmit = async (values: any) => {
    setLoading(true);
    const payload = {
      id: editId || UNDEFINED,
      org_id: user.org_id,
      title: values.title,
      header_text: values.header_text,
      eligibility: values.eligibility.id,
      status: values.status,
      is_logo: values.is_logo,
    };
    const res = await addUpdateQuestionnaireSettings(
      addUpdateQuery,
      payload,
      editId
    );
    if (res?.success === 1) {
      successToast(res?.message);
    } else {
      serverErrorToast(res);
    }
    setLoading(false);
  };

  const validationSchema = Yup.object().shape({
    title: Yup.string().required('Title is required'),
  });

  const formik = useFormik({
    initialValues: {
      title: EMPTY_STRING,
      header_text: EMPTY_STRING,
      eligibility: NULL,
      status: 0,
      is_logo: 0,
    },
    validationSchema: validationSchema,
    onSubmit: handleSubmit,
  });

  const checkboxOptions = [
    {
      key: 'status',
      name: 'Show User Side Additional Questionnaire Popup',
      isCheck: formik.values.status,
    },
    {
      key: 'is_logo',
      name: 'Show Logo In User Side Login Form Popup',
      isCheck: formik.values.is_logo,
    },
  ];

  useEffect(() => {
    setDefaultValues();
  }, []);

  const setDefaultValues = async () => {
    setLoading(true);
    const res = await getQuestionnaireSettings(getOneQuery, {
      org_id: user?.org_id,
    });
    if (res?.success === 1) {
      setEditId(res?.data?.id || NULL);
      formik.setFieldValue('title', res?.data?.title || EMPTY_STRING);
      formik.setFieldValue(
        'header_text',
        res?.data?.header_text || EMPTY_STRING
      );
      formik.setFieldValue(
        'eligibility',
        _find(eligibilityList, { id: res?.data?.eligibility })
      );
      formik.setFieldValue('status', res?.data?.status || 0);
      formik.setFieldValue('is_logo', res?.data?.is_logo || 0);
    } else {
      serverErrorToast(res);
    }
    setLoading(false);
  };

  return (
    <Stack
      component={'form'}
      onSubmit={formik.handleSubmit}
      direction={'column'}
      gap={'24px'}
    >
      <Input formik={formik} name='title' label='Form Title' required />
      <TextFormatter
        formik={formik}
        name={`header_text`}
        value={formik?.values?.header_text}
        placeholder='Instructions'
      />
      <SelectBox
        list={eligibilityList}
        formik={formik}
        name='eligibility'
        label='Eligibility'
        optionKey='name'
        mb={'0'}
      />
      <CheckBoxGroup
        list={checkboxOptions}
        onClick={(newList: any) => {
          _map(newList, (item) => {
            formik.setFieldValue(item.key, item.isCheck);
          });
        }}
      />
      <Stack direction={'row'} mt={'8px'} gap={'14px'} flexWrap={'wrap'}>
        <Button
          type={BUTTON_TYPE.SUBMIT}
          loading={loading}
          text={'Save Changes'}
          formik={formik}
          effect='progress'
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

export default WithRole(Additional_Questionnaire, modulesAccess.programs);
