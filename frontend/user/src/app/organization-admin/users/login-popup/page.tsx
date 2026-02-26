'use client';

import PageContainer from '@/components/Container/pageContainer';
import { useEffect, useState } from 'react';
import { useFormik } from 'formik';
import { useRouter } from 'next/navigation';
import Button from '@/components/Button';
import Input from '@/components/Input';
import { BUTTON_TYPE } from '@common/constants/defaults';
import Stack from '@mui/material/Stack';
import { ORG_ROUTE } from '@/utils/routeConstant';
import useLangTranslation from '@/contexts/useLangTranslation';
import ControlledCheckbox from '@/components/CheckBox';
import useAuth from '@/contexts/useAuth';
import { useErrorToast, useServerToast } from '@/utils/serverError';
import {
  organizationMeta,
  organizationSettings,
  updateOrganizationMeta,
  updateOrganizationSettings,
} from '@/redux/actions/oragnizationActions/organization';
import * as Yup from 'yup';
import WithRole from '@/utils/withRole';
import { useApiQueries } from '@/api';
import { modulesAccess } from '@/utils/allowRoles';

const LoginPopup = () => {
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
      user_popup_title: '',
      user_popup_status: 0,
    },
    validationSchema: Yup.object().shape({
      user_popup_title: Yup.string().required('Popup Title is required'),
    }),
    onSubmit: (values) => {
      handleUpdateLoginPopup(values);
    },
  });

  const handleUpdateLoginPopup = async (values: any) => {
    setLoading(true);
    const payload = {
      org_id: user.org_id,
      user_popup_title: values.user_popup_title,
    };
    const payload2 = {
      org_id: user.org_id,
      user_popup_status: values.user_popup_status,
    };

    const res1 = await updateOrganizationMeta(addUpdateQuery, payload);
    const res2 = await updateOrganizationSettings(addUpdateQuery, payload2);
    if (res1.success === 1 && res2.success === 1) {
      successToast(res1?.message || res2?.message);
    } else {
      serverErrorToast(res1);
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
    const res1 = await organizationMeta(getOneQuery, { org_id: editId });
    const res2 = await organizationSettings(getOneQuery, { org_id: editId });
    if (res1.success === 1 && res2.success === 1) {
      formik.setFieldValue('user_popup_title', res1.data.user_popup_title);
      formik.setFieldValue('user_popup_status', res2.data.user_popup_status);
    }
    if (res1.error || res2.error) {
      serverErrorToast(res1 || res2);
    }
    setLoading(false);
  };

  return (
    <PageContainer moduleTitle='Users' pageTitle='Login Popup'>
      <Stack
        component={'form'}
        onSubmit={formik.handleSubmit}
        direction={'column'}
        gap={'16px'}
      >
        <Input
          formik={formik}
          name='user_popup_title'
          label='Popup Title'
          required
        />
        <ControlledCheckbox
          formik={formik}
          name='user_popup_status'
          label='Show User Side Popup'
          tooltip={false}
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
              router.push(ORG_ROUTE.ALL_USERS);
            }}
          />
        </Stack>
      </Stack>
    </PageContainer>
  );
};

export default WithRole(LoginPopup, modulesAccess.users.loginPopup);
