'use client';

import React, { useEffect, useState } from 'react';
import { ORG_ROUTE } from '@/utils/routeConstant';
import { usePathname, useRouter } from 'next/navigation';
import Tabs from '@/components/Tabs';
import PageContainer from '@/components/Container/pageContainer';
import useLangTranslation from '@/contexts/useLangTranslation';
import WithRole from '@/utils/withRole';
import { modulesAccess } from '@/utils/allowRoles';

const MediaLayout = ({ children }: { children: React.ReactNode }) => {
  useLangTranslation({
    menu: ['OrgAdmin'],
    sub_menu: {
      OrgAdmin: ['Menu', 'Media'],
    },
  });
  const [activeTab, setActiveTab] = useState(0);
  const router = useRouter();
  const pathname = usePathname().split('/');

  const activityTabs = [{ label: 'Categories' }, { label: 'Content' }];

  useEffect(() => {
    if (pathname.includes('content')) {
      setActiveTab(1);
    } else {
      setActiveTab(0);
    }
  }, [pathname]);

  const handleTabsChange = (newValue: number) => {
    setActiveTab(newValue);
    switch (newValue) {
      case 1:
        router.push(ORG_ROUTE.CONTENT);
        break;
      default:
        router.push(ORG_ROUTE.CATEGORIES);
        break;
    }
  };

  return (
    <PageContainer
      moduleTitle='Media'
      pageTitle={activeTab === 1 ? 'Content' : 'Categories'}
      plugin='Media'
    >
      <Tabs
        list={activityTabs}
        activeTab={activeTab}
        handleTabChange={handleTabsChange}
        Justifycontent='center'
        indicator={true}
        fullBorderBottom={'1px solid #959CA9'}
        mb={'0'}
        mt={'0'}
      />
      {children}
    </PageContainer>
  );
};

export default WithRole(MediaLayout, modulesAccess.media);
