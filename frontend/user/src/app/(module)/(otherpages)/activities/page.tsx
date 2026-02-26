'use client';

import React, { Fragment, useEffect, useState } from 'react';
import CardStyled from '@/components/Card';
import useLangTranslation from '@/contexts/useLangTranslation';
import { useRouter } from 'next/navigation';
import _map from 'lodash/map';
import _isempty from 'lodash/isEmpty';
import _filter from 'lodash/filter';
import _forEach from 'lodash/forEach';
import { useErrorToast, useServerToast } from '@/utils/serverError';
import useAuth from '@/contexts/useAuth';
import UserContainer from '@/components/Container/userContainer';
import NavbarMenuFilter from '@/components/Header/NavbarMenuFilter';
import { dispatch, RootState, useSelector } from '@/redux/store';
import { getActivites } from '@/redux/slices/dashboardSlice';
import Tabs from '@/components/Tabs';
import { NoDataFoundSvg } from '@/images/common/comminSvgFile';
import ZomoLoadingScreen from '@/components/Zomo_Loading';
import { NULL, UNDEFINED } from '@common/constants/defaults';
import Box from '@mui/material/Box';
import { TabDesign, WithoutTabDesign } from './Common';
import Typography from '@mui/material/Typography';
import { useTranslation } from '@/contexts/LangContext';
import { useApiQueries } from '@/api';

const ActivitiesModule = () => {
  const { getListQuery } = useApiQueries();
  useLangTranslation({
    menu: ['Activities'],
    sub_menu: {
      Activities: ['Activities'],
    },
  });
  const { user } = useAuth();
  const { t } = useTranslation();
  const { dataManagerList } = NavbarMenuFilter();
  const [loading, setLoading] = useState(false);
  const [activeTab, setActiveTab] = useState(0);
  const successToast = useErrorToast('success');
  const [customName, setCustomName] = useState('');
  const errorToast = useErrorToast('error');
  const serverErrorToast = useServerToast();
  const router = useRouter();
  const { activityError, activityData, activityLoading } = useSelector(
    (state: RootState) => state.dashboardReducer
  );

  useEffect(() => {
    if (_isempty(activityData) && !activityLoading) {
      dispatch(
        getActivites(getListQuery, {
          company_id: user?.org_id,
          department_id: user?.department_id,
          location_id: user?.location,
        })
      );
    }
  }, [activityData]);

  useEffect(() => {
    if (activityError) {
      serverErrorToast(activityError);
    }
  }, [activityError]);

  const findSubmenuDetails = () => {
    if (!_isempty(dataManagerList)) {
      _forEach(dataManagerList, (menuItem) => {
        if (menuItem?.Mainmenuname === 'Activities') {
          setCustomName(menuItem?.Mainmenucustomname || menuItem?.Mainmenuname);
        }
      });
    }
  };
  useEffect(() => {
    findSubmenuDetails();
  }, [dataManagerList]);

  const handleTabChange = (value: number) => {
    setActiveTab(value);
  };

  const transformedTabs = _map(activityData?.datas, (label: any) => ({
    label: label?.tab_title,
    icon: undefined,
  }));
  const filteredData = (Data: any[]) =>
    _filter(Data, (data) => !_isempty(data?.formType));

  return (
    <UserContainer pageTitle={'Activities'} plugin={'Incentive'}>
      <CardStyled
        ModelTitle={t(`Activities_${user?.org_id}`, customName || 'Activities')}
      >
        {activityLoading ? (
          <ZomoLoadingScreen />
        ) : activityData.length === 0 || activityData === UNDEFINED ? (
          <Box
            sx={{
              display: 'flex',
              justifyContent: 'center',
              alignItems: 'center',
              height: 'auto',
              flexDirection: 'column',
            }}
          >
            <NoDataFoundSvg line1='No Campaign' line2='Found' />
          </Box>
        ) : activityData?.tabSetting === 0 &&
          activityData?.showCompletionDate !== 1 ? (
          <>
            <Typography fontSize='1.5rem' fontWeight={500} mb={3}>
              {activityData?.pageTitle}
            </Typography>
            <WithoutTabDesign activityData={activityData} />
          </>
        ) : (
          <Fragment>
            {activityData?.tabSetting === 1 &&
              activityData?.showCompletionDate === 1 && (
                <Tabs
                  list={transformedTabs}
                  activeTab={activeTab}
                  alignItems='center'
                  fullBorderBottom='1px solid var(--input-border-color)'
                  orientation='horizontal'
                  handleTabChange={handleTabChange}
                  minheight={0}
                  minWidth={'70px'}
                  Justifycontent={'center'}
                  scrollButtons={'auto'}
                  indicator={true}
                  mt={0}
                />
              )}

            <TabDesign
              activityData={
                activityData?.tabSetting === 0
                  ? filteredData(activityData?.datas ?? [])
                  : filteredData(
                      activityData?.datas?.[activeTab]?.activitys ?? []
                    )
              }
              dateTitle={activityData?.dateTitle}
            />
          </Fragment>
        )}
      </CardStyled>
    </UserContainer>
  );
};

export default ActivitiesModule;
