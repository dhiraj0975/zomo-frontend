'use client';

// Components
import CardStyled from '@/components/Card';

// Material-UI
import Box from '@mui/material/Box';
import Typography from '@mui/material/Typography';
import Grid from '@mui/material/Grid';
import _round from 'lodash/round';

// Styles
import styled from '@emotion/styled';
import { useTranslation } from '@/contexts/LangContext';
import WaterLogTable from './WaterLogTable';
import Cup from '@/app/(module)/dashboard/widgets/Challenge/HydrateChallenge/NewWaterGlass';
import Stack from '@mui/material/Stack';

const StyledDiv = styled(Box)`
  background-color: var(--card-background-color);
  padding: 16px;
  border-radius: 12px;
  height: 100%;
  min-height: 100%;
  animation: slideInFromBottom 0.3s ease forwards;

  &.hidden {
    animation: slideOutToBottom 0.3s ease forwards;
  }
`;

const Hydrate_Graph_List = ({ data, isToday, listData, loading }: any) => {
  const progress =
    isToday === 1 ? data?.data?.today?.progress : data?.data?.progress ?? 0;
  let Offsets = 0;

  if (progress >= 100) {
    Offsets = 200;
  } else if (progress <= 0) {
    Offsets = progress * 0;
  } else if (progress <= 1) {
    Offsets = progress * 135;
  } else if (progress <= 2) {
    Offsets = progress * 55;
  } else if (progress <= 3) {
    Offsets = progress * 50;
  } else if (progress <= 4) {
    Offsets = progress * 35;
  } else if (progress >= 90) {
    Offsets = progress * 2.0;
  } else if (progress >= 80) {
    Offsets = progress * 1.68;
  } else if (progress >= 70) {
    Offsets = progress * 1.84;
  } else if (progress >= 60) {
    Offsets = progress * 2.08;
  } else if (progress >= 50) {
    Offsets = progress * 2.4;
  } else if (progress >= 40) {
    Offsets = progress * 2.8;
  } else if (progress >= 30) {
    Offsets = progress * 3.2;
  } else if (progress >= 20) {
    Offsets = progress * 4;
  } else {
    Offsets = progress * 7.6;
  }

  const { t } = useTranslation();
  return (
    <Grid container spacing={3} mt={{ xs: 2, md: 2 }} height={'90%'}>
      <Grid size={{ xs: 12, md: 6 }}>
        <CardStyled
          height='100%'
          mb='0px'
          boxShadow='none'
          backgroundColor='var(--module-card-back-color)'
        >
          <Stack
            direction='row'
            justifyContent='space-between'
            alignItems='center'
            marginTop={isToday === 1 ? 10 : 2}
            paddingX={{ xs: 2, md: isToday === 1 ? 5 : 3 }}
            position={'relative'}
          >
            <Cup
              waterLevel={progress > 100 ? 100 : progress}
              isToday={isToday}
              todaywaterlog={
                isToday === 1
                  ? `${data?.data?.today?.completedsteps || 0} ${t(
                      'OZ Completed'
                    )}`
                  : `${listData?.totalWaterConsume || 0} ${t('OZ Completed')}`
              }
              dailyOzRequired={
                isToday === 1
                  ? `${data?.data?.perdaylogrequired || 0} ${t(
                      'Daily OZ Required'
                    )}`
                  : ''
              }
            />
          </Stack>
          {isToday === 2 ? (
            <Grid container spacing={2} mt={3}>
              <Grid size={{ xs: 6 }}>
                <StyledDiv>
                  <Typography
                    variant='h1'
                    fontWeight={500}
                    color='var(--primary-button-background-color)'
                    noWrap
                  >
                    {_round(
                      data?.data?.perdaylogrequired,
                      0
                    )?.toLocaleString() || 0}{' '}
                    Oz
                  </Typography>
                  <Typography
                    mt={1}
                    color='var(--module-card-light-text-color)'
                  >
                    {t('Daily OZ Required')}
                  </Typography>
                </StyledDiv>
              </Grid>
              <Grid size={{ xs: 6 }}>
                <StyledDiv>
                  <Typography
                    variant='h1'
                    fontWeight={500}
                    color='var(--primary-button-background-color)'
                    noWrap
                  >
                    {_round(data?.data?.totalsteps, 0).toLocaleString() || 0} Oz
                  </Typography>
                  <Typography
                    mt={1}
                    color='var(--module-card-light-text-color)'
                  >
                    {t('Total OZ Required')}
                  </Typography>
                </StyledDiv>
              </Grid>
            </Grid>
          ) : null}
        </CardStyled>
      </Grid>
      <Grid size={{ xs: 12, md: 6 }}>
        <CardStyled
          IncardTitleColor='inherit'
          height='100%'
          mb='0px'
          boxShadow='none'
          p={'0'}
          backgroundColor='var(--module-card-back-color)'
        >
          <WaterLogTable
            data={data}
            list={listData?.list}
            loading={loading}
            activeTab={isToday}
          />
        </CardStyled>
      </Grid>
    </Grid>
  );
};

export default Hydrate_Graph_List;
