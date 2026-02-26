// Libraries
import { useState, useMemo } from 'react';
import Stack from '@mui/material/Stack';
import Box from '@mui/material/Box';
import _isEmpty from 'lodash/isEmpty';

// Common Components
import Button from '@/components/Button';
import Tabs from '@/components/Tabs';
import PageContainer from '@/components/Container/pageContainer';
import Summary from './summary';
import QuestionSummary from './questionSummary';

const HealthTable = ({
  loading,
  downloadLoading,
  detailsReport,
  filtersData,
  handleReportDownload,
}: {
  loading: boolean;
  downloadLoading: boolean;
  detailsReport: any;
  filtersData: any;
  handleReportDownload: (values: any, type: number) => void;
}) => {
  const [activeTab, setActiveTab] = useState<number>(0);

  const handleTabsChange = (newValue: number) => {
    setActiveTab(newValue);
  };

  const TabPanel = (() => {
    switch (activeTab) {
      case 1:
        return (
          <QuestionSummary loading={loading} detailsReport={detailsReport} />
        );
      default:
        return <Summary loading={loading} detailsReport={detailsReport} />;
    }
  })();

  const tabsList = useMemo(() => {
    const hasExtraData =
      !_isEmpty(detailsReport?.EHA_data) ||
      !_isEmpty(detailsReport?.HRA_assessment);
    setActiveTab(0);
    return hasExtraData
      ? [{ label: 'Summary' }, { label: 'Question Summary' }]
      : [{ label: 'Summary' }];
  }, [detailsReport]);

  return (
    <PageContainer moduleTitle='' pageTitle={``}>
      <Stack
        direction={{ xs: 'column', md: 'row' }}
        justifyContent='space-between'
        gap={2}
      >
        <Box width='100%'>
          <Tabs
            list={tabsList}
            activeTab={activeTab}
            handleTabChange={handleTabsChange}
            Justifycontent='center'
            indicator={true}
            fullBorderBottom='1px solid #959CA9'
            mb='0'
            mt='0'
          />
        </Box>
        <Button
          onClick={() => handleReportDownload(filtersData, 2)}
          loading={downloadLoading}
          minwidth={'fit-content'}
          text='Download Report'
        />
      </Stack>
      {TabPanel}
    </PageContainer>
  );
};

export default HealthTable;
