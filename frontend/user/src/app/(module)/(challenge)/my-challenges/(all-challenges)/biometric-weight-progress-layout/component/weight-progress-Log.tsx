'use client';

import Typography from '@mui/material/Typography';
import Box from '@mui/material/Box';
import Stack from '@mui/material/Stack';
import Grid from '@mui/material/Grid';
import { Fragment, useEffect, useState } from 'react';
import styled from '@emotion/styled';
import _map from 'lodash/map';
import { useTranslation } from '@/contexts/LangContext';

const StyledBox = styled(Box)`
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: start;
  border-radius: 6px;
  padding: 20px 12px;
  min-width: 85px;
  height: 130px;
  border-radius: 6px;
  background-color: var(--theme-opacity-4);
`;

const Weight_progress_Log = ({ data }: any) => {
  const { t } = useTranslation();
  const isBTeamIdEmpty = !data?.data?.myTeamDetails?.tname;
  const myPoundLost = data?.data?.mypoundlost || 0;
  const totalWeightLoss = parseInt(data?.data?.totalweightloss) || 0;

  const [wbtnClasses, setWbtnClasses] = useState(
    Array(9).fill('var(--module-card-back-color)')
  );
  const [textColor, setTextColor] = useState(
    Array(9).fill('var(--primary-button-background-color)')
  );
  const [baseValue, setBaseValue] = useState(0);

  useEffect(() => {
    const bteamid = data?.data?.myTeamDetails?.tname;
    const weightLoss = totalWeightLoss;

    // Determine base value
    let newBaseValue = 0;
    if (bteamid === '' || bteamid === undefined) {
      if (weightLoss <= 9) newBaseValue = 1;
      else if (weightLoss <= 18) newBaseValue = 2;
      else if (weightLoss <= 50) newBaseValue = 5;
      else if (weightLoss <= 60) newBaseValue = 6;
      else if (weightLoss <= 70) newBaseValue = 7;
      else if (weightLoss <= 80) newBaseValue = 8;
      else if (weightLoss <= 90) newBaseValue = 9;
      else if (weightLoss <= 100) newBaseValue = 10;
    } else {
      if (weightLoss <= 50) newBaseValue = 5;
      else if (weightLoss <= 100) newBaseValue = 10;
      else if (weightLoss <= 200) newBaseValue = 20;
    }

    setBaseValue(newBaseValue);
  }, [data]);

  useEffect(() => {
    const BoxBgColor = [];
    const TextColor = [];

    for (let i = 0; i < 10; i++) {
      const isActive = totalWeightLoss >= baseValue * (i + 1);
      BoxBgColor[i] = isActive
        ? `linear-gradient(0deg, color-mix(in srgb, var(--theme-color) 100%, #000000c7  100%), var(--theme-color))`
        : 'var(--module-card-back-color)';
      TextColor[i] = isActive ? '#fff' : 'var(--theme-color)';
    }
    setWbtnClasses(BoxBgColor);
    setTextColor(TextColor);
  }, [baseValue, totalWeightLoss]);

  return (
    <div>
      <Grid container spacing={{ xs: 3, md: 6 }} marginTop={0}>
        <Grid size={{ xs: 12, md: 8 }}>
          <Typography
            variant='h3'
            fontWeight={500}
            mb={'20px'}
            color='var(--theme-color)'
          >
            {t('Weight Progress')}
          </Typography>
          <Stack
            direction='row'
            className='overflow-x-auto'
            justifyContent='space-between'
            spacing={{ xs: 1, md: 1.75 }}
          >
            {_map(wbtnClasses, (item, index) => (
              <StyledBox
                key={index}
                sx={{
                  background: wbtnClasses[index],
                  border: `1px solid ${textColor[index]}`,
                  fontFamily: 'fantasy',
                }}
              >
                <Typography
                  variant='h2'
                  color={textColor[index]}
                  fontWeight='100'
                  letterSpacing='2px'
                >
                  {baseValue * (index + 1)}
                </Typography>
                <Typography
                  variant='h2'
                  color={textColor[index]}
                  fontWeight='100'
                  letterSpacing='2px'
                >
                  {t('Lbs')}
                </Typography>
              </StyledBox>
            ))}
          </Stack>
        </Grid>
        <Grid size={{ xs: 12, md: 4 }}>
          <Grid size={{ xs: 12 }} mb={'20px'}>
            <Typography
              variant='h3'
              fontWeight={500}
              color='var(--theme-color)'
            >
              {t('Scoreboard')}
            </Typography>
          </Grid>

          {isBTeamIdEmpty ? (
            <Fragment>
              <Grid container size={{ xs: 12 }}>
                <Grid size={{ xs: 8 }}>
                  <Typography fontWeight={500}>
                    {t('Total Pounds Lost')}
                  </Typography>
                </Grid>
                <Grid size={{ xs: 4 }}>
                  <Typography
                    variant='h2'
                    fontWeight={600}
                    color='var(--theme-color)'
                  >
                    {myPoundLost}
                  </Typography>
                </Grid>
                <Grid size={{ xs: 12 }} m='11px 0'>
                  <hr />
                </Grid>
              </Grid>
            </Fragment>
          ) : (
            <Fragment>
              <Grid container size={{ xs: 12 }}>
                <Grid size={{ xs: 8 }}>
                  <Typography fontWeight={500}>
                    {t('Total Pounds Lost')}
                  </Typography>
                </Grid>
                <Grid size={{ xs: 4 }}>
                  <Typography
                    variant='h1'
                    fontWeight={500}
                    color='var(--theme-color)'
                  >
                    {totalWeightLoss}
                  </Typography>
                </Grid>
                <Grid size={{ xs: 12 }} m='11px 0'>
                  <hr />
                </Grid>
                <Grid size={{ xs: 8 }}>
                  <Typography fontWeight={500}>
                    {t('My Pounds Lost')}
                  </Typography>
                </Grid>
                <Grid size={{ xs: 4 }}>
                  <Typography
                    variant='h1'
                    fontWeight={500}
                    color='var(--theme-color)'
                  >
                    {myPoundLost.toFixed(1)}
                  </Typography>
                </Grid>
              </Grid>
            </Fragment>
          )}
        </Grid>
      </Grid>
    </div>
  );
};

export default Weight_progress_Log;
