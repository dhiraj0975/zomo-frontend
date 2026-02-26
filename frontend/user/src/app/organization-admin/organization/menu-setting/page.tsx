'use client';

import Button from '@/components/Button';
import { BUTTON_TYPE } from '@common/constants/defaults';
import Stack from '@mui/material/Stack';
import { useFormik } from 'formik';
import { useEffect, useState } from 'react';
import useAuth from '@/contexts/useAuth';
import { useErrorToast, useServerToast } from '@/utils/serverError';
import _map from 'lodash/map';
import { transformMenuData } from './components/filterActivePlugins';
import PageContainer from '@/components/Container/pageContainer';
import {
  getSidebarMenusSettings,
  updateSidebarMenusSettings,
} from '@/redux/actions/oragnizationActions/organization';
import useLangTranslation from '@/contexts/useLangTranslation';
import _isEmpty from 'lodash/isEmpty';
import _includes from 'lodash/includes';
import * as Yup from 'yup';
import FocusError from '@/components/FocusError';
import MenuSettingsField from './components/MenuSettingsField';
import {
  mockSidemenusettingmenulist,
  Sidemenusettingmenulist,
} from './components/MockData';
import { RootState, useDispatch, useSelector } from '@/redux/store';
import WithRole from '@/utils/withRole';
import { setMenuSettingsData } from '@/redux/slices/organizationSlices/organizationSlice';
import { useApiQueries } from '@/api';
import { modulesAccess } from '@/utils/allowRoles';

const MenuSettings = () => {
  const { addUpdateQuery, getOneQuery } = useApiQueries();
  useLangTranslation({
    menu: ['OrgAdmin'],
    sub_menu: {
      OrgAdmin: ['Menu'],
    },
  });
  const { user } = useAuth();
  const serverErrorToast = useServerToast();
  const successToast = useErrorToast('success');
  const [loading, setLoading] = useState(false);
  const [pageLoading, setPageLoading] = useState(false);
  const [initialValues, setInitialValues] = useState<any>(
    mockSidemenusettingmenulist
  );
  const dispatch = useDispatch();
  const { pluginData: activePlugins } = useSelector(
    (state: RootState) => state.UserPlugin
  );

  const { menuSettingsData } = useSelector(
    (state: RootState) => state.organization
  );

  const validationSchema = Yup.object(
    Object.keys(Sidemenusettingmenulist).reduce((schema: any, key: any) => {
      if (
        !_includes(
          ['Internalmail_Email', 'Trackers_Fitbit_Sync', 'Activities'],
          key
        )
      ) {
        schema[`Order_${key}`] = Yup.number()
          .required('Order is required')
          .positive('Order must be a positive number')
          .integer('Order must be an integer');
      }
      return schema;
    }, {})
  );

  const formik = useFormik({
    initialValues: initialValues,
    validationSchema: validationSchema,
    enableReinitialize: true,
    onSubmit: (values) => {
      handleSidebarSettingsUpdate(values);
    },
  });

  const handleSidebarSettingsUpdate = async (values: any) => {
    setLoading(true);

    const payload = {
      org_id: user.org_id,
      showmenulist: JSON.stringify(transformMenuData(values)),
      datasettingmenu: JSON.stringify(values),
    };
    const res = await updateSidebarMenusSettings(addUpdateQuery, payload);
    if (res?.success) {
      successToast(res?.message);
      getSidebarSettings(user.org_id, activePlugins, false);
    } else {
      serverErrorToast(res);
    }
    setLoading(false);
  };

  const getSidebarSettings = async (
    org_id: number,
    plugin: string[],
    loading: boolean
  ) => {
    loading && setPageLoading(true);
    const res = await getSidebarMenusSettings(getOneQuery, { org_id: org_id });

    if (res?.success === 1) {
      const menuSettingsData = res?.data?.datasettingmenu
        ? JSON.parse(res?.data?.datasettingmenu)
        : {};
      dispatch(
        setMenuSettingsData({
          ...mockSidemenusettingmenulist,
          ...menuSettingsData,
        })
      );
    } else {
      serverErrorToast(res);
    }

    setPageLoading(false);
  };

  useEffect(() => {
    if (!_isEmpty(menuSettingsData)) {
      setInitialValues(menuSettingsData);
    }
    if (user) {
      _isEmpty(menuSettingsData) &&
        getSidebarSettings(user.org_id, activePlugins, true);
    }
  }, [menuSettingsData]);

  return (
    <PageContainer
      moduleTitle='Organization'
      pageTitle='Menu Settings'
      plugin={'Sidebar'}
    >
      <Stack
        component={'form'}
        onSubmit={formik.handleSubmit}
        direction={'column'}
        gap={'16px'}
      >
        <FocusError formik={formik} />

        <MenuSettingsField
          formik={formik}
          activeMenus={Sidemenusettingmenulist}
          pageLoading={pageLoading}
        />
        <Stack direction={'row'} mt={'8px'} gap={'14px'} flexWrap={'wrap'}>
          <Button
            type={BUTTON_TYPE.SUBMIT}
            loading={loading || pageLoading}
            text='Save Changes'
            formik={formik}
            effect='progress'
            width={119}
          />
          <Button
            className='outline-primary'
            text='Cancel'
            onClick={() => formik.resetForm()}
          />
        </Stack>
      </Stack>
    </PageContainer>
  );
};

export default WithRole(MenuSettings, modulesAccess.organization);
