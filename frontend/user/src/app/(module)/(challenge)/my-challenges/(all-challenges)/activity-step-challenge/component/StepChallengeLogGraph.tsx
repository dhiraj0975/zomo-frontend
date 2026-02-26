import ActiveShapePieChart from '@/components/Charts/ActiveShapePieChart';
import Typography from '@mui/material/Typography';
import Grid from '@mui/material/Grid';
import { useState } from 'react';
import styled from '@emotion/styled';
import Box from '@mui/material/Box';
import useMediaQuery from '@mui/material/useMediaQuery';
import { useTranslation } from '@/contexts/LangContext';
import { SCREEN_SOLUTION } from '@common/constants/defaults';
import { useSearchParams } from 'next/navigation';
import _round from 'lodash/round';
import { getSingularPluralLabel } from '@common/helpers/defaults';

const slideInFromBottom = `
  @keyframes slideInFromBottom {
    from {
      transform: translateY(100%);
      opacity: 0;
    }
    to {
      transform: translateY(0);
      opacity: 1;
    }
  }
`;

const slideOutToBottom = `
  @keyframes slideOutToBottom {
    from {
      transform: translateY(0);
      opacity: 1;
    }
    to {
      transform: translateY(100%);
      opacity: 0;
    }
  }
`;

const StyledDiv = styled.div`
  ${slideInFromBottom}
  ${slideOutToBottom}

  background-color: var(--card-background-color);
  padding: 16px;
  border-radius: 12px;
  height: 100%;
  animation: slideInFromBottom 0.3s ease forwards;

  &.hidden {
    animation: slideOutToBottom 0.3s ease forwards;
  }
`;

