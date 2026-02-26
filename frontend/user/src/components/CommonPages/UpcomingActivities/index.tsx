// Libraries
import React, { useState, useEffect } from 'react';
import { useRouter, useSearchParams } from 'next/navigation';

// Common Components
import Tabs from '@/components/Tabs';
import PageContainer from '@/components/Container/pageContainer';
import Settings from './Settings';
import ManualActivities from './ManualActivities';

// Utils
import { NULL } from '@common/constants/defaults';
import { Tab, UpcomingActivitiesProps } from './types';

const UpcomingActivities = ({
  organizationId,
  pagePath,
  isReadOnly = false,
}: UpcomingActivitiesProps) => {
  const router = useRouter();

  const searchParams = useSearchParams();
  const tab: any = searchParams.get('tab');
  const currentTab = tab === NULL ? 0 : parseInt(tab);

  const [activeTab, setActiveTab] = useState<number>(currentTab);

  useEffect(() => {
    if (currentTab !== activeTab) {
      setActiveTab(currentTab);
    }
  }, [currentTab]);

  const activityTabs: Tab[] = [
    { label: 'Settings' },
    { label: 'Manual Activities' },
  ];

  const handleTabsChange = (newValue: number) => {
    setActiveTab(newValue);
    router.push(`${pagePath}?tab=${newValue}`);
  };

  const TabPanel = (() => {
    switch (activeTab) {
      case 1:
        return (
          <ManualActivities
            organizationId={organizationId}
            pagePath={pagePath}
            isReadOnly={isReadOnly}
          />
        );
      default:
        return (
          <Settings organizationId={organizationId} isReadOnly={isReadOnly} />
        );
    }
  })();

  return (
    <PageContainer
      moduleTitle='Upcoming Activities'
      pageTitle={activeTab === 0 ? 'Settings' : 'Manual Activities'}
    >
      <Tabs
        list={activityTabs}
        activeTab={activeTab}
        handleTabChange={handleTabsChange}
        Justifycontent='center'
        indicator={true}
        fullBorderBottom='1px solid #959CA9'
        mb='0'
        mt='0'
      />
      {TabPanel}
    </PageContainer>
  );
};

export default UpcomingActivities;
