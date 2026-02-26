'use client';

import PageContainer from '@/components/Container/pageContainer';
import Tabs from '@/components/Tabs';
import useLangTranslation from '@/contexts/useLangTranslation';
import { ORG_ROUTE } from '@/utils/routeConstant';
import { useParams, usePathname, useRouter } from 'next/navigation';
import React, { useEffect, useState } from 'react';
import _size from 'lodash/size';
import WithRole from '@/utils/withRole';
import IconButtonStyled from '@/components/IconButton';
import { BackSvg } from '@/images/module';
import { modulesAccess } from '@/utils/allowRoles';

const Layout = ({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) => {
  useLangTranslation({
    menu: ['OrgAdmin'],
    sub_menu: {
      OrgAdmin: ['Menu', 'User'],
    },
  });
  const [activeTab, setActiveTab] = useState(0);
  const [title, setTitle] = useState('');
  const pathname = usePathname().split('/');
  const router = useRouter();
  const { champion_id } = useParams();

  useEffect(() => {
    if (pathname.includes('report-settings')) {
      setTitle('Report Settings');
      setActiveTab(1);
    } else {
      setTitle('Assign Champion');
      setActiveTab(0);
    }
  }, [pathname]);

  const handleTabsChange = (newValue: number) => {
    setActiveTab(newValue);
    switch (newValue) {
      case 1:
        router.push(ORG_ROUTE.CHAMPION_REPORT_SETTINGS);
        break;
      default:
        router.push(ORG_ROUTE.ASSIGN_CHAMPION);
        break;
    }
  };

  const ASSIGN_MODULE_TABS = [
    { label: 'Assign Champion' },
    { label: 'Report Settings' },
  ];

  return champion_id ? (
    <PageContainer
      moduleTitle={'View Assigned Champion'}
      pageTitle={''}
      startIcon={
        <IconButtonStyled
          onClick={() => {
            // router.push(ORG_ROUTE.ASSIGN_CHAMPION);
            router.back();
          }}
          sx={{ mr: 1 }}
        >
          <BackSvg fillColor='var(--icon-opacity)' />
        </IconButtonStyled>
      }
    >
      {children}
    </PageContainer>
  ) : (
    <PageContainer moduleTitle={'Users'} pageTitle={title}>
      <Tabs
        list={ASSIGN_MODULE_TABS}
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

export default WithRole(Layout, modulesAccess.users.assignChampion);
