'use client';

import { Fragment, useEffect, useState } from 'react';
import MainModel from './mainModel';
import Tabs from '@/components/Tabs';
import { useFormik } from 'formik';
import { useTranslation } from '@/contexts/LangContext';
import SwitchButton from '@/components/Switch';
import Box from '@mui/material/Box';
import Skeleton from '@mui/material/Skeleton';
import Stack from '@mui/material/Stack';
import Typography from '@mui/material/Typography';
import CardStyled from '@/components/Card';
import _map from 'lodash/map';
import _includes from 'lodash/includes';
import { useRouter, useSearchParams } from 'next/navigation';
import {
  getCampaignRewardData,
  getPaticipationSummaryData,
  setPaticipationSummaryData,
  setCampaignRewardData,
} from '@/redux/slices/dashboardSlice';
import { dispatch, RootState, useSelector } from '@/redux/store';
import _isEmpty from 'lodash/isEmpty';
import useAuth from '@/contexts/useAuth';
import _foreach from 'lodash/forEach';
import { NoDataFoundSvg } from '@/images/common/comminSvgFile';
import CustomTable from '@/components/Table';
import TableRowsLoader from '@/components/Table/tableRowsLoader';
import { useApiQueries } from '@/api';

const IncentiveSummary = ({
  org_id,
  user_id,
  from,
  pagePath,
}: {
  org_id?: any;
  user_id?: any;
  from?: string;
  pagePath?: string;
}) => {
  const { getListQuery } = useApiQueries();
  const searchParams = useSearchParams();
  const period: any = searchParams.get('period');
  const teb: any = searchParams.get('tab');
  const pageTab: any = searchParams.get('pageTab');
  const [switchValue, setSwitchValue] = useState(period === '1' ? 1 : 0);
  const [activeTab, setActiveTab] = useState(teb ? parseInt(teb) : 0);
  const router = useRouter();
  const { t } = useTranslation();
  const { user } = useAuth();
  const [tabList, setTabList] = useState<any>([]);

  const { pluginData: activePlugins } = useSelector(
    (state: RootState) => state.UserPlugin
  );
  const {
    participationSummaryLoading,
    participationSummaryData,
    campaignRewardLoading,
    campaignRewardData,
  } = useSelector((state: RootState) => state.dashboardReducer);

  useEffect(() => {
    setSwitchValue(0);
    if (!_includes(activePlugins, 'Incentive')) return;
    dispatch(
      getPaticipationSummaryData(getListQuery, {
        company_id: org_id || user?.org_id,
        user_id: user_id,
        call_from: 2,
        call_for: 'current',
      })
    );

    return () => {
      dispatch(setPaticipationSummaryData({}));
      dispatch(setCampaignRewardData({}));
    };
  }, []);

  const CampaignRewardCalling = async (payload?: any) => {
    if (
      _includes(activePlugins, 'Incentive') &&
      !_isEmpty(participationSummaryData?.data) &&
      !participationSummaryLoading
    ) {
      await dispatch(getCampaignRewardData(getListQuery, payload));
    }
  };

  const participationSummarycall = (currentTab: any) => {
    if (!_isEmpty(participationSummaryData?.data)) {
      CampaignRewardCalling({
        company_id: org_id || user?.org_id,
        user_id: user_id,
        call_from: 2,
        campaign_id: participationSummaryData?.data?.[currentTab]?.id || 0,
      });
    }
  };

  useEffect(() => {
    if (
      participationSummaryData &&
      participationSummaryData?.data?.length > 0
    ) {
      participationSummarycall(activeTab);
    }
  }, [participationSummaryData, activeTab]);

  const handleSwitchChange = (newValue: number) => {
    setActiveTab(0);
    router.push(
      from === 'org'
        ? `${pagePath}?pageTab=${pageTab}&tab=0`
        : `/incentive-summary/?tab=0&period=${newValue}`
    );
    setSwitchValue(newValue);
    if (!_includes(activePlugins, 'Incentive')) return;
    dispatch(
      getPaticipationSummaryData(getListQuery, {
        company_id: org_id || user?.org_id,
        user_id: user_id,
        call_from: 2,
        call_for: newValue === 0 ? 'current' : 'BLANK',
      })
    );
  };

  const handleTabChange = (value: any) => {
    router.push(
      from === 'org'
        ? `${pagePath}?pageTab=${pageTab}&tab=${
            value?.key === undefined ? 0 : value?.key
          }`
        : `/incentive-summary/?tab=${
            value?.key === undefined ? 0 : value?.key
          }&period=${switchValue}`
    );
    setActiveTab(value?.key === undefined ? 0 : value?.key);
  };

  const formik = useFormik({
    initialValues: {
      period: '',
    },
    onSubmit: (values: any) => {},
  });

  useEffect(() => {
    if (_isEmpty(participationSummaryData?.data)) return;
    setTabList(
      _map(participationSummaryData?.data, (data, index) => ({
        label: data?.tab_titled,
        key: index,
      }))
    );
  }, [participationSummaryData]);

  return (
    <Fragment>
      <Stack
        direction='row'
        alignItems='center'
        justifyContent={'space-between'}
        my={from === 'org' ? 0 : 2}
      >
        <Typography variant='h2' fontWeight={500} color={'var(--theme-color)'}>
          {from === 'org' ? '' : t('Incentive Summary')}
        </Typography>
        <Stack direction={'row'} alignItems={'center'}>
          <Typography
            fontWeight={switchValue === 0 ? 500 : 400}
            mr={{ xs: 1, md: 1.75 }}
            color={
              switchValue === 0
                ? 'var(--primary-button-background-color)'
                : 'var(--module-card-light-text-color)'
            }
            textAlign={'right'}
          >
            {t('Current')}{' '}
            <Typography
              component={'span'}
              fontWeight={'inherit'}
              color='inherit'
              display={{ xs: 'none', md: 'inline' }}
            >
              {t('Year')}
            </Typography>
          </Typography>
          <SwitchButton
            checked={switchValue === 1}
            onSwitchChange={(newValue: any) => {
              handleSwitchChange(newValue ? 1 : 0);
            }}
            value={switchValue}
            inModulesuse={true}
          />
          <Typography
            fontWeight={switchValue === 1 ? 500 : 400}
            color={
              switchValue === 1
                ? 'var(--primary-button-background-color)'
                : 'var(--module-card-light-text-color)'
            }
          >
            {t('Previous')}{' '}
            <Typography
              component={'span'}
              fontWeight={'inherit'}
              color='inherit'
              display={{ xs: 'none', md: 'inline' }}
            >
              {t('Year')}
            </Typography>
          </Typography>
        </Stack>
      </Stack>
      {participationSummaryLoading || campaignRewardLoading ? (
        <Fragment>
          <CardStyled
            p='0px 24px 0px 24px'
            mb='24'
            backgroundColor={from === 'org' ? 'var(--theme-opacity-4)' : ''}
          >
            <Stack direction='row' spacing={2}>
              <Skeleton height={60} width='10%' />
              <Skeleton height={60} width='10%' />
              <Skeleton height={60} width='10%' />
            </Stack>
          </CardStyled>
          <CardStyled
            p='24px'
            maxHeight='calc(100vh - 200px)'
            backgroundColor={from === 'org' ? 'var(--theme-opacity-4)' : ''}
          >
            <Skeleton height='100%' width='20%' />
            <Stack direction='row' spacing={2}>
              <Skeleton height={60} width='10%' />
              <Skeleton height={60} width='10%' />
            </Stack>
            <CustomTable>
              <TableRowsLoader columnNum={8} rowsNum={5} />
            </CustomTable>
          </CardStyled>
        </Fragment>
      ) : participationSummaryData?.data?.length > 0 ? (
        <Fragment>
          <Box
            sx={{
              display: 'flex',
              minWidth: '100% !important',
              bgcolor:
                from === 'org'
                  ? 'var(--theme-opacity-4)'
                  : 'var(--card-background-color)',
              boxShadow:
                from === 'org'
                  ? 'none'
                  : '0px 4px 4px 0px var(--skeletan-color)',
              padding: '0 20px',
              borderRadius: '12px',
              height: '60px',
              mb: from === 'org' ? 0 : '24px',
            }}
          >
            <Tabs
              list={tabList}
              activeTab={activeTab}
              handleTabChange={(value: number) => handleTabChange(value)}
              Justifycontent='center'
              indicator={true}
              mb={'0'}
              mt={'0'}
              gap={'2rem'}
              scrollButtons='auto'
            />
          </Box>
          {campaignRewardLoading || participationSummaryLoading ? (
            <CardStyled
              p='24px'
              maxHeight='calc(100vh - 200px)'
              backgroundColor={from === 'org' ? 'var(--theme-opacity-4)' : ''}
            >
              <Skeleton height='100%' width='20%' />
              <Stack direction='row' spacing={2}>
                <Skeleton height={60} width='10%' />
                <Skeleton height={60} width='10%' />
              </Stack>
              <CustomTable>
                <TableRowsLoader columnNum={8} rowsNum={5} />
              </CustomTable>
            </CardStyled>
          ) : (
            _map(campaignRewardData?.rewards, (reward, index) => (
              <MainModel
                key={index}
                data={reward}
                rewardLoading={
                  campaignRewardLoading || participationSummaryLoading
                }
                selectedTab={activeTab}
                campaignData={campaignRewardData}
                from={from}
              />
            ))
          )}
        </Fragment>
      ) : (
        <CardStyled
          p='24px'
          boxShadow={
            from === 'org' ? 'none' : '0px 4px 4px 0px var(--skeletan-color)'
          }
          backgroundColor={from === 'org' ? 'var(--theme-opacity-4)' : ''}
          mb={'0'}
        >
          <Box textAlign='center'>
            <NoDataFoundSvg line1='There are' line2='no rewards' />
          </Box>
        </CardStyled>
      )}
    </Fragment>
  );
};

export default IncentiveSummary;
