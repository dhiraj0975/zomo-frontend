'use client';

import React, { useEffect, useLayoutEffect, useState } from 'react';
import { ORG_ROUTE } from '@/utils/routeConstant';
import { usePathname, useRouter } from 'next/navigation';
import Tabs from '@/components/Tabs';
import PageContainer from '@/components/Container/pageContainer';
import useLangTranslation from '@/contexts/useLangTranslation';
import WithRole from '@/utils/withRole';
import { fetchHealthForms } from '@/utils/localStorage';
import _isEmpty from 'lodash/isEmpty';
import { useErrorToast } from '@/utils/serverError';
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
  const warningToast = useErrorToast('warning');
  const healthForms: any = fetchHealthForms();

  const activityTabs = [
    { label: 'Form Download' },
    { label: 'Zip Request' },
    { label: 'Form Identification Cover' }, //  22-10-2024
  ];

  useLayoutEffect(() => {
    if (_isEmpty(healthForms)) {
      warningToast(
        'You cannot view Form Download until you complete Form Instructions.'
      );
      router.push(ORG_ROUTE.MANAGE_PROGRAMS);
    }
  }, [healthForms]);

  useEffect(() => {
    if (pathname.includes('zip-requests')) {
      setActiveTab(1);
    } else if (pathname.includes('form-identification-cover')) {
      setActiveTab(2);
    } else {
      setActiveTab(0);
    }
  }, [pathname]);

  const handleTabsChange = (newValue: number) => {
    setActiveTab(newValue);
    switch (newValue) {
      case 1:
        router.push(ORG_ROUTE.ZIP_REQUESTS);
        break;
      case 2:
        router.push(ORG_ROUTE.FORM_IDENTIFICATION_COVER);
        break;
      default:
        router.push(ORG_ROUTE.FORM_DOWNLOAD);
        break;
    }
  };

  const moduleNameTitle = (activeTab: number) => {
    switch (activeTab) {
      case 1:
        return 'Zip Request';
      case 2:
        return 'Form Identification Cover';
      default:
        return 'Form Download';
    }
  };

  if (_isEmpty(healthForms)) {
    return;
  }

  return (
    <PageContainer
      moduleTitle={'Programs'}
      pageTitle={'Form Download'}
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
