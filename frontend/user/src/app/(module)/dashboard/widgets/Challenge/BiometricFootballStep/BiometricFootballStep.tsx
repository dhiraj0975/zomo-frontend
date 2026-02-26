'use client';

import CardStyled from '@/components/Card';
import ToolBar from '@/components/ToolBar/ToolBar';
import Box from '@mui/material/Box';
import Grid from '@mui/material/Grid';
import Stack from '@mui/material/Stack';
import Typography from '@mui/material/Typography';
import useMediaQuery from '@mui/material/useMediaQuery';
import styled from '@emotion/styled';
import { Fragment } from 'react';
import _map from 'lodash/map';
import _round from 'lodash/round';
import _floor from 'lodash/floor';
import { SCREEN_SOLUTION } from '@common/constants/defaults';
import { useTranslation } from '@/contexts/LangContext';
import { getSingularPluralLabel } from '@common/helpers/defaults';

const StyledBox = styled(Box)`
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: start;
  border-radius: 6px;
  padding: 10px 12px;
`;
const YARD_MARKERS = Array.from({ length: 10 }, (_, i) => (i + 1) * 10);

const BiometricFootballStep = ({ data, gridHave }: any) => {
  const { t } = useTranslation();
  const isMobile = useMediaQuery(SCREEN_SOLUTION.MOBILE);
  const isTablet = useMediaQuery(SCREEN_SOLUTION.TABLET);

  const BarsLayout = (progressData: any) => {
    return (
      <Stack
        direction='row'
        className={'overflow-x-auto'}
        justifyContent='space-between'
        gap={'0.75rem'}
        mt={{ xs: 1.75, md: 3 }}
      >
        {_map(YARD_MARKERS, (yard, index) => {
          const isIfected = progressData >= yard;
          const bgColor = isIfected
            ? 'var(--box-input-border-color)'
            : 'var(--module-card-back-color)';
          const textColor = isIfected
            ? '#fff'
            : 'var(--box-input-border-color)';
          return (
            <StyledBox
              key={index}
              sx={{
                width: gridHave <= 6 ? '61px' : '100%',
                backgroundColor: bgColor,
              }}
            >
              <Typography
                variant='subtitle1'
                fontWeight={400}
                color={textColor}
              >
                {yard}
              </Typography>
              <Typography
                variant='subtitle1'
                fontWeight={400}
                color={textColor}
                whiteSpace={'nowrap'}
              >
                {t('Yards')}
              </Typography>
            </StyledBox>
          );
        })}
      </Stack>
    );
  };

  const sectionData = [
    {
      title: 'My Progress',
      rows: [
        {
          label: 'My Pounds Lost',
          value: _round(data?.data?.mypoundlost, 2) || 0,
        },
        {
          label: 'My Yards Contributed',
          value: _round(data?.data?.mypoundlost * data?.sc?.yard, 2) || 0,
          noBorder: isTablet || isMobile ? false : true,
        },
      ],
    },
    {
      title: 'Scoreboard',
      rows: [
        {
          label: getSingularPluralLabel(
            _floor(data?.data?.touchdown, 0),
            'Number of Touchdowns',
            'Number of Touchdown'
          ),
          value: _floor(data?.data?.touchdown, 0),
        },
        {
          // label: 'Total Yards Earned',
          label: getSingularPluralLabel(
            data?.data?.totalweightlossinpound,
            'Total Yards Earned',
            'Total Yard Earned'
          ),

          value: data?.data?.totalweightlossinpound || 0,
        },
        {
          // label: 'Current Pounds Lost',
          label: getSingularPluralLabel(
            data?.data?.totalweightlossinpound,
            'Current Pounds Lost',
            'Current Pound Lost'
          ),
          value: data?.data?.totalweightlossinpound || 0,
          noBorder: isTablet || isMobile ? false : true,
        },
      ],
    },
  ];

  return (
    <CardStyled width='100%'>
      <ToolBar
        id='bio-football-challenge'
        currentTitle={data?.challengeDetails?.customname}
        href={`my-challenges/${data?.challengeDetails?.challenge_id}?${data?.ch?.bio_challenge_type}`}
        customName='View Challenge'
      />
      <Box>
        <Typography
          variant='h4'
          fontWeight={500}
          color='var(--module-card-light-text-color)'
        >
          {t('My Progress')}
        </Typography>
        {BarsLayout(data?.data?.userData?.uweightloss)}
      </Box>
      <Box mt={{ xs: 1.75, md: 3 }}>
        <Typography
          variant='h4'
          fontWeight={500}
          color='var(--module-card-light-text-color)'
        >
          {`${t('Team')} : ${data?.data?.bteamname} ${t('Progress')}`}
        </Typography>
        {BarsLayout(data?.data?.totalweightlossinpound)}
      </Box>
      <Grid container mt={{ xs: 1.75, sm: 3 }} spacing={{ xs: 1.75, sm: 3 }}>
        {_map(sectionData, (section, idx) => (
          <Grid
            container
            key={idx}
            size={{ xs: 12, sm: 6 }}
            rowSpacing={0}
            columnSpacing={0}
            alignContent={'flex-start'}
          >
            <Grid size={{ xs: 12 }} sx={{ pb: 1.25 }}>
              <Typography
                variant='h4'
                fontWeight={500}
                color='var(--module-card-light-text-color)'
              >
                {t(section?.title)}
              </Typography>
            </Grid>
            {_map(section?.rows, (row, rowIdx) => (
              <Fragment key={rowIdx}>
                <Grid
                  size={9}
                  sx={{
                    borderBottom: row?.noBorder
                      ? 'none'
                      : '1px solid var(--box-input-border-color)',
                    paddingY: 1.75,
                  }}
                >
                  <Typography fontWeight={500} color='var(--body-text-color)'>
                    {t(row?.label)}
                  </Typography>
                </Grid>
                <Grid
                  size={3}
                  sx={{
                    borderBottom: row?.noBorder
                      ? 'none'
                      : '1px solid var(--box-input-border-color)',
                    padding: '1rem 0',
                  }}
                  textAlign='right'
                >
                  <Typography fontWeight={500} color='var(--body-text-color)'>
                    {row?.value}
                  </Typography>
                </Grid>
              </Fragment>
            ))}
          </Grid>
        ))}
      </Grid>
    </CardStyled>
  );
};

export default BiometricFootballStep;
