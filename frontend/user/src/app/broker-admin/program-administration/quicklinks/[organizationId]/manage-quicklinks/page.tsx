'use client';

// Libraries
import { Fragment, useEffect, useState } from 'react';
import { useParams, useRouter, useSearchParams } from 'next/navigation';
import Tabs from '@/components/Tabs';
import _size from 'lodash/size';

// Common Components
import PageContainer from '@/components/Container/pageContainer';
import OrgQuicklinks from './orgQuicklinks';
import GlobalQuicklinks from './globalQuicklinks';

// Utils
import { BROKER_ADMIN_ROUTE } from '@/utils/routeConstant';
import WithRole from '@/utils/withRole';
import { brokerAdminModulesAccess } from '@/utils/allowRoles';
import { EMPTY_STRING, NULL } from '@common/constants/defaults';

const ViewQuickLinks = () => {
  const router = useRouter();

  const searchParams = useSearchParams();

  const tab: any = searchParams.get('tab');
  const currentTab = tab === NULL ? 0 : parseInt(tab);
  const { organizationId } = useParams<any>();

  const pagePath = `${BROKER_ADMIN_ROUTE.QUICK_LINKS}/${organizationId}/manage-quicklinks`;

  const [activeTab, setActiveTab] = useState<number>(currentTab);
  const [companyName, setCompanyName] = useState<string>(EMPTY_STRING);

  useEffect(() => {
    if (currentTab !== activeTab) {
      setActiveTab(currentTab);
    }
  }, [currentTab]);

  const QUICK_LINKS_TABS = [
    {
      label: 'My Organization’s Quicklinks',
    },
    {
      label: 'Global Quicklinks',
    },
  ];

  const handleTabsChange = (newValue: number) => {
    setActiveTab(newValue);
    router.push(`${pagePath}?tab=${newValue}`);
  };

  const TabPanel = (() => {
    switch (activeTab) {
      case 1:
        return (
          <GlobalQuicklinks
            setCompanyName={setCompanyName}
            organizationId={organizationId}
            pagePath={pagePath}
          />
        );
      default:
        return (
          <OrgQuicklinks setCompanyName={setCompanyName} organizationId={organizationId} pagePath={pagePath} />
        );
    }
  })();

  return (
    <Fragment>
      <PageContainer
        moduleTitle={`Quick Link List of ${companyName}`}
        pageTitle=''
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
        {TabPanel}
      </PageContainer>
    </Fragment>
  );
};

export default WithRole(
  ViewQuickLinks,
  brokerAdminModulesAccess.programAdministration.quickLinks.managerQuickLinks
);
