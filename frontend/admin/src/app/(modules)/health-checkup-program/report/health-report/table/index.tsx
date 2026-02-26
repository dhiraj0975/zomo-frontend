// Libraries
import { useState } from 'react';
import Box from '@mui/material/Box';
import Grid from '@mui/material/Grid';

// Common Components
import Button from '@/components/Button';
import Tabs from '@/components/Tabs';
import Summary from './summary';
import QuestionSummary from './questionSummary';
import { TableFilterStyled } from '@/styles/common';

// Utils
import { BUTTON_VARIANT_TYPE } from '@common/constants/defaults';

const ViewReport = ({ loading, downloadLoading }: any) => {
  const [activeTab, setActiveTab] = useState(0);

  const TabPanel: any = (() => {
    switch (activeTab) {
      case 1:
        return <QuestionSummary />;
      default:
        return <Summary />;
    }
  })();

  return (
    <Box>
      <Grid
        container
        alignItems='center'
        spacing={2}
        marginTop={4}
        marginBottom={3.75}
        id='download-report-section'
      >
        <Grid size={{ xs: 12, sm: 12, md: 9, lg: 9 }}>
          <Tabs
            list={['Summary', 'Question Summary']}
            activeTab={activeTab}
            handleTabChange={(value: number) => setActiveTab(value)}
          />
        </Grid>
        <Grid size={{ xs: 12, sm: 12, md: 3, lg: 3 }} sx={TableFilterStyled}>
          <Button
            variant={BUTTON_VARIANT_TYPE.CONTAINED}
            text='Download Report'
            // onClick={() =>
            //   downloadReport({
            //     search_str: formik?.values?.search || UNDEFINED,
            //     result_type: 2,
            //   })
            // }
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
