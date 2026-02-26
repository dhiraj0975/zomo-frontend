// Libraries
import { useState, useMemo } from 'react';
import Box from '@mui/material/Box';
import Grid from '@mui/material/Grid';
import _includes from 'lodash/includes';
import _isEmpty from 'lodash/isEmpty';

// Common Components
import Button from '@/components/Button';
import Tabs from '@/components/Tabs';
import Summary from './summary';
import QuestionSummary from './questionSummary';
import EHAQuestionSummary from './EHAQuestionSummary';
import { TableFilterStyled } from '@/styles/common';

// Utils
import { REPORT_TYPE } from '@/components/Report/mockData';
import { BUTTON_VARIANT_TYPE } from '@common/constants/defaults';

const ViewReport = ({
  reportId,
  loading,
  detailsReport,
  downloadLoading,
  downloadReport,
}: any) => {
  const [activeTab, setActiveTab] = useState(0);

  const TabPanel: any = (() => {
    switch (activeTab) {
      case 1:
        return (
          <QuestionSummary
            reportId={reportId}
            loading={loading}
            detailsReport={detailsReport}
          />
        );
      case 2:
        return (
          <EHAQuestionSummary loading={loading} detailsReport={detailsReport} />
        );
      default:
        return (
          <Summary
            reportId={reportId}
            loading={loading}
            detailsReport={detailsReport}
          />
        );
    }
  })();

  const tabsList = useMemo(() => {
    const hasEHAData = !_isEmpty(detailsReport?.EHA_data);
    const hasHRAData = !_isEmpty(detailsReport?.HRA_assessment);
    const hasExtraData = hasEHAData || hasHRAData;
    const isEHAReport = reportId === REPORT_TYPE.HRA_EHA && hasEHAData;
    const tabs: string[] = ['Summary'];
    if (hasExtraData) {
      tabs.push('Question Summary');
    }
    if (isEHAReport) {
      tabs.push('EHA Question Summary');
    }
    setActiveTab(0);
    return tabs;
  }, [detailsReport, reportId]);

  return (
    <Box>
      <Grid
        container
        alignItems='center'
        spacing={2}
        marginTop={4}
        marginBottom={activeTab === 0 ? 0 : 3.75}
        id='download-report-section'
      >
        <Grid size={{ xs: 12, sm: 12, md: 9, lg: 9 }}>
          <Tabs
            list={tabsList}
            activeTab={activeTab}
            handleTabChange={(value: number) => setActiveTab(value)}
          />
        </Grid>
        <Grid size={{ xs: 12, sm: 12, md: 3, lg: 3 }} sx={TableFilterStyled}>
          <Button
            variant={BUTTON_VARIANT_TYPE.CONTAINED}
            text='Download Report'
            onClick={() =>
              downloadReport({
                result_type: 2,
              })
            }
            loading={downloadLoading}
            width={150}
          />
        </Grid>
      </Grid>
      {TabPanel}
    </Box>
  );
};

export default ViewReport;
