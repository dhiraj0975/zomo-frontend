'use client';

import ActiveShapePieChart from '@/components/Charts/ActiveShapePieChart';
import Typography from '@mui/material/Typography';
import Grid from '@mui/material/Grid';
import { Fragment, useState } from 'react';
import styled from '@emotion/styled';
import _round from 'lodash/round';
import { useTranslation } from '@/contexts/LangContext';
import useMediaQuery from '@mui/material/useMediaQuery';
import { SCREEN_SOLUTION } from '@common/constants/defaults';
import { getSingularPluralLabel } from '@common/helpers/defaults';

const StyledDiv = styled.div`
  height: 100%;
  background-color: var(--card-background-color);
  padding: 1rem;
  border-radius: 12px;
`;
const TrekChallengeLogGraph: any = ({ data, isToday, type }: any) => {
  const { t } = useTranslation();
  const isMobile = useMediaQuery(SCREEN_SOLUTION.MOBILE);
  const [seletedArea, setSeletedArea] = useState<any>(0);
  const checkBeyond = data?.data?.totalsteps - data?.data?.completedsteps >= 0;

  const handlePieselectedArea = (area: any) => {
    setSeletedArea(area);
  };
  const StepFinal = data?.data?.totalsteps - data?.data?.completedsteps;

  return isToday === 1 ? (
    <Fragment>
      <ActiveShapePieChart
        Completedvale={parseInt(data?.data?.today?.completedsteps) || 1}
        goalValue={data?.data?.today?.remainsteps || 1}
        totalvalue={_round(data?.data?.today?.completedsteps, 0) || 0}
        innerR={85}
        outerR={95}
        hideOuterText={true}
        centerText={t('Steps Completed')}
      />

      <Grid container spacing={2} mt={1}>
        <Grid size={{ xs: 6, md: 12, lg: 6 }}>
          <StyledDiv>
            <Typography
              variant='body2'
              fontWeight={500}
              color='var(--primary-button-background-color)'
              noWrap
            >
              {_round(
                data?.data?.today?.remainsteps <= 0
                  ? Math.abs(data?.data?.today?.beyond)
                  : data?.data?.today?.remainsteps,
                0
              )?.toLocaleString() || 0}
            </Typography>
            <Typography mt={1} color='var(--module-card-light-text-color)'>
              {Math.abs(data?.data?.today?.beyond) <= 0
                ? getSingularPluralLabel(
                    data?.data?.today?.remainsteps,
                    t('More Steps To Goal'),
                    t('More Step To Goal')
                  )
                : getSingularPluralLabel(
                    data?.data?.today?.beyond,
                    t('Steps Beyond The Goal'),
                    t('Step Beyond The Goal')
                  )}
            </Typography>
          </StyledDiv>
        </Grid>
        <Grid size={{ xs: 6, md: 12, lg: 6 }}>
          <StyledDiv>
            <Typography
              variant='body2'
              fontWeight={500}
              color='var(--primary-button-background-color)'
              noWrap
            >
              {data?.data?.dailysteps?.toLocaleString() || 0}
            </Typography>
            <Typography mt={1} color='var(--module-card-light-text-color)'>
              {t(
                `${
                  data?.sc?.rank_type === 'average_steps' ? `${t('Avg. ')}` : ''
                } ${getSingularPluralLabel(
                  data?.data?.dailysteps,
                  t('Daily Steps Required'),
                  t('Daily Step Required')
                )}`
              )}
            </Typography>
          </StyledDiv>
        </Grid>
      </Grid>
    </Fragment>
  ) : (
    <Fragment>
      {data?.data?.completedsteps !== 0 ? (
        <ActiveShapePieChart
          Completedvale={data?.data?.completedsteps || 0}
          goalValue={
            !checkBeyond
              ? data?.data?.beyond
              : data?.data?.totalsteps - data?.data?.completedsteps || 0
          }
          totalvalue={data?.data?.totalsteps || 0}
          innerR={85}
          outerR={95}
          goalText={
            !checkBeyond
              ? getSingularPluralLabel(
                  data?.data?.beyond,
                  t('Steps Beyond'),
                  t('Step Beyond')
                )
              : getSingularPluralLabel(
                  data?.data?.totalsteps - data?.data?.completedsteps,
                  t('More Steps'),
                  t('More Step')
                )
          }
          goalText1={!checkBeyond ? t('The Goal') : t('To Goal')}
          selectedArea={(area: any) => handlePieselectedArea(area)}
        />
      ) : (
        <ActiveShapePieChart
          Completedvale={data?.data?.completedsteps || 1}
          goalValue={data?.data?.remainsteps || 0}
          totalvalue={data?.data?.totalsteps || 0}
          innerR={85}
          outerR={95}
          hideOuterText={true}
        />
      )}

      {isMobile ? (
        <Grid container spacing={2} mt={0}>
          <Grid size={{ xs: 6, md: 12, lg: 6 }}>
            <StyledDiv
              style={{
                backgroundColor:
                  seletedArea === 0
                    ? 'var(--theme-color)'
                    : 'var(--card-background-color)',
              }}
            >
              <Typography
                variant='body2'
                fontWeight={500}
                color={
                  seletedArea === 0
                    ? '#fff'
                    : 'var(--primary-button-background-color)'
                }
                noWrap
              >
                {data?.data?.completedsteps_str || 0}
              </Typography>
              <Typography
                mt={1}
                color={
                  seletedArea === 0
                    ? '#fff'
                    : 'var(--module-card-light-text-color)'
                }
              >
                {getSingularPluralLabel(
                  data?.data?.completedsteps_str,
                  t('Steps Completed'),
                  t('Step Completed')
                )}
              </Typography>
            </StyledDiv>
          </Grid>
          <Grid size={{ xs: 6, md: 12, lg: 6 }}>
            <StyledDiv
              style={{
                backgroundColor:
                  seletedArea === 1
                    ? 'var(--theme-color)'
                    : 'var(--card-background-color)',
              }}
            >
              <Typography
                variant='body2'
                fontWeight={500}
                color={
                  seletedArea === 1
                    ? '#fff'
                    : 'var(--primary-button-background-color)'
                }
                noWrap
              >
                {!checkBeyond
                  ? data?.data?.beyond?.toLocaleString() || 0
                  : StepFinal?.toLocaleString() || 0}
              </Typography>
              <Typography
                mt={1}
                color={
                  seletedArea === 1
                    ? '#fff'
                    : 'var(--module-card-light-text-color)'
                }
              >
                {!checkBeyond
                  ? getSingularPluralLabel(
                      data?.data?.beyond,
                      t('Steps Beyond The Goal'),
                      t('Step Beyond The Goal')
                    )
                  : getSingularPluralLabel(
                      StepFinal,
                      t('More Steps To Goal'),
                      t('More Step To Goal')
                    )}
              </Typography>
            </StyledDiv>
          </Grid>
        </Grid>
      ) : null}

      <Grid container spacing={2} mt={3}>
        <Grid size={{ xs: 6, md: 12, lg: 6 }}>
          <StyledDiv>
            <Typography
              variant='body2'
              fontWeight={500}
              color='var(--primary-button-background-color)'
              noWrap
            >
              {data?.data?.averagesteps_str || 0}
            </Typography>
            <Typography mt={1} color='var(--module-card-light-text-color)'>
              {getSingularPluralLabel(
                data?.data?.averagesteps_str,
                t('Avg. Daily Steps'),
                t('Avg. Daily Step')
              )}
            </Typography>
          </StyledDiv>
        </Grid>
        <Grid size={{ xs: 6, md: 12, lg: 6 }}>
          <StyledDiv>
            <Typography
              variant='body2'
              fontWeight={500}
              color='var(--primary-button-background-color)'
              noWrap
            >
              {data?.data?.dailysteps?.toLocaleString() || 0}
            </Typography>
            <Typography mt={1} color='var(--module-card-light-text-color)'>
              {t(
                `${
                  data?.sc?.rank_type === 'average_steps' ? `${t('Avg')}. ` : ''
                } ${getSingularPluralLabel(
                  data?.data?.dailysteps,
                  t('Daily Steps Required'),
                  t('Daily Step Required')
                )}`
              )}
            </Typography>
          </StyledDiv>
        </Grid>
      </Grid>
    </Fragment>
  );
};

export default TrekChallengeLogGraph;
