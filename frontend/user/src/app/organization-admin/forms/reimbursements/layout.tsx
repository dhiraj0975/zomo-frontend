'use client';

import React, { Fragment, useEffect, useState } from 'react';
import { ORG_ROUTE } from '@/utils/routeConstant';
import { usePathname, useRouter } from 'next/navigation';
import Tabs from '@/components/Tabs';
import useLangTranslation from '@/contexts/useLangTranslation';
import PageContainer from '@/components/Container/pageContainer';
import WithRole from '@/utils/withRole';
import { modulesAccess } from '@/utils/allowRoles';

const ActivityTabLayout = ({ children }: { children: React.ReactNode }) => {
  useLangTranslation({
    menu: ['OrgAdmin'],
    sub_menu: {
      OrgAdmin: ['Menu', 'Forms'],
    },
  });
  const [activeTab, setActiveTab] = useState(0);
  const router = useRouter();
  const pathname = usePathname().split('/');

  const activityTabs = [
    { label: 'Activities' },
    { label: 'Forms' },
    { label: 'Review' },
  ];

  useEffect(() => {
    if (pathname.includes('activity-forms')) {
      setActiveTab(1);
    } else if (pathname.includes('review')) {
      setActiveTab(2);
    } else {
      setActiveTab(0);
    }
  }, [pathname]);

  const handleTabsChange = (newValue: number) => {
    setActiveTab(newValue);
    switch (newValue) {
      case 1:
        router.push(ORG_ROUTE.REIMBURSEMENTS_ACTIVITY_FORMS);
        break;
      case 2:
        router.push(ORG_ROUTE.REIMBURSEMENTS_ACTIVITY_REVIEW);
        break;
      default:
        router.push(ORG_ROUTE.REIMBURSEMENTS_ACTIVITIES);
        break;
    }
  };

  if (pathname.includes('view')) {
    return <Fragment>{children}</Fragment>;
  }

  return (
    <PageContainer
      moduleTitle={'Forms'}
      pageTitle='Reimbursements'
      plugin='Reimbursements'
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

export default WithRole(ActivityTabLayout, modulesAccess.forms);
