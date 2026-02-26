import Tabs from '@/components/Tabs';
import { useState, Fragment } from 'react';
import _map from 'lodash/map';
import ActivityCharts from './ActivityCharts';
import CampaignDetailsTable from './Table';
import Box from '@mui/material/Box';
import useMediaQuery from '@mui/material/useMediaQuery';
import Stack from '@mui/material/Stack';
import Typography from '@mui/material/Typography';
import CardStyled from '@/components/Card';
import _includes from 'lodash/includes';
import _isEmpty from 'lodash/isEmpty';
import { NULL, SCREEN_SOLUTION } from '@common/constants/defaults';
import { useTranslation } from '@/contexts/LangContext';
import { useFormik } from 'formik';

const RewardData = ({
  viewMoreLoading,
  campaignData,
  rewardData,
  handlePagination,
}: {
  viewMoreLoading: boolean;
  campaignData: any;
  rewardData: any;
  handlePagination: (
    rewardId: number,
    onType: string,
    tabType: number,
    page: number,
    limit: number
  ) => void;
}) => {
  const { t } = useTranslation();

  const isMobile = useMediaQuery(SCREEN_SOLUTION.MOBILE);

  const sortByList: any[] = [
    { id: 1, title: 'A to Z' },
    { id: 2, title: 'Z to A' },
    { id: 3, title: 'Complete (#): Highest to Lowest' },
    { id: 4, title: 'Complete (#): Lowest to Highest' },
    { id: 5, title: 'Complete (%): Highest to Lowest' },
    { id: 6, title: 'Complete (%): Lowest to Highest' },
  ];

  const formik = useFormik({
    initialValues: {
      sortBy: NULL,
    },
    onSubmit: (values) => {
      // Handle form submission logic here
    },
  });

  const getCampaignDataTabs = (data: any) => {
    return _map(data, (data, key) => ({
      label: data.tabName,
      value: key,
    }));
  };

  const [activeTab, setActiveTab] = useState(
    getCampaignDataTabs(rewardData?.tabData)?.[0]?.value || '1'
  );

  const getActiveTabData = _includes(['10', '11', '12', '13'], activeTab);

  return (
    <CardStyled height={'100%'} mb={'0'} pl={0} pr={0} key={rewardData?.id}>
      <Stack
        direction={'row'}
        flexWrap={'wrap'}
        justifyContent={'space-between'}
        paddingX={'1.5rem'}
        alignItems={'center'}
      >
        <Typography variant='h2' fontWeight={500} color='var(--theme-color)'>
          {rewardData?.reward_name}
        </Typography>
      </Stack>
      <Box
        px={'1.5rem'}
        my={{ xs: 2, md: 3 }}
        sx={{
          display: 'flex',
          minWidth: '100% !important',
          bgcolor: 'var(--card-background-color)',
          boxShadow: '0px 4px 4px 0px var(--skeletan-color)',
          borderRadius: '6px',
          height: '60px',
        }}
      >
        <Tabs
          list={getCampaignDataTabs(rewardData?.tabData)}
          activeTab={activeTab}
          handleTabChange={(newValue) => setActiveTab(newValue)}
          Justifycontent='center'
          indicator={true}
          mb={'0'}
          mt={'0'}
          scrollButtons='auto'
          gap={'2rem'}
        />
      </Box>
      {!getActiveTabData && (
        <ActivityCharts
          chartList={rewardData?.tabData?.[activeTab]?.graphData}
        />
      )}
      <Stack gap={{ xs: 2, md: 3 }} marginTop={{ xs: 2, md: 3 }}>
        {getActiveTabData ? (
          <Fragment>
            {_map(
              rewardData?.tabData?.[activeTab]?.rewardData,
              (row, index) => (
                <CampaignDetailsTable
                  key={index}
                  title={row?.reward_name}
                  data={row?.data}
                  filter={campaignData?.filters}
                />
              )
            )}
            {_includes(['10', '11'], activeTab) &&
              rewardData?.tabData?.[activeTab]?.paginationData?.page !==
                rewardData?.tabData?.[activeTab]?.paginationData?.pages && (
                <Typography
                  fontSize='1.125rem'
                  variant='caption1'
                  color='var(--theme-color)'
                  align='center'
                  sx={{
                    textDecoration: 'underline',
                    cursor: 'pointer',
                  }}
                  onClick={() => {
                    handlePagination(
                      rewardData?.id,
                      'loadmore',
                      Number(activeTab),
                      rewardData?.tabData?.[activeTab]?.paginationData?.page +
                        1,
                      10
                    ); // Handle view more click
                  }}
                >
                  {viewMoreLoading ? `${t('Loading')}...` : t('View More')}
                </Typography>
              )}
          </Fragment>
        ) : (
          <Fragment>
            <CampaignDetailsTable
              title={`Wellness Program Access`}
              data={
                campaignData?.defaultActivitys?.tabData?.[activeTab]
                  ?.activityDetails || []
              }
              filter={campaignData?.filters}
              range={campaignData?.range}
            />
            <CampaignDetailsTable
              title={`Wellness Activities`}
              data={rewardData?.tabData?.[activeTab]?.activityDetails}
              filter={campaignData?.filters}
              range={campaignData?.range}
            />
            <CampaignDetailsTable
              title={`Wellness Rewards`}
              data={rewardData?.tabData?.[activeTab]?.allRewardDetails}
              filter={campaignData?.filters}
              range={campaignData?.range}
            />
          </Fragment>
        )}
      </Stack>
    </CardStyled>
  );
};

export default RewardData;
