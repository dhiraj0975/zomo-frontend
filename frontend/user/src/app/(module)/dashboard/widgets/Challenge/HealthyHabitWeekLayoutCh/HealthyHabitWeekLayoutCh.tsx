import CardStyled from '@/components/Card';
import React, { useState } from 'react';
import ToolBar from '@/components/ToolBar/ToolBar';
import Tab from '@/components/Tabs';
import ChipStyled from '@/components/Chip';
import Stack from '@mui/material/Stack';
import useMediaQuery from '@mui/material/useMediaQuery';
import Typography from '@mui/material/Typography';
import Grid from '@mui/material/Grid';
import _map from 'lodash/map';
import _slice from 'lodash/slice';
import { SCREEN_SOLUTION } from '@common/constants/defaults';
import { useTranslation } from '@/contexts/LangContext';

const HealthyHabitWeekLayoutCh = ({ data }: any) => {
  const [activeTab, setActiveTab] = useState(0);
  const { t } = useTranslation();
  const isMobile = useMediaQuery(SCREEN_SOLUTION.MOBILE);

  const handleTabChange = (value: React.SetStateAction<number>) => {
    setActiveTab(value);
  };
  const transformedTabs = _map(data?.data?.all, (label) => ({
    label: label?.weeks_tabmanual,
    icon: undefined,
  }));

  const activeDayData = data?.data?.all?.[activeTab]?.days;
  const activeWeekData = data?.data?.all;
  const DayWeekCardContent = activeDayData ? activeDayData : activeWeekData;

  return (
    <CardStyled width='100%'>
      <ToolBar
        id='healthy-habit-week-layout'
        currentTitle={data?.challengeDetails?.customname}
        href={`my-challenges/${data?.challengeDetails?.challenge_id}?${data?.ch?.bio_challenge_type}`}
        customName='View Challenge'
      />
      <Tab
        list={transformedTabs}
        activeTab={activeTab}
        alignItems='center'
        mt='0px'
        mb={isMobile ? '14px' : '24px'}
        gap={isMobile ? '14px' : '24px'}
        iconPosition='end'
        indicator
        orientation='horizontal'
        scrollButtons={'auto'}
        fullBorderBottom='1px solid #757575'
        handleTabChange={handleTabChange}
      />
      <Grid
        container
        spacing={{ xs: 1.75, sm: 3 }}
        justifyContent={!DayWeekCardContent ? 'center' : 'flex-start'}
      >
        {!DayWeekCardContent ? (
          <Typography
            textAlign='center'
            color={'var(--module-card-light-text-color)'}
          >
            {t('No data available')}
          </Typography>
        ) : (
          _map(_slice(DayWeekCardContent, 0, 7), (card: any, index) => {
            return (
              <Grid
                key={index}
                sx={{
                  p: 0,
                  backgroundColor: 'transparent',
                  boxShadow: 'none',
                }}
                size={{ xs: 12, sm: 6, md: 6 }}
              >
                <CardStyled
                  height={'100%'}
                  p={'0'}
                  mb={'0'}
                  backgroundColor='var(--module-card-back-color)'
                  boxShadow={'none'}
                >
                  <Stack
                    sx={{
                      padding: {
                        xs: '12px 16px 16px 16px',
                        md: '12px 24px 24px 24px',
                      },
                      height: '100%',
                      justifyContent: 'space-between',
                    }}
                    spacing={1}
                  >
                    <Typography
                      fontSize={{ xs: '14px', md: '16px' }}
                      color='var(--card-title-color)'
                      fontWeight={500}
                    >
                      {data?.sc?.is_nolimit === 0 ? t('Day') : t('Activity')}{' '}
                      {index + 1}
                    </Typography>
                    <Typography
                      fontSize={{ xs: '12px', md: '14px' }}
                      color='var(--card-text-color)'
                    >
                      {card?.manual_activity || card?.weeks_manual_activity}
                    </Typography>{' '}
                    {card?.showButtonStatus && (
                      <ChipStyled
                        label={
                          card?.showButtonStatus === 'Mark Week As Complete'
                            ? 'incomplete'
                            : card?.showButtonStatus || 'incomplete'
                        }
                        width='fit-content'
                      />
                    )}
                  </Stack>
                </CardStyled>
              </Grid>
            );
          })
        )}
      </Grid>
    </CardStyled>
  );
};

export default HealthyHabitWeekLayoutCh;
