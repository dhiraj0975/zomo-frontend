'use client';

import Button from '@/components/Button';
import CheckBoxGroup from '@/components/CheckBox/groupButtons';
import PageContainer from '@/components/Container/pageContainer';
import Input from '@/components/Input';
import TextFormatter from '@/components/TextFormatter';
import useAuth from '@/contexts/useAuth';
import useLangTranslation from '@/contexts/useLangTranslation';
import {
  organizationMeta,
  updateOrganizationMeta,
} from '@/redux/actions/oragnizationActions/organization';
import { BUTTON_TYPE } from '@common/constants/defaults';
import { ORG_ROUTE } from '@/utils/routeConstant';
import { useErrorToast, useServerToast } from '@/utils/serverError';
import Stack from '@mui/material/Stack';
import { useFormik } from 'formik';
import { useRouter } from 'next/navigation';
import { useEffect, useState } from 'react';
import _map from 'lodash/map';
import WithRole from '@/utils/withRole';
import { useApiQueries } from '@/api';
import { modulesAccess } from '@/utils/allowRoles';

const Login_Agreement = () => {
  const { addUpdateQuery, getOneQuery } = useApiQueries();
  useLangTranslation({
    menu: ['OrgAdmin'],
    sub_menu: {
      OrgAdmin: ['Menu', 'User'],
    },
  });
  const { user } = useAuth();
  const router = useRouter();
  const [loading, setLoading] = useState(false);
  const serverErrorToast = useServerToast();
  const successToast = useErrorToast('success');

  const formik = useFormik({
    initialValues: {
      a_popup_title: '',
      a_popup_text: '',
      a_popup_status: 0,
      a_popup_logo_status: 0,
      a_popup_require: 0,
    },
    onSubmit: (values) => {
      handleUpdateLoginAgreement(values);
    },
  });

  const aggreementOptions = [
    {
      key: 'a_popup_status',
      name: 'Show User Side Agreement Authorization Popup',
      isCheck: formik.values?.a_popup_status,
    },
    {
      key: 'a_popup_logo_status',
      name: 'Show Logo In User Side Agreement Authorization Popup',
      isCheck: formik.values?.a_popup_logo_status,
    },
    {
      key: 'a_popup_require',
      name: 'Agreement Collection Required?',
      isCheck: formik.values?.a_popup_require,
    },
  ];

  const handleUpdateLoginAgreement = async (values: any) => {
    setLoading(true);
    const payload = {
      org_id: user.org_id,
      a_popup_title: values.a_popup_title,
      a_popup_text: values.a_popup_text,
      a_popup_status: values.a_popup_status,
      a_popup_logo_status: values.a_popup_logo_status,
      a_popup_require: values.a_popup_require,
    };

    const res = await updateOrganizationMeta(addUpdateQuery, payload);
    if (res?.success === 1) {
      successToast(res?.message);
    } else {
      serverErrorToast(res);
    }
    setLoading(false);
  };

  useEffect(() => {
    if (user) {
      setDefaultValues(user.org_id);
    }
  }, [user]);

  const setDefaultValues = async (editId: number) => {
    setLoading(true);
    const res = await organizationMeta(getOneQuery, { org_id: editId });
    if (res?.success === 1) {
      const data = res?.data;
      formik.setFieldValue('a_popup_title', data?.a_popup_title);
      formik.setFieldValue('a_popup_text', data?.a_popup_text);
      formik.setFieldValue('a_popup_status', data?.a_popup_status || 0);
      formik.setFieldValue(
        'a_popup_logo_status',
        data?.a_popup_logo_status || 0
      );
      formik.setFieldValue('a_popup_require', data?.a_popup_require || 0);
    } else {
      serverErrorToast(res);
    }
    setLoading(false);
  };

  return (
    <PageContainer moduleTitle='Users' pageTitle='Login Agreement'>
      <Stack
        component={'form'}
        onSubmit={formik.handleSubmit}
        direction={'column'}
        gap={'16px'}
      >
        <Input formik={formik} name='a_popup_title' label='Agreement Title' />
        <TextFormatter
          formik={formik}
          name={`a_popup_text`}
          value={formik?.values?.a_popup_text}
          placeholder='Agreement Text'
        />
        <CheckBoxGroup
          list={aggreementOptions}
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
            formik={formik}
            effect='progress'
            text='Save'
            width={119}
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

export default WithRole(Login_Agreement, modulesAccess.users.loginAgreement);
