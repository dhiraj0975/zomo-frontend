// Libraries
import { useState, useEffect } from 'react';
import { useRouter, useSearchParams } from 'next/navigation';

// Common Components
import Tabs from '@/components/Tabs';
import PageContainer from '@/components/Container/pageContainer';
import CustomPointList from './CustomPointsList';
import UploadPointCensus from './UploadPointCensus';

// Utils
import { EMPTY_STRING, NULL } from '@common/constants/defaults';
import { Tab } from './types';

const UpcomingActivities = ({
  organizationId,
  pagePath,
}: {
  organizationId: number;
  pagePath: string;
}) => {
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
    { label: 'Custom Points List' },
    { label: 'Upload Point Census' },
  ];

  const handleTabsChange = (newValue: number) => {
    setActiveTab(newValue);
    router.push(`${pagePath}?tab=${newValue}`);
  };

  const TabPanel = (() => {
    switch (activeTab) {
      case 1:
        return (
          <UploadPointCensus
            organizationId={organizationId}
            pagePath={pagePath}
          />
        );
      default:
        return (
          <CustomPointList
            organizationId={organizationId}
            pagePath={pagePath}
          />
        );
    }
  })();

  return (
    <PageContainer
      moduleTitle='Manager Incentives for'
      // moduleTitle={`Form Instructions for ${
      //         healthInstructionData?.company?.company_name || EMPTY_STRING
      //       }`}
      pageTitle={activeTab === 0 ? 'Custom Points List' : 'Upload Point Census'}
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
