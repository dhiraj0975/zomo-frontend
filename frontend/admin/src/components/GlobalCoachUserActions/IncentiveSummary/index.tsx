// Libraries
import { useState, useEffect } from 'react';
import Typography from '@mui/material/Typography';
import Box from '@mui/material/Box';
import _map from 'lodash/map';

// Common Components
import DynamicTabs from '@/components/Tabs/dynamicTabs';
import LoadingScreen from '@/components/Loader';
import ParticipationSummary from './ParticipationSummary';

// Utils
import { useServerToast, useErrorToast } from '@/utils/serverError';

// Redux
import { useDispatch, useSelector, RootState } from '@/redux/store';
import { setIncentiveSummary } from '@/redux/slices/administrationSlice';

// API
import { useApiQueries } from '@/api';

const IncentiveSummary = ({ organizationId, userId }: any) => {
  const { getListQuery } = useApiQueries();

  const serverErrorToast = useServerToast();
  const errorToast = useErrorToast('error');

  const dispatch = useDispatch();
  const {
    incentiveSummary,
    incentiveSummary: { campaignsList, campaignTabsList, rewards, usrId },
  } = useSelector((state: RootState) => state.administrationReducer);

  const [loading, setLoading] = useState<boolean>(false);
  const [activeCampaign, setActiveCampaign] = useState<number>(0);
  const [campaignRewardLoading, setCampaignRewardLoading] =
    useState<boolean>(false);

  const getCampaignReward = async (campaignId: number, setInitial: any) => {
    setCampaignRewardLoading(true);
    try {
      const response: any = await getListQuery(
        '/campaign/front/campaign-rewards',
        {
          campaign_id: campaignId,
          company_id: organizationId,
          user_id: userId,
          call_from: 2,
        }
      );
      if (response?.data?.success) {
        dispatch(
          setIncentiveSummary({
            ...setInitial,
            rewards: response?.data?.data,
          })
        );
        return setCampaignRewardLoading(false);
      }
      setCampaignRewardLoading(false);
      serverErrorToast(response);
    } catch (error) {
      setCampaignRewardLoading(false);
      return serverErrorToast(error);
    }
  };

  const getCampaignList = async () => {
    setLoading(true);
    try {
      const response: any = await getListQuery(
        '/campaign/front/current-campaigns',
        {
          company_id: organizationId,
          user_id: userId,
          call_from: 2,
          call_for: 'current',
        }
      );
      if (response?.data?.success) {
        const mappedData = _map(
          response?.data?.data?.data,
          (data: any, index: number) => ({
            label: data?.campaign_name,
            key: index,
          })
        );
        const setInitial = {
          ...incentiveSummary,
          campaignsList: response?.data?.data?.data,
          campaignTabsList: mappedData,
          usrId: userId,
        };
        getCampaignReward(response?.data?.data?.data?.[0]?.id, setInitial);
        return setLoading(false);
      }
      setLoading(false);
      serverErrorToast(response);
    } catch (error) {
      setLoading(false);
      return serverErrorToast(error);
    }
  };

  useEffect(() => {
    if (!userId) {
      setLoading(true);
      return errorToast('User id is required.');
    }
    // if (userId === usrId) return;
    getCampaignList();
  }, []);

  const handleCampaignTabChange = (value: any) => {
    if (campaignRewardLoading) return;
    setActiveCampaign(value);
    getCampaignReward(campaignsList[value]?.id || 0, incentiveSummary);
  };

  if (loading) return <LoadingScreen />;

  return (
    <Box>
      <Typography variant='h2' marginBottom={2.5}>
        Participation Summary
      </Typography>
      <DynamicTabs
        list={campaignTabsList}
        activeTab={activeCampaign}
        handleTabChange={handleCampaignTabChange}
        marginTop={20}
      />
      {_map(rewards?.rewards, (data: any, index: number) => (
        <ParticipationSummary
          key={index}
          rewardLoading={campaignRewardLoading}
          campaignData={rewards}
          data={data}
        />
      ))}
    </Box>
  );
};

export default IncentiveSummary;
