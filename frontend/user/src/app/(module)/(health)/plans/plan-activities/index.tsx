'use client';

// React
import React, { Fragment, useEffect, useRef, useState } from 'react';

// Next.js
import Image from 'next/image';

// MUI Components
import Box from '@mui/material/Box';
import Grid from '@mui/material/Grid';
import Stack from '@mui/material/Stack';
import Typography from '@mui/material/Typography';
import useMediaQuery from '@mui/material/useMediaQuery';
import CheckCircleIcon from '@mui/icons-material/CheckCircle';
import CheckCircleOutlineRoundedIcon from '@mui/icons-material/CheckCircleOutlineRounded';
import EventIcon from '@mui/icons-material/Event';

// Lodash
import _filter from 'lodash/filter';
import _find from 'lodash/find';
import _map from 'lodash/map';

import styled from '@emotion/styled';

// Contexts and Redux
import { useTranslation } from '@/contexts/LangContext';
import { dispatch, RootState, useSelector } from '@/redux/store';
import { setActivitiesVisible } from '@/redux/slices/myPlanSlice';

// Components
import AllActivities from '../all-activities';
import ChipStyled from '@/components/Chip';
import FallbackImage from '@/components/FallBackImage/FallBackImg';
import ProgressBar from '@/components/ProgressBar';
import ViewMore from '@/components/ViewMore';

// Helpers and Constants
import { getColorFromRoot } from '@common/helpers/colors';
import { NULL, SCREEN_SOLUTION } from '@common/constants/defaults';

// Assets
import { SelectIcon } from '@/images/icons/input';
const TabBox = styled(Box)<{
  active: boolean;
  themeMode: string;
  isMobile: boolean;
}>(({ active, themeMode, isMobile }) => ({
  position: 'relative',
  backgroundColor: active
    ? themeMode === 'dark'
      ? '#00161E'
      : `${getColorFromRoot('--primary-button-background-color')}0d`
    : 'transparent',
  overflow: 'visible',
  marginRight: !isMobile ? '14px' : '0px',
}));

const ArrowBox = styled(Box)<{ themeMode: string }>(({ themeMode }) => ({
  position: 'absolute',
  top: '20px',
  right: '-14px',
  width: 0,
  height: 0,
  borderTop: '15px solid transparent',
  borderBottom: '15px solid transparent',
  borderLeft: `15px solid ${
    themeMode === 'dark'
      ? '#00161E'
      : `${getColorFromRoot('--primary-button-background-color')}0d`
  }`,
  zIndex: 10,
}));
// Wrapper for left side (Tabs design)
const ActivitiesGrid = styled(Grid)<{ isMobile: boolean }>`
  direction: ${({ isMobile }) => (isMobile ? 'inherit' : 'rtl')};
  max-height: 700px;
  overflow: auto;
  position: relative;
`;

// Inner box for Tabs with corrected text direction
const TabsWrapper = styled(Box)<{ isMobile: boolean }>`
  direction: ${({ isMobile }) => (isMobile ? 'inherit' : 'ltr')};
`;

