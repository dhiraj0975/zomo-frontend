// Libraries
import React, { Fragment } from 'react';
import styled from '@emotion/styled';
import _map from 'lodash/map';
import _filter from 'lodash/filter';

// Material-UI Components
import Box from '@mui/material/Box';
import Grid from '@mui/material/Grid';

// Common Components
import ProgressBar from '@/components/ProgressBar';

// Styles
import Typography from '@mui/material/Typography';
import { useTranslation } from '@/contexts/LangContext';
import RunCircleRoundedIcon from '@mui/icons-material/RunCircleRounded';
import GaugeChart from '@/components/Charts/GuageChart';

const StyledBox: any = styled(Box, {
  shouldForwardProp: (prop) => !['backgroundColor'].includes(prop),
})`
  padding: 20px;
  border-radius: 12px;
  background-color: ${({ backgroundColor }: any) =>
    backgroundColor || 'var(--module-card-back-color)'};
`;

const StyledDiv = styled(Box)`
  border-radius: 8px;
  padding: 20px 14px;
  display: flex;
  justify-content: space-between;
  align-items: center;
`;

const TrekChallengeWeekLayout = ({ data, tabId }: any) => {
  const { t } = useTranslation();
  const weekData = data?.data?.weekinfo;

  return (
    <StyledBox height='100%'>
      <Typography
        variant='body2'
        fontWeight={500}
        mb={2}
        color='var(--theme-color)'
      >
        {tabId === 1
          ? t('My Company’s Progress Today')
          : t('My Company’s Progress')}
      </Typography>

      {tabId !== 1 && (
        <ProgressBar
          progress={
            tabId === 1
              ? data?.data?.companyDetails?.today?.progress
              : data?.data?.companyDetails?.progress
          }
          height={12}
          rightText={
            <Fragment>
              <Typography
                variant='body2'
                component={'span'}
                fontWeight={600}
                color='var(--body-text-color)'
                textAlign='left'
              >
                {tabId === 1
                  ? data?.data?.companyDetails?.today?.completedsteps?.toLocaleString()
                  : data?.data?.companyDetails?.completedsteps?.toLocaleString()}
              </Typography>
              <Typography
                variant='body1'
                component={'span'}
                color='var(--body-text-color)'
                textAlign='left'
                ml='5px'
              >
                {t('Total Steps')}
              </Typography>
            </Fragment>
          }
          progressIcon={
            <RunCircleRoundedIcon
              sx={{
                color: 'var(--progress-bar-color)',
                fontSize: '2.5rem',
              }}
            />
          }
        />
      )}

      {tabId !== 1 && (
        <Typography
          variant='body2'
          fontWeight={500}
          color='var(--theme-color)'
          mt={1}
        >
          {t('Weekly Progress')}
        </Typography>
      )}

      <Box mt={1.5}>
        {tabId === 1 ? (
          <GaugeChart
            value={data?.data?.companyDetails?.today?.completedsteps}
            total={
              data?.data?.companyDetails?.today?.totalsteps ||
              data?.data?.companyDetails?.today?.completedsteps
            }
          />
        ) : (
          <Grid container spacing={2}>
            {_map(weekData, (item: any, key: any) => {
              const currentWeek = data?.data?.currentweek === key;
              return (
                <Grid
                  size={{
                    xs: 12,
                    md: data?.sc?.leaderboard_setting == 1 ? 4 : 3,
                  }}
                  key={key}
                >
                  <StyledDiv
                    sx={{
                      backgroundColor: currentWeek
                        ? 'var(--primary-button-background-color)'
                        : 'var(--primary-button-back-opacity)',
                    }}
                    boxShadow={currentWeek ? 2 : 0}
                  >
                    <Typography
                      variant={'h2'}
                      fontWeight={500}
                      color={currentWeek ? '#fff' : 'var(--body-text-color)'}
                    >
                      {key}
                    </Typography>
                    <Typography
                      variant='h3'
                      fontWeight={500}
                      color={currentWeek ? '#fff' : 'var(--body-text-color)'}
                    >
                      {item == 0 ? '--' : item?.toLocaleString()}
                    </Typography>
                  </StyledDiv>
                </Grid>
              );
            })}
          </Grid>
        )}
      </Box>
    </StyledBox>
  );
};

export default TrekChallengeWeekLayout;
