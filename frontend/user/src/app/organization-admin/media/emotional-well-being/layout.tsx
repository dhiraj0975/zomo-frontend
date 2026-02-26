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

  const activityTabs = [{ label: 'Categories List' }, { label: 'Post List' }];

  useEffect(() => {
    if (pathname.includes('post')) {
      setActiveTab(1);
    } else {
      setActiveTab(0);
    }
  }, [pathname]);

  const handleTabsChange = (newValue: number) => {
    setActiveTab(newValue);
    switch (newValue) {
      case 1:
        router.push(ORG_ROUTE.EMO_WELL_BEING_POST);
        break;
      default:
        router.push(ORG_ROUTE.EMO_WELL_BEING_CATEGORIES);
        break;
    }
  };

  const pageTitle = () => {
    switch (activeTab) {
      case 1:
        return 'Post List';
      default:
        return 'Categories List';
    }
  };

  return (
    <PageContainer
      moduleTitle='Emotional Well-Being'
      pageTitle={pageTitle()}
      plugin='Emotionalwellbeing'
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