// Right side wrapper for AllActivities section
const ActivityContent = styled(Box)<{ activitiesVisible: boolean }>`
  max-height: ${({ activitiesVisible }) =>
    activitiesVisible ? '700px' : '100%'};
  overflow-y: auto;
  overflow-x: hidden;
`;
// Styled Image for Tabs
const StyledTabImage = styled(FallbackImage)`
  width: 100%;
  max-width: 4.625rem;
  height: auto;
  max-height: 4.625rem;
`;
// Styled Chip for Plan Labels
const DateInfoWrapper = styled(Typography)`
  display: inline-flex;
  align-items: center;
  line-height: 1;
  color: var(--module-card-light-text-color);

  .event-icon {
    font-size: 1.125rem;
  }

  .date-text {
    font-weight: 400;
    font-size: 0.875rem;
    margin-left: 0.5rem;
    vertical-align: bottom;
  }
`;
// Styled Chip for Plan Labels
const StatusIconWrapper = styled('span')`
  position: absolute;
  right: 24px;
  top: 24px;

  .icon-complete {
    font-size: 2rem;
    color: var(--progress-bar-color);
  }

  .icon-incomplete {
    font-size: 2rem;
    color: var(--body-text-color);
  }
`;
const PlanActivities = ({ list, getplans, id }: any) => {
  const { t } = useTranslation();
  const isMobile = useMediaQuery(SCREEN_SOLUTION.MOBILE);
  const isTab = useMediaQuery(SCREEN_SOLUTION.TABLET);
  const [activeTab, setActiveTab] = useState<any>(null);
  const [tabs, setTabs] = useState<any[]>([]);
  const { theme } = useSelector((state) => state.commonSlice);
  const { activitiesVisible } = useSelector((state: RootState) => state.myplan);
  useEffect(() => {
    if (list && list.length > 0) {
      const mappedTabs = _map(list);
      setTabs(mappedTabs);
      if (!isMobile) {
        setActiveTab(mappedTabs[0]);
      } else {
        setActiveTab(null);
      }
    }
  }, [list, isMobile]);
  useEffect(() => {
    if (activeTab === null) {
      dispatch(setActivitiesVisible(true));
    } else if (activeTab && !isMobile) {
      dispatch(setActivitiesVisible(true));
    }
  }, [isMobile, activeTab]);

  const handleTabChange = (value: number) => {
    const selectedTab = _find(tabs, (tab: { id: number }) => tab?.id === value);

    if (selectedTab) {
      setActiveTab(selectedTab);
      if (isMobile) {
        dispatch(setActivitiesVisible(false));
      }
    } else {
      // If the selected tab is not found, you can handle it accordingly
    }
  };

  const handleBackButtonClick = () => {
    setActiveTab(null);
    dispatch(setActivitiesVisible(true));
  };

  const Tabsdesign = () => {
    return (
      <Fragment>
        {_map(tabs, (tab: any, index: number) => (
          <TabBox
            key={index}
            active={activeTab?.id === tab?.id}
            themeMode={theme}
            isMobile={isMobile}
            onClick={() => handleTabChange(tab?.id)}
          >
            {activeTab?.id === tab?.id && <ArrowBox themeMode={theme} />}
            <Grid
              container
              position='relative'
              p='1.5rem'
              pb={'1rem'}
              spacing={{ xs: 1, md: 1.75 }}
              border='1px solid #E1E5EC'
              borderRight={
                activeTab?.id !== tab?.id ? '1px solid #E1E5EC' : 'none'
              }
            >
              <Grid size={{ xs: 2, sm: 2, md: 1.8, lg: 1.5 }}>
                <StyledTabImage
                  src={tab?.icon}
                  alt='Plan'
                  width={74}
                  height={74}
                  className='image-border-radius-50'
                />
              </Grid>
              <Grid
                size={{ xs: 10, sm: 10, md: 10.2, lg: 10.5 }}
                display='flex'
                flexDirection='column'
                justifyContent={isMobile ? 'center' : 'flex-start'}
                gap={{ xs: 1, md: 1.75 }}
              >
                {tab?.custom_completion === 1 && tab?.plan_label && (
                  <Grid size={{ xs: 12 }}>
                    <ChipStyled
                      label={tab?.plan_label}
                      className={
                        tab?.plan_label === 'Approve'
                          ? 'approved'
                          : tab?.plan_label === 'Pending'
                          ? 'pending'
                          : tab?.plan_label === 'Decline'
                          ? 'not-approved'
                          : ''
                      }
                      textalign={isMobile ? 'left' : 'center'}
                      width={isMobile ? 'max-content' : 'auto'}
                    />
                  </Grid>
                )}
                <Stack width={isMobile ? '80%' : '70%'}>
                  <ViewMore
                    description={tab?.activity_name}
                    stickyHeader={false}
                    title={NULL}
                    maxChar={125}
                    fontsize={'1.125rem'}
                    weight={400}
                  />
                </Stack>
                {!isMobile && tab?.plan_dates && (
                  <DateInfoWrapper
                    variant='caption'
                    color='var(--module-card-light-text-color)'
                    lineHeight={1}
                  >
                    <EventIcon className='event-icon' />
                    <Typography component='span' className='date-text'>
                      {tab?.plan_dates}
                    </Typography>
                  </DateInfoWrapper>
                )}
                <StatusIconWrapper>
                  {tab?.completeper >= 100 ? (
                    <CheckCircleIcon className='icon-complete' />
                  ) : (
                    <CheckCircleOutlineRoundedIcon className='icon-incomplete' />
                  )}
                </StatusIconWrapper>
              </Grid>
              {isMobile && tab?.plan_dates && (
                <Grid size={{ xs: 12 }}>
                  <DateInfoWrapper
                    variant='caption'
                    color='var(--module-card-light-text-color)'
                    lineHeight={1}
                  >
                    <EventIcon className='event-icon' />
                    <Typography component='span' className='date-text'>
                      {tab?.plan_dates}
                    </Typography>
                  </DateInfoWrapper>
                </Grid>
              )}
              <Grid size={{ xs: 12 }}>
                <ProgressBar
                  rightText={
                    !isMobile &&
                    `${
                      tab?.custom_completion === 1 &&
                      (tab?.mca?.status === 2 || tab?.mca?.status === 0)
                        ? 0
                        : tab?.completeper
                    }% ${t('Completed')}`
                  }
                  trColor={
                    // tab?.custom_completion === 1 &&
                    // (tab?.mca?.status === 2 || tab?.mca?.status === 0)
                    //   ? 'var(--primary-button-background-color)'
                    //   : tab?.completeper >= 100
                    //   ? 'var( --success-text-color)'
                    //   : 'var(--primary-button-background-color)'
                    'var(--progress-bar-color)'
                  }
                  backgroundColor={
                    // tab?.custom_completion === 1 &&
                    // (tab?.mca?.status === 2 || tab?.mca?.status === 0)
                    //   ? 'var(--primary-button-background-color)'
                    //   : tab?.completeper >= 100
                    //   ? 'var( --success-text-color)'
                    //   : 'var(--primary-button-background-color)'
                    'var(--progress-bar-color)'
                  }
                  bottomRightText={
                    isMobile && `${tab?.completeper}% ${t('Completed')}`
                  }
                  progress={
                    tab?.custom_completion === 1 &&
                    (tab?.mca?.status === 2 || tab?.mca?.status === 0)
                      ? 0
                      : tab?.completeper
                  }
                  trSize={'1rem'}
                />
              </Grid>
            </Grid>
          </TabBox>
        ))}
      </Fragment>
    );
  };

  return (
    <div>
      <Grid container>
        {activitiesVisible && (
          <ActivitiesGrid size={{ xs: isMobile ? 12 : 6 }} isMobile={isMobile}>
            <Box
              sx={{
                direction: isMobile ? 'inherit' : 'ltr',
              }}
            >
              <Tabsdesign />
            </Box>
          </ActivitiesGrid>
        )}
        {activeTab && (
          <Grid size={{ xs: isMobile ? 12 : 6 }}>
            <ActivityContent activitiesVisible={activitiesVisible}>
              {activeTab && (
                <AllActivities
                  ActName={activeTab?.activity_name}
                  category_status={activeTab?.category_status}
                  myActivityData={activeTab}
                  getplans={getplans}
                  handleBackButtonClick={handleBackButtonClick}
                  id={id}
                />
              )}
            </ActivityContent>
          </Grid>
        )}
      </Grid>
    </div>
  );
};

export default PlanActivities;
