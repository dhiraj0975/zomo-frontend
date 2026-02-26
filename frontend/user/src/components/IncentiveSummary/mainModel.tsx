import { useEffect, useState } from 'react';
import Tabs from '@/components/Tabs';
import CardStyled from '@/components/Card';
import _map from 'lodash/map';
import Box from '@mui/material/Box';
import Skeleton from '@mui/material/Skeleton';
import ViewMore from '../ViewMore';
import SubmittedTable from './Table';
import { NULL } from '@common/constants/defaults';

const MainModel = ({
  data,
  rewardLoading,
  selectedTab,
  campaignData,
  from,
}: any) => {
  const [activeTab, setActiveTab] = useState(0);
  const [tabs, setTabs] = useState([
    { label: 'My Summary' },
    { label: 'Spouse Summary' },
  ]);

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

  const tabPanel = () => {
    switch (activeTab) {
      case 1:
        return (
          <SubmittedTable
            data={data?.spouseActivitys}
            rewardLoading={rewardLoading}
            campaignData={campaignData}
            spouseOrUserReward={data?.spouseReward}
            from={from}
          />
        );
      default:
        return (
          <SubmittedTable
            data={data?.userActivitys}
            rewardLoading={rewardLoading}
            campaignData={campaignData}
            spouseOrUserReward={data?.userReward}
            from={from}
          />
        );
    }
  };

  return (
    <CardStyled
      IncardTitle={
        rewardLoading ? (
          <Skeleton variant='text' width={150} />
        ) : (
          data?.reward_name
        )
      }
      backgroundColor={from === 'org' ? 'var(--theme-opacity-4)' : ''}
    >
      {rewardLoading ? (
        <Skeleton variant='text' width={150} />
      ) : data?.reward_desc ? (
        <Box
          sx={{
            padding: '10px',
            backgroundColor:
              from === 'org'
                ? 'var(--card-background-color)'
                : 'var(--body-background-color)',
            borderRadius: '10px',
            marginTop: '24px',
          }}
        >
          <ViewMore
            description={data?.reward_desc}
            title={data?.reward_name}
            maxChar={65535}
            isResult={true}
            isDisplayReadMore={false}
          />
        </Box>
      ) : (
        NULL
      )}
      <Tabs
        list={tabs}
        activeTab={activeTab}
        Justifycontent='center'
        indicator={true}
        mt={'24px'}
        fullBorderBottom='1px solid var(--input-border-color)'
        handleTabChange={handleTabChange}
        scrollButtons='auto'
        gap={'2rem'}
      />
      {tabPanel()}
    </CardStyled>
  );
};

export default MainModel;
