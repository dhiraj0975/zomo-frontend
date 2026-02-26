'use client';

//library
import React, { Fragment, useEffect, useLayoutEffect, useState } from 'react';
import _map from 'lodash/map';
import _set from 'lodash/set';
import _get from 'lodash/get';
import _includes from 'lodash/includes';
import Grid from '@mui/material/Grid';
import Box from '@mui/material/Box';
import Skeleton from '@mui/material/Skeleton';
import Stack from '@mui/material/Stack';

// local
import Tabs from '@/components/Tabs';
import useLangTranslation from '@/contexts/useLangTranslation';
import WithRole from '@/utils/withRole';
import { UNDEFINED } from '@common/constants/defaults';
import useAuth from '@/contexts/useAuth';
import {
  setPaticipationSummaryDashLoading,
  getPaticipationSummaryDashData,
  setOrgDashboardData,
} from '@/redux/slices/dashboardSlice';
import { RootState, useDispatch, useSelector } from '@/redux/store';
import _isEmpty from 'lodash/isEmpty';
import _size from 'lodash/size';
import { useServerToast } from '@/utils/serverError';
import RewardData from './components/RewardData';
import { NoDataFoundSvg } from '@/images/common/comminSvgFile';
import PageContainer from '@/components/Container/pageContainer';
import CardStyled from '@/components/Card';
import { orgDashboardListData } from '@/redux/actions/oragnizationActions/incentive';
import Filter from './components/Filter';
import Meta from '@/utils/meta';
import { getDateFormat } from '@common/helpers/date';
import { useApiQueries } from '@/api';
import { modulesAccess } from '@/utils/allowRoles';

