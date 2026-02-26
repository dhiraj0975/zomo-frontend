'use client';

// Libraries
import { useState, useEffect } from 'react';
import { useRouter, useSearchParams } from 'next/navigation';
import Box from '@mui/material/Box';

// Common Components
import Tabs from '@/components/Tabs';
import LoadingScreen from '@/components/Loader';
import QuickLinks from './quicklinks';
import Folders from './folders';
import { quickLinksTable } from '@/utils/breadcrumbList';

// Utils
import { handleTabChange } from '@common/helpers/defaults';
import { modulesAccess } from '@/utils/allowRoles';
import withRole from '@/utils/withRole';
import Meta from '@/utils/meta';
import { NULL } from '@common/constants/defaults';
import { GLOBAL_QUICK_LINKS_TYPE } from '@common/constants/organization';
import { useBreadcrumb } from '@/utils/useBreadcrumb';

const QuickLink = () => {
  const router = useRouter();
  const searchParams = useSearchParams();

  useBreadcrumb('Quicklink', quickLinksTable);

  const tab: any = searchParams.get('tab');
  const currentTab = tab === NULL ? 0 : parseInt(tab);

  const [loading, setLoading] = useState(false);
  const [activeTab, setActiveTab] = useState(currentTab);

  useEffect(() => {
    if (currentTab !== activeTab) {
      setActiveTab(currentTab);
    }
  }, [currentTab]);

  const TabPanel: any = (() => {
    switch (activeTab) {
      case 1:
        return <Folders activeTab={activeTab} />;
      default:
        return <QuickLinks activeTab={activeTab} />;
    }
  })();

  if (loading) return <LoadingScreen />;

  return (
    <Box>
      <Meta title='Quick Links' description='' />
      <Tabs
        list={GLOBAL_QUICK_LINKS_TYPE}
        activeTab={activeTab}
        handleTabChange={(value: number) =>
          router.push(handleTabChange('/quicklink', value))
        }
        marginBottom={30}
      />
      {TabPanel}
    </Box>
  );
};

export default withRole(QuickLink, modulesAccess?.quickLink?.list);
