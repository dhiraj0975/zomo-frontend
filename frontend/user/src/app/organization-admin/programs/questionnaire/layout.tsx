'use client';

import React, { useEffect, useState } from 'react';
import { ORG_ROUTE } from '@/utils/routeConstant';
import { usePathname, useRouter } from 'next/navigation';
import Tabs from '@/components/Tabs';
import PageContainer from '@/components/Container/pageContainer';
import useLangTranslation from '@/contexts/useLangTranslation';
import WithRole from '@/utils/withRole';
import { modulesAccess } from '@/utils/allowRoles';

const FormDownloadLayout = ({ children }: { children: React.ReactNode }) => {
  useLangTranslation({
    menu: ['OrgAdmin'],
    sub_menu: {
      OrgAdmin: ['Menu', 'Programs'],
    },
  });

  const [activeTab, setActiveTab] = useState(0);
  const router = useRouter();
  const pathname = usePathname().split('/');

  const activityTabs = [
    { label: 'Additional' },
    { label: 'Additional Questionnaire' },
  ];

  useEffect(() => {
    if (pathname.includes('additional-questionnaire')) {
      setActiveTab(1);
    } else {
      setActiveTab(0);
    }
  }, [pathname]);

  const handleTabsChange = (newValue: number) => {
    setActiveTab(newValue);
    switch (newValue) {
      case 1:
        router.push(ORG_ROUTE.ADDITIONAL_QUESTIONNAIRE);
        break;
      default:
        router.push(ORG_ROUTE.ADDITIONAL);
        break;
    }
  };

  return (
    <PageContainer
      moduleTitle={'Additional'}
      pageTitle={
        activeTab === 1 ? 'Additional Questionnaire' : 'Manage Additional'
      }
      plugin='Healthcheckup'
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

export default WithRole(FormDownloadLayout, modulesAccess.programs);
