// Libraries
import { useState, useEffect, Fragment } from 'react';
import Typography from '@mui/material/Typography';
import Skeleton from '@mui/material/Skeleton';
import Box from '@mui/material/Box';
import Stack from '@mui/material/Stack';

// Common Components
import DynamicTabs from '@/components/Tabs/dynamicTabs';
import Table from './table';

const ParticipationSummary = ({ rewardLoading, campaignData, data }: any) => {
  const [activeTab, setActiveTab] = useState(0);
  const [tabs, setTabs] = useState([
    { label: 'My Summary' },
    { label: 'Spouse Summary' },
  ]);

  useEffect(() => {
    setActiveTab(0);
  }, [rewardLoading]);

  useEffect(() => {
    setTabs([
      ...(campaignData?.userShow === 1
        ? [{ label: campaignData?.userTabName || 'My Summary' }]
        : []),
      ...(campaignData?.spouseShow === 1
        ? [{ label: campaignData?.spouseTabName || 'Spouse Summary' }]
        : []),
    ]);
  }, [campaignData]);

  const handleTabChange = (value: number) => {
    setActiveTab(value);
  };

  const TabPanel: any = (() => {
    switch (activeTab) {
      case 1:
        return (
          <Table
            data={data?.spouseActivitys}
            rewardLoading={rewardLoading}
            campaignData={campaignData}
            spouseOrUserReward={data?.spouseReward}
          />
        );
      default:
        return (
          <Table
            data={data?.userActivitys}
            rewardLoading={rewardLoading}
            campaignData={campaignData}
            spouseOrUserReward={data?.userReward}
          />
        );
    }
  })();

  return (
    <Box
      padding={2}
      marginTop={3.7}
      sx={{
        backgroundColor: 'var(--color-white)',
        border: '1px solid var(--color-table-border)',
        padding: 2,
      }}
    >
      {rewardLoading ? (
        <Fragment>
          <Skeleton height={30} width='20%' />
          <Stack direction='row' spacing={2}>
            <Skeleton height={80} width='10%' sx={{ borderRadius: '8px' }} />
            <Skeleton height={80} width='10%' sx={{ borderRadius: '8px' }} />
          </Stack>
        </Fragment>
      ) : (
        <Fragment>
          <Typography variant='h2' fontSize={18} marginBottom={2}>
            {data?.reward_name}
          </Typography>
          <DynamicTabs
            list={tabs}
            activeTab={activeTab}
            handleTabChange={handleTabChange}
          />
        </Fragment>
      )}
      {TabPanel}
    </Box>
  );
};

export default ParticipationSummary;
