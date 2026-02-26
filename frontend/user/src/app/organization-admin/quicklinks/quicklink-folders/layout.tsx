'use client';

import PageContainer from '@/components/Container/pageContainer';
import Tabs from '@/components/Tabs';
import useLangTranslation from '@/contexts/useLangTranslation';
import React, { Fragment, useEffect, useState } from 'react';
import _size from 'lodash/size';
import { usePathname, useRouter } from 'next/navigation';
import { ORG_ROUTE } from '@/utils/routeConstant';
import WithRole from '@/utils/withRole';
import { modulesAccess } from '@/utils/allowRoles';

const QuicklinkFolders = ({ children }: { children: React.ReactNode }) => {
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
    if (pathname.includes('org-folders')) {
      setActiveTab(0);
    } else if (pathname.includes('global-folders')) {
      setActiveTab(1);
    }
  }, [pathname]);

  const handleTabsChange = (newValue: number) => {
    setActiveTab(newValue);
    switch (newValue) {
      case 0:
        router.push(ORG_ROUTE.ORG_FOLDERS);
        break;
      case 1:
        router.push(ORG_ROUTE.GLOBAL_FOLDERS);
        break;
      default:
        break;
    }
  };

  const QUICK_LINKS_TABS = [
    {
      label: 'My Organization’s Folder',
    },
    {
      label: 'Global Folder',
    },
  ];

  return (
    <Fragment>
      <PageContainer
        moduleTitle={'Quicklinks'}
        pageTitle={'Quick Link Folder List'}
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

export default WithRole(QuicklinkFolders, modulesAccess.quickLinks);
