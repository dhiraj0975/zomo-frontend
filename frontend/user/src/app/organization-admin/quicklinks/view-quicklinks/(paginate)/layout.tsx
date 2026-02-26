'use client';

import PageContainer from '@/components/Container/pageContainer';
import Tabs from '@/components/Tabs';
import useLangTranslation from '@/contexts/useLangTranslation';
import React, { Fragment, useEffect, useState } from 'react';
import _size from 'lodash/size';
import { ORG_ROUTE } from '@/utils/routeConstant';
import { usePathname, useRouter } from 'next/navigation';
import WithRole from '@/utils/withRole';
import { modulesAccess } from '@/utils/allowRoles';

const ViewQuickLinks = ({ children }: { children: React.ReactNode }) => {
  useLangTranslation({
    menu: ['OrgAdmin'],
    sub_menu: {
      OrgAdmin: ['Menu', 'QuickLink'],
    },
  });
  const [activeTab, setActiveTab] = useState(0);
  const router = useRouter();
  const pathname = usePathname().split('/');

  useEffect(() => {
    if (pathname.includes('org-quicklinks')) {
      setActiveTab(0);
    } else if (pathname.includes('global-quicklinks')) {
      setActiveTab(1);
    }
  }, [pathname]);

  const handleTabsChange = (newValue: number) => {
    setActiveTab(newValue);
    switch (newValue) {
      case 0:
        router.push(ORG_ROUTE.ORG_QUICKLINKS);
        break;
      case 1:
        router.push(ORG_ROUTE.GLOBAL_QUICKLINKS);
        break;
      default:
        break;
    }
  };
  const QUICK_LINKS_TABS = [
    {
      label: 'My Organization’s Quicklinks',
    },
    {
      label: 'Global Quicklinks',
    },
  ];

  return (
    <Fragment>
      <PageContainer
        moduleTitle={'Quicklinks'}
        pageTitle={'Quick Link List'}
        plugin='Quicklink'
      >
        <Tabs
          list={QUICK_LINKS_TABS}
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
    </Fragment>
  );
};

export default WithRole(ViewQuickLinks, modulesAccess.quickLinks);
