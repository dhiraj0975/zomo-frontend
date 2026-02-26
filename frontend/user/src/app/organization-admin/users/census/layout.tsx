'use client';

import PageContainer from '@/components/Container/pageContainer';
import Tabs from '@/components/Tabs';
import useLangTranslation from '@/contexts/useLangTranslation';
import { ORG_ROUTE } from '@/utils/routeConstant';
import { useParams, usePathname, useRouter } from 'next/navigation';
import React, { Fragment, useEffect, useState } from 'react';
import _size from 'lodash/size';
import WithRole from '@/utils/withRole';
import { modulesAccess } from '@/utils/allowRoles';
import useAuth from '@/contexts/useAuth';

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
  const { user }: any = useAuth();

  const [activeTab, setActiveTab] = useState(0);
  const [title, setTitle] = useState('');
  const pathname = usePathname().split('/');
  const router = useRouter();
  const { mapping_id } = useParams<any>();
  const census_status = user?.company?.setting?.census_status;

  useEffect(() => {
    if (mapping_id) {
      setTitle('');
      return;
    }
    if (pathname.includes('import-users-history')) {
      setTitle('Census History');
      setActiveTab(1);
    } else if (pathname.includes('census-custom-fields')) {
      setTitle('Census Custom Fields');
      setActiveTab(2);
    } else {
      setTitle('Census Upload');
      setActiveTab(0);
    }
  }, [pathname]);

  const handleTabsChange = (newValue: number) => {
    setActiveTab(newValue);
    switch (newValue) {
      case 1:
        router.push(ORG_ROUTE.IMPORT_USERS_HISTORY);
        break;
      case 2:
        router.push(ORG_ROUTE.CENSUS_CUSTOM_FIELDS);
        break;
      default:
        router.push(ORG_ROUTE.IMPORT_USERS);
        break;
    }
  };

  return (
    <Fragment>
      {mapping_id ? (
        children
      ) : (
        <PageContainer moduleTitle={'Census'} pageTitle={title}>
          <Tabs
            list={[
              'Census Upload',
              'Census History',
              ...(census_status === 1 ? ['Census Custom Fields'] : []),
            ]}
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
      )}
    </Fragment>
  );
};

export default WithRole(Layout, modulesAccess.users.census);