const StepChallengeLogGraph: any = ({ data, type }: any) => {
  const [isVisible, setIsVisible] = useState(true);
  const { t } = useTranslation();
  const isMobile = useMediaQuery(SCREEN_SOLUTION.MOBILE);
  const searchParams = useSearchParams();
  const tab: any = searchParams.get('tab');
  const isToday: number = tab === '1' ? 1 : 0;
  const checkBeyond = data?.data?.totalsteps - data?.data?.completedsteps >= 0;
  const moreStepToGoal =
    data?.data?.totalsteps - data?.data?.completedsteps || 0;
  const [seletedArea, setSeletedArea] = useState<any>(0);

  const handlePieselectedArea = (area: any) => {
    setSeletedArea(area);
  };

  return (
    <Box height={'95%'}>
      {isToday === 1 ? (
        <Box
          mt={0}
          height={'100%'}
          display='flex'
          flexDirection='column'
          justifyContent='space-between'
          gap={2}
        >
          <ActiveShapePieChart
            Completedvale={parseInt(data?.data?.today?.completedsteps) || 1}
            goalValue={data?.data?.today?.remainsteps || 0}
            totalvalue={_round(data?.data?.today?.completedsteps, 0) || 0}
            type={type}
            innerR={90}
            outerR={100}
            hideOuterText={true}
            centerText={t(
              getSingularPluralLabel(
                data?.data?.today?.completedsteps,
                t('Steps Completed'),
                t('Step Completed')
              )
            )}
          />
          <Grid container spacing={2}>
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
                <Typography
                  mt={1}
                  color='var(--module-card-light-text-color)'
                  textTransform={'capitalize'}
                >
                  {t(
                    Math.abs(data?.data?.today?.beyond) <= 0
                      ? getSingularPluralLabel(
                          data?.data?.today?.remainsteps,
                          t('More Steps To Goal'),
                          t('More Step To Goal')
                        )
                      : getSingularPluralLabel(
                          Math.abs(data?.data?.today?.beyond),
                          t('Steps Beyond The Goal'),
                          t('Step Beyond The Goal')
                        )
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
                      data?.sc?.rank_type === 'average_steps' ? 'Avg. ' : ''
                    }${getSingularPluralLabel(
                      data?.data?.dailysteps ?? 0,
                      t('Daily Steps Required'),
                      t('Daily Step Required')
                    )}`
                  )}
                </Typography>
              </StyledDiv>
            </Grid>
          </Grid>
        </Box>
      ) : (
        <Box
          mt={0}
          height={'100%'}
          display='flex'
          flexDirection='column'
          justifyContent='space-between'
        >
          <Box height={'100%'}>
            {data?.data?.completedsteps !== 0 ? (
              <ActiveShapePieChart
                Completedvale={data?.data?.completedsteps || 0}
                goalValue={!checkBeyond ? data?.data?.beyond : moreStepToGoal}
                goalText={!checkBeyond ? t('Step Beyond') : t('More Step')}
                goalText1={!checkBeyond ? t('The Goal') : t('To Goal')}
                totalvalue={data?.data?.totalsteps || 0}
                type={type}
                innerR={80}
                outerR={90}
                completedText={t('Steps')}
                completedText1={t('Completed')}
                centerText={t('Total Steps Required')}
                selectedArea={(area: any) => handlePieselectedArea(area)}
              />
            ) : (
              <ActiveShapePieChart
                Completedvale={data?.data?.completedsteps || 1}
                goalValue={data?.data?.remainsteps || 0}
                totalvalue={data?.data?.totalsteps || 0}
                type={type}
                innerR={80}
                outerR={90}
                completedText1={t('Total Steps')}
                hideOuterText={true}
                completedText={t('completed')}
                centerText={t('Total Steps Required')}
              />
            )}
          </Box>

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
                    {data?.data?.completedsteps?.toLocaleString() || 0}
                  </Typography>
                  <Typography
                    mt={1}
                    color={
                      seletedArea === 0
                        ? '#fff'
                        : 'var(--module-card-light-text-color)'
                    }
                  >
                    {t('Steps Completed')}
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
                      ? _round(data?.data?.beyond || 0, 2)?.toLocaleString()
                      : _round(moreStepToGoal || 0, 2)?.toLocaleString()}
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
                      ? t('Step Beyond The Goal')
                      : t('More Step To Goal')}
                  </Typography>
                </StyledDiv>
              </Grid>
            </Grid>
          ) : null}

          <Grid container spacing={2} mt={{ xs: 2, md: 0 }}>
            <Grid size={{ xs: 6, md: 12, lg: 6 }}>
              <StyledDiv className={isVisible ? '' : 'hidden'}>
                <Typography
                  variant='body2'
                  fontWeight={500}
                  color='var(--primary-button-background-color)'
                  noWrap
                >
                  {data?.data?.averagesteps?.toLocaleString() || 0}
                </Typography>
                <Typography mt={1} color='var(--module-card-light-text-color)'>
                  {getSingularPluralLabel(
                    data?.data?.averagesteps,
                    t('Avg. Daily Steps'),
                    t('Avg. Daily Step')
                  )}
                </Typography>
              </StyledDiv>
            </Grid>
            <Grid size={{ xs: 6, md: 12, lg: 6 }}>
              <StyledDiv className={isVisible ? '' : 'hidden'}>
                <Typography
                  variant='body2'
                  fontWeight={500}
                  color='var(--primary-button-background-color)'
                  noWrap
                >
                  {data?.data?.dailysteps?.toLocaleString() || 0}
                </Typography>
                <Typography mt={1} color='var(--module-card-light-text-color)'>
                  {getSingularPluralLabel(
                    data?.data?.dailysteps,
                    t(
                      `${
                        data?.sc?.rank_type === 'average_steps'
                          ? `${t('Avg')}. `
                          : ''
                      } ${t('Daily Steps Required')}`
                    ),
                    t(
                      `${
                        data?.sc?.rank_type === 'average_steps'
                          ? `${t('Avg')}. `
                          : ''
                      } ${t('Daily Step Required')}`
                    )
                  )}
                </Typography>
              </StyledDiv>
            </Grid>
          </Grid>
        </Box>
      )}
    </Box>
  );
};

export default StepChallengeLogGraph;
