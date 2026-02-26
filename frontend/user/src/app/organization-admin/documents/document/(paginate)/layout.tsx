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

const ViewQuickLinks = ({ children }: { children: React.ReactNode }) => {
  useLangTranslation({
    menu: ['OrgAdmin'],
    sub_menu: {
      OrgAdmin: ['Menu', 'Documents'],
    },
  });
  const [activeTab, setActiveTab] = useState(0);
  const router = useRouter();
  const pathname = usePathname().split('/');
  const [pageTitle, setPageTitle] = useState('');

  useEffect(() => {
    if (pathname.includes('org-documents')) {
      setActiveTab(0);
      setPageTitle('Personal Documents List');
    } else if (pathname.includes('global-documents')) {
      setActiveTab(1);
      setPageTitle('All Documents List');
    }
  }, [pathname]);

  const handleTabsChange = (newValue: number) => {
    setActiveTab(newValue);
    switch (newValue) {
      case 0:
        router.push(ORG_ROUTE.ORG_DOCUMENTS);
        break;
      case 1:
        router.push(ORG_ROUTE.GLOBAL_DOCUMENTS);
        break;
      default:
        break;
    }
  };

  const QUICK_LINKS_TABS = [
    {
      label: 'My Organization’s Documents',
    },
    {
      label: 'Global Documents',
    },
  ];

  return (
    <Fragment>
      <PageContainer
        moduleTitle={'Documents'}
        pageTitle={pageTitle}
        plugin='Documentmanagement'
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

export default WithRole(ViewQuickLinks, modulesAccess.documents.document);
