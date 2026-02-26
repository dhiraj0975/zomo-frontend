'use client';

// Libraries
import { useState, useEffect } from 'react';
import { useRouter, useSearchParams, useParams } from 'next/navigation';
import Box from '@mui/material/Box';

// Common Components
import Tabs from '@/components/Tabs';
import LoadingScreen from '@/components/Loader';
import Setting from './setting';
import ManualActivities from './manualActivities';
import { widgetManagementTab } from '@/utils/breadcrumbList';

// Utils
import { modulesAccess } from '@/utils/allowRoles';
import withRole from '@/utils/withRole';
import Meta from '@/utils/meta';
import { NULL } from '@common/constants/defaults';
import { WIDGET_MANAGEMENT_TYPE } from '@common/constants/organization';
import { useServerToast, useErrorToast } from '@/utils/serverError';
import { useBreadcrumb } from '@/utils/useBreadcrumb';

// API
import { useApiQueries } from '@/api';

const WidgetManagement = () => {
  const params = useParams<{
    organizationId: string;
  }>();
  const organizationId = params?.organizationId
    ? parseInt(params?.organizationId)
    : NULL;

  const { getOneQuery } = useApiQueries();

  useBreadcrumb('Upcoming Activities', widgetManagementTab);

  const router = useRouter();
  const serverErrorToast = useServerToast();
  const searchParams = useSearchParams();
  const errorToast = useErrorToast('error');

  const tab: any = searchParams.get('tab');
  const currentTab = tab === NULL ? 0 : parseInt(tab);

  const [loading, setLoading] = useState(false);
  const [activeTab, setActiveTab] = useState(currentTab);
  const [settingDetailsLoading, setSettingDetailsLoading] = useState(true);
  const [settingDetails, setSettingDetails] = useState<any>(NULL);

  const getSettings = async () => {
    setSettingDetailsLoading(true);
    try {
      const response: any = await getOneQuery(
        '/up-coming-activities/setting/get-one',
        {
          org_id: organizationId,
        }
      );
      if (response?.data?.success) {
        setSettingDetails(response?.data?.data);
        return setSettingDetailsLoading(false);
      }
      setSettingDetailsLoading(false);
      serverErrorToast(response);
    } catch (error) {
      setSettingDetailsLoading(false);
      return serverErrorToast(error);
    }
  };

  useEffect(() => {
    if (!organizationId) {
      setLoading(true);
      return errorToast('Organization id is required.');
    }
    getSettings();
  }, []);

  useEffect(() => {
    if (currentTab !== activeTab) {
      setActiveTab(currentTab);
    }
  }, [currentTab]);

  const handleTabChange = (value: number) => {
    setActiveTab(value);
    router.push(
      `/organizations/${organizationId}/upcoming-activities?tab=${value}`
    );
  };

  const TabPanel: any = (() => {
    switch (activeTab) {
      case 1:
        return (
          <ManualActivities
            organizationId={organizationId}
            activeTab={activeTab}
          />
        );
      default:
        return (
          <Setting
            loading={loading}
            organizationId={organizationId}
            settingDetailsLoading={settingDetailsLoading}
            setSettingDetailsLoading={setSettingDetailsLoading}
            settingDetails={settingDetails}
          />
        );
    }
  })();

  if (loading) return <LoadingScreen />;

  return (
    <Box>
      <Meta
        title={`Organization ${WIDGET_MANAGEMENT_TYPE[activeTab]}`}
        description=''
      />
      <Tabs
        list={WIDGET_MANAGEMENT_TYPE}
        activeTab={activeTab}
        handleTabChange={handleTabChange}
        marginBottom={30}
      />
      {TabPanel}
    </Box>
  );
};

export default withRole(
  WidgetManagement,
  modulesAccess?.organizations?.widgetManagement
);