const OrganizationDashboard = () => {
  const { getListQuery } = useApiQueries();
  useLangTranslation({
    menu: ['OrgAdmin'],
    sub_menu: {
      OrgAdmin: ['Menu', 'Dashboard'],
    },
  });
  const dispatch = useDispatch();
  const { user } = useAuth();

  const { pluginData: activePlugins } = useSelector(
    (state: RootState) => state.UserPlugin
  );
  const {
    participationSummaryDashLoading,
    participationSummaryDashData,
    participationSummaryDashMessage,
    orgDashboardData,
  } = useSelector((state: RootState) => state.dashboardReducer);

  const serverErrorToast = useServerToast();
  const [loading, setLoading] = useState<boolean>(false);
  const [tabList, setTabList] = useState<any>([]);
  const [allFilters, setAllFilters] = useState<any>({});
  const [viewMoreLoading, setViewMoreLoading] = useState<boolean>(false);
  const [activeTab, setActiveTab] = useState(
    !_isEmpty(participationSummaryDashData?.data)
      ? participationSummaryDashData?.data?.[0]?.id
      : 0
  );

  useLayoutEffect(() => {
    dispatch(setPaticipationSummaryDashLoading(true));
  }, []);

  useEffect(() => {
    if (
      _includes(activePlugins, 'Incentive') &&
      _isEmpty(participationSummaryDashData?.data)
    ) {
      dispatch(
        getPaticipationSummaryDashData(getListQuery, {
          company_id: user.org_id,
          call_from: 4,
          call_for: 'current',
          assign_org: user?.assign_org,
        })
      );
    } else if (!_isEmpty(activePlugins)) {
      dispatch(setPaticipationSummaryDashLoading(false));
    }
  }, [activePlugins]);

  useEffect(() => {
    if (
      _isEmpty(participationSummaryDashData?.data) &&
      participationSummaryDashMessage
    ) {
      serverErrorToast(participationSummaryDashMessage);
    }
  }, [participationSummaryDashMessage]);

  useEffect(() => {
    if (_isEmpty(participationSummaryDashData?.data)) return;
    setActiveTab(participationSummaryDashData?.data?.[0]?.id);

    setTabList(
      _map(participationSummaryDashData?.data, (data) => ({
        label: data.campaign_name,
        value: data.id,
      }))
    );
  }, [participationSummaryDashData?.data]);

  useEffect(() => {
    if (_isEmpty(participationSummaryDashData?.data)) return;
    const data = _get(orgDashboardData, activeTab)?.rewards;
    if (data && !data?.filters) return;
    activeTab && refreshData(activeTab);
  }, [activeTab]);

  const refreshData = async (campaign_id: number, filters?: any) => {
    if (!campaign_id) return;

    setLoading(true);
    const response = await orgDashboardListData(getListQuery, {
      company_id: user.org_id,
      campaign_id,
      ...filters,
      assign_org: user?.assign_org,
    });
    if (response?.success === 1) {
      const updatedOrgDashboardData = { ...orgDashboardData };
      _set(updatedOrgDashboardData, campaign_id, {
        ...response?.data,
        filters,
      });
      dispatch(setOrgDashboardData(updatedOrgDashboardData));
    } else {
      serverErrorToast(response);
    }
    setLoading(false);
  };

  const handleViewMore = async (campaign_id: number, filters?: any) => {
    if (!campaign_id) return;
    setViewMoreLoading(true);
    const response = await orgDashboardListData(getListQuery, {
      company_id: user.org_id,
      campaign_id,
      ...filters,
      assign_org: user?.assign_org,
    });
    if (response?.success === 1) {
      const getData: any =
        _get(orgDashboardData, [
          activeTab,
          'rewards',
          filters?.rewardId,
          'tabData',
          filters?.tabType,
        ]) || {};
      const newUpdate = {
        ...getData,
        paginationData: response?.data?.paginationData,
        rewardData: _map(getData?.rewardData || [], (item, index) => ({
          ...item,
          data: {
            ...item?.data,
            ...response?.data?.rewardData?.[index]?.data,
          },
        })),
      };
      const updatedOrgDashboardData = {
        ...orgDashboardData,
        [activeTab]: {
          ...orgDashboardData?.[activeTab],
          rewards: {
            ...orgDashboardData?.[activeTab]?.rewards,
            [filters.rewardId]: {
              ...orgDashboardData?.[activeTab]?.rewards?.[filters.rewardId],
              tabData: {
                ...orgDashboardData?.[activeTab]?.rewards?.[filters.rewardId]
                  ?.tabData,
                [filters.tabType]: newUpdate,
              },
            },
          },
        },
      };
      dispatch(setOrgDashboardData(updatedOrgDashboardData));
    } else {
      serverErrorToast(response);
    }
    setViewMoreLoading(false);
  };

  const handleFilterSubmit = (values: any) => {
    const filters = {
      searchType: values.searchType?.id || UNDEFINED,
      firstStartDate: getDateFormat(values.firstStartDate) || UNDEFINED,
      firstEndDate: getDateFormat(values.firstEndDate) || UNDEFINED,
      secondStartDate: getDateFormat(values.secondStartDate) || UNDEFINED,
      secondEndDate: getDateFormat(values.secondEndDate) || UNDEFINED,
    };
    setAllFilters(filters);
    refreshData(activeTab, filters);
  };

  const handleFilterReset = () => {
    if (!_get(orgDashboardData, activeTab)?.filters) return;
    refreshData(activeTab);
  };

  const notFound = () => {
    return (
      <CardStyled>
        <Stack justifyContent={'center'} alignItems={'center'} width={'100%'}>
          <NoDataFoundSvg line1='No Data' line2='Found' />
        </Stack>
      </CardStyled>
    );
  };

  if (participationSummaryDashLoading) {
    return (
      <Fragment>
        <Skeleton variant='rectangular' width='100%' height='60px' />
        <Skeleton variant='rectangular' width='100%' height='100px' />
        <Skeleton variant='rectangular' width='100%' height='300px' />
      </Fragment>
    );
  }

  return (
    <Stack gap={{ xs: 2, md: 3 }}>
      <Meta title={'Organization Dashboard'} description='' />
      {!_isEmpty(participationSummaryDashData?.data) ? (
        <Fragment>
          <Box
            sx={{
              display: 'flex',
              minWidth: '100% !important',
              bgcolor: 'var(--card-background-color)',
              boxShadow: '0px 4px 4px 0px var(--skeletan-color)',
              padding: '0 20px',
              borderRadius: '6px',
              height: '60px',
            }}
          >
            <Tabs
              list={tabList}
              activeTab={activeTab}
              handleTabChange={(newValue) => {
                setActiveTab(newValue);
              }}
              Justifycontent='center'
              indicator={true}
              mb={'0'}
              mt={'0'}
              gap={'2rem'}
              scrollButtons='auto'
            />
          </Box>

          <Stack
            direction={'row'}
            justifyContent={'space-between'}
            flexWrap={'wrap'}
            alignItems={'flex-end'}
            gap={'14px'}
          >
            <Filter
              handleSubmit={handleFilterSubmit}
              handleReset={handleFilterReset}
              campaign_id={activeTab}
            />
          </Stack>
          {loading ? (
            <PageContainer moduleTitle='' pageTitle={''}>
              <Skeleton variant='rectangular' width='100%' height='60px' />
              <Skeleton variant='text' width='100%' />
              <Grid container spacing={{ xs: 2, md: 3 }}>
                {_map([1, 2, 3, 4], (data) => (
                  <Grid size={{ xs: 12, sm: 6, md: 3 }} key={data}>
                    <Skeleton
                      variant='rectangular'
                      width='100%'
                      height='95px'
                    />
                  </Grid>
                ))}
              </Grid>
              <Skeleton variant='rectangular' width='100%' height='200px' />
            </PageContainer>
          ) : (
            _map(_get(orgDashboardData, activeTab)?.rewards, (rewardData) => (
              <Fragment key={rewardData?.id}>
                <RewardData
                  viewMoreLoading={viewMoreLoading}
                  campaignData={_get(orgDashboardData, activeTab)}
                  rewardData={rewardData}
                  handlePagination={(
                    rewardId: number,
                    onType: string,
                    tabType: number,
                    page: number,
                    limit: number
                  ) => {
                    handleViewMore(activeTab, {
                      ...allFilters,
                      rewardId: rewardId,
                      onType: onType,
                      tabType: tabType,
                      page: page,
                      limit: limit,
                    });
                  }}
                />
              </Fragment>
            ))
          )}
        </Fragment>
      ) : (
        notFound()
      )}
    </Stack>
  );
};

export default WithRole(OrganizationDashboard, modulesAccess.dashboard);
