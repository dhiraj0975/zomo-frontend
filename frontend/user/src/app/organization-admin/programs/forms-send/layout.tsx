'use client';

import React, { useEffect, useLayoutEffect, useState } from 'react';
import { ORG_ROUTE } from '@/utils/routeConstant';
import { useParams, usePathname, useRouter } from 'next/navigation';
import Tabs from '@/components/Tabs';
import PageContainer from '@/components/Container/pageContainer';
import useLangTranslation from '@/contexts/useLangTranslation';
import WithRole from '@/utils/withRole';
import { fetchHealthForms } from '@/utils/localStorage';
import _isEmpty from 'lodash/isEmpty';
import { useErrorToast } from '@/utils/serverError';
import { modulesAccess } from '@/utils/allowRoles';

const FormDownloadLayout = ({ children }: { children: React.ReactNode }) => {
  const { id } = useParams<any>();
  useLangTranslation({
    menu: ['OrgAdmin'],
    sub_menu: {
      OrgAdmin: ['Menu', 'Programs'],
    },
  });
  const warningToast = useErrorToast('warning');
  const healthForms: any = fetchHealthForms();

  const [activeTab, setActiveTab] = useState(0);
  const router = useRouter();
  const pathname = usePathname().split('/');

  const activityTabs = [{ label: 'Form Send' }, { label: 'Form Send Request' }];

  useLayoutEffect(() => {
    if (_isEmpty(healthForms)) {
      warningToast(
        'You cannot view Form Download until you complete Form Instructions.'
      );
      router.push(ORG_ROUTE.MANAGE_PROGRAMS);
    }
  }, [healthForms]);

  useEffect(() => {
    if (pathname.includes('forms-send-requests')) {
      setActiveTab(1);
    } else {
      setActiveTab(0);
    }
  }, [pathname]);

  const handleTabsChange = (newValue: number) => {
    setActiveTab(newValue);
    switch (newValue) {
      case 1:
        router.push(ORG_ROUTE.FORMS_SEND_REQUESTS);
        break;
      default:
        router.push(ORG_ROUTE.FORMS_SEND);
        break;
    }
  };

  if (_isEmpty(healthForms)) {
    return;
  }

  return id ? (
    children
  ) : (
    <PageContainer
      moduleTitle={'Programs'}
      pageTitle={'Form Send'}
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
