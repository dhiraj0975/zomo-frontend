'use client';

// Libraries
import { useState, useEffect } from 'react';
import { useRouter, useSearchParams, useParams } from 'next/navigation';
import Box from '@mui/material/Box';

// Common Components
import Tabs from '@/components/Tabs';
import LoadingScreen from '@/components/Loader';
import QuickLinks from './quicklinks';
import Folders from './folders';
import { orgQuickLinkTable } from '@/utils/breadcrumbList';

// Utils
import { modulesAccess } from '@/utils/allowRoles';
import withRole from '@/utils/withRole';
import Meta from '@/utils/meta';
import { NULL } from '@common/constants/defaults';
import { handleTabChange } from '@common/helpers/defaults';
import { ORGANIZATION_QUICK_LINKS_TYPE } from '@common/constants/organization';
import { useErrorToast } from '@/utils/serverError';
import { useBreadcrumb } from '@/utils/useBreadcrumb';

const QuickLink = () => {
  const params = useParams<{
    organizationId: string;
  }>();
  const organizationId = params?.organizationId
    ? parseInt(params?.organizationId)
    : 0;

  const router = useRouter();
  const searchParams = useSearchParams();
  const errorToast = useErrorToast('error');

  useBreadcrumb('Quicklink', orgQuickLinkTable);

  const tab: any = searchParams.get('tab');
  const currentTab = tab === NULL ? 0 : parseInt(tab);

  const [loading, setLoading] = useState(false);
  const [activeTab, setActiveTab] = useState(currentTab);

  useEffect(() => {
    if (!organizationId) {
      setLoading(true);
      return errorToast('Organization id is required.');
    }
  }, []);

  useEffect(() => {
    if (currentTab !== activeTab) {
      setActiveTab(currentTab);
    }
  }, [currentTab]);

  const TabPanel: any = (() => {
    switch (activeTab) {
      case 1:
        return (
          <Folders organizationId={organizationId} activeTab={activeTab} />
        );
      default:
        return (
          <QuickLinks organizationId={organizationId} activeTab={activeTab} />
        );
    }
  })();

  if (loading) return <LoadingScreen />;

  return (
    <Box>
      <Meta title='Quick Links' description='' />
      <Tabs
        list={ORGANIZATION_QUICK_LINKS_TYPE}
        activeTab={activeTab}
        handleTabChange={(value: number) =>
          router.push(
            handleTabChange(`/organizations/${organizationId}/quicklink`, value)
          )
        }
        marginBottom={30}
      />
      {TabPanel}
    </Box>
  );
};

export default withRole(QuickLink, modulesAccess?.organizations?.quickLink);
