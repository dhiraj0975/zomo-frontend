import Box from '@mui/material/Box';
import { Fragment } from 'react';
import Typography from '@mui/material/Typography';
import Grid from '@mui/material/Grid';
import _map from 'lodash/map';
import styled from '@emotion/styled';
import Stack from '@mui/material/Stack';
import { useTranslation } from '@/contexts/LangContext';
import Divider from '@mui/material/Divider';
import { getSingularPluralLabel } from '@common/helpers/defaults';

const StyledBox = styled(Box)`
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: start;
  border-radius: 6px;
  padding: 20px 12px;
  min-width: 90px;
  height: 130px;
  border-radius: 6px;
  background-color: var(--theme-opacity-4);
`;
const YARD_MARKERS = Array.from({ length: 10 }, (_, i) => (i + 1) * 10);

const FootballChallengeTeam = ({ data }: any) => {
  const { t } = useTranslation();

  const totalWeightLoss = data?.data?.totalweightlossinpound || 0;

  return (
    <Fragment>
      <Grid container spacing={5} mt={0.5}>
        <Grid size={{ xs: 12, md: 9 }}>
          <Stack
            direction='row'
            className='overflow-x-auto'
            gap={{ xs: 1, md: 1.75 }}
          >
            {_map(YARD_MARKERS, (yard, index) => {
              const isReached = totalWeightLoss >= yard;
              const bgColor = isReached
                ? `linear-gradient(0deg, color-mix(in srgb, var(--primary-button-background-color) 100%, #000000c7  100%), var(--primary-button-background-color))`
                : 'var(--module-card-back-color)';
              const textColor = isReached
                ? '#fff'
                : 'var(--primary-button-background-color)';
              return (
                <StyledBox
                  key={yard}
                  sx={{
                    background: bgColor,
                    border: `1px solid ${textColor}`,
                    fontFamily: 'fantasy',
                  }}
                >
                  <Typography
                    variant='h2'
                    fontWeight='100'
                    letterSpacing='2px'
                    color={textColor}
                  >
                    {yard}
                  </Typography>
                  <Typography
                    variant='h2'
                    fontWeight='100'
                    letterSpacing='2px'
                    color={textColor}
                  >
                    {t('Yards')}
                  </Typography>
                </StyledBox>
              );
            })}
          </Stack>
          <Typography
            variant='h2'
            fontWeight={500}
            color={'var(--theme-color)'}
            mt={'20px'}
          >
            {t('1 Lbs Lost')} = {data?.sc?.yard}{' '}
            {getSingularPluralLabel(data?.sc?.yard || 0, t('Yards'), t('Yard'))}{' '}
            | 100 {getSingularPluralLabel(100, t('Yards'), t('Yard'))} ={' '}
            {t('Touchdown')}
          </Typography>
        </Grid>
        <Grid size={{ xs: 12, md: 3 }}>
          <Typography
            variant='h3'
            fontWeight={500}
            color={'var(--theme-color)'}
            mb={'20px'}
          >
            {t('Scoreboard')}
          </Typography>
          <Grid container spacing={2}>
            <Grid size={{ md: 7 }}>
              <Typography fontWeight={500} color={'var(--body-text-color)'}>
                {getSingularPluralLabel(
                  data?.data?.touchdown,
                  t('Number of Touchdowns'),
                  t('Number of Touchdown')
                )}
              </Typography>
            </Grid>
            <Grid size={{ md: 5 }}>
              <Typography
                variant='h2'
                fontWeight={500}
                color={'var(--theme-color)'}
              >
                {data?.data?.touchdown}
              </Typography>
            </Grid>
            <Grid size={{ xs: 12 }}>
              <Divider
                sx={{
                  borderColor: 'var(--body-text-color)',
                }}
              />
            </Grid>
            <Grid size={{ md: 7 }}>
              <Typography fontWeight={500} color={'var(--body-text-color)'}>
                {getSingularPluralLabel(
                  data?.data?.totalweightlossinpound || 0,
                  t('Total Yards Earned'),
                  t('Total Yard Earned')
                )}
              </Typography>
            </Grid>
            <Grid size={{ md: 5 }}>
              <Typography
                variant='h2'
                fontWeight={500}
                color={'var(--theme-color)'}
              >
                {data?.data?.totalweightlossinpound}
              </Typography>
            </Grid>
            <Grid size={{ xs: 12 }}>
              <Divider
                sx={{
                  borderColor: 'var(--body-text-color)',
                }}
              />
            </Grid>
            <Grid size={{ md: 7 }}>
              <Typography fontWeight={500} color={'var(--body-text-color)'}>
                {getSingularPluralLabel(
                  data?.data?.totalweightlossinpound || 0,
                  t('Current Pounds Lost'),
                  t('Current Pound Lost')
                )}
              </Typography>
            </Grid>
            <Grid size={{ md: 5 }}>
              <Typography
                variant='h2'
                fontWeight={500}
                color={'var(--theme-color)'}
              >
                {data?.data?.totalweightlossinpound}
              </Typography>
            </Grid>
          </Grid>
        </Grid>
      </Grid>
    </Fragment>
  );
};

export default FootballChallengeTeam;
