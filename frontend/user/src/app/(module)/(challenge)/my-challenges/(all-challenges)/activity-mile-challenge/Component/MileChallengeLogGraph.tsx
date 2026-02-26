import ActiveShapePieChart from '@/components/Charts/ActiveShapePieChart';
import Typography from '@mui/material/Typography';
import Grid from '@mui/material/Grid';
import React, { Fragment, useState } from 'react';
import styled from '@emotion/styled';
import Box from '@mui/material/Box';
import _round from 'lodash/round';
import { useTranslation } from '@/contexts/LangContext';
import { useSearchParams } from 'next/navigation';
import useMediaQuery from '@mui/material/useMediaQuery';
import { SCREEN_SOLUTION } from '@common/constants/defaults';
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

const StyledDiv = styled(Grid)`
  ${slideInFromBottom}
  ${slideOutToBottom}

  background-color: var(--card-background-color);
  padding: 16px;
  border-radius: 12px;
  height: auto;
  animation: slideInFromBottom 0.3s ease forwards;

  &.hidden {
    animation: slideOutToBottom 0.3s ease forwards;
  }
`;

const InfoCard = ({
  value,
  label,
  backgroundColor = 'var(--card-background-color)',
  valueColor = 'var(--primary-button-background-color)',
  labelColor = 'var(--module-card-light-text-color)',
}: {
  value: number | string;
  label: string;
  backgroundColor?: string;
  valueColor?: string;
  labelColor?: string;
}) => (
  <StyledDiv
    size={{ xs: 6, md: 12, lg: 6 }}
    style={{ backgroundColor: backgroundColor }}
  >
    <Typography variant='h1' fontWeight={500} color={valueColor}>
      {value}
    </Typography>
    <Typography mt={1} color={labelColor}>
      {label}
    </Typography>
  </StyledDiv>
);
const MileChallengeLogGraph: any = ({ data, type }: any) => {
  const { t } = useTranslation();
  const searchParams = useSearchParams();
  const tab: any = searchParams.get('tab');
  const isToday = tab === '1' ? 1 : 0;
  const isMobile = useMediaQuery(SCREEN_SOLUTION.MOBILE);
  const [selectedArea, setSelectedArea] = useState<any>(0);
  const moreStepToGoal =
    data?.data?.totalsteps - data?.data?.totalstepscompleted || 0;
  const checkBeyond = data?.data?.totalsteps - data?.data?.completedsteps >= 0;

  const handlePieSelectedArea = (area: any) => {
    setSelectedArea(area);
  };
  return (
    <Box height={'95%'}>
      {isToday === 1 ? (
        <Box
          mt={0}
          gap={3}
          height={'100%'}
          display='flex'
          flexDirection='column'
        >
          <ActiveShapePieChart
            Completedvale={data?.data?.today?.completedsteps || 0}
            goalValue={
              !checkBeyond
                ? data?.data?.today?.remainsteps || 0
                : Math.abs(data?.data?.today?.beyond)
            }
            totalvalue={data?.data?.today?.completedsteps || 0}
            type={type}
            innerR={80}
            outerR={90}
            hideOuterText={true}
            completedText={t('Miles')}
            completedText1={t('Completed')}
            centerText={t(
              getSingularPluralLabel(
                data?.data?.today?.completedsteps,
                t('Miles Completed'),
                t('Mile Completed')
              )
            )}
          />

          <Grid container spacing={2}>
            <InfoCard
              value={
                data?.data?.today?.remainsteps <= 0
                  ? Math.abs(_round(data?.data?.today?.beyond, 2) || 0)
                  : data?.data?.today?.remainsteps || 0
              }
              label={t(
                (data?.data?.today?.beyond ?? 0) < 0
                  ? getSingularPluralLabel(
                      Math.abs(data?.data?.today?.beyond ?? 0),
                      t('Miles Beyond The Goal'),
                      t('Mile Beyond The Goal')
                    )
                  : getSingularPluralLabel(
                      data?.data?.today?.remainsteps ?? 0,
                      t('More Miles To Goal'),
                      t('More Mile To Goal')
                    )
              )}
            />
            <InfoCard
              value={data?.data?.dailysteps || 0}
              label={t(
                `${
                  data?.sc?.rank_type === 'average_steps' ? 'Avg. ' : ''
                }${getSingularPluralLabel(
                  data?.data?.dailysteps ?? 0,
                  t('Daily Miles Required'),
                  t('Daily Mile Required')
                )}`
              )}
            />
          </Grid>
        </Box>
      ) : (
        <Box
          mt={0}
          height={'100%'}
          gap={2}
          display='flex'
          flexDirection='column'
          justifyContent='space-between'
        >
          {data?.data?.totalstepscompleted !== 0 ? (
            <ActiveShapePieChart
              Completedvale={data?.data?.totalstepscompleted || 0}
              goalValue={
                data?.data?.totalsteps - data?.data?.totalstepscompleted || 0
              }
              totalvalue={data?.data?.totalsteps || 0}
              goalText={t(
                getSingularPluralLabel(
                  moreStepToGoal,
                  t('More Miles'),
                  t('More Mile')
                )
              )}
              goalText1={t('To Goal')}
              type={type}
              innerR={80}
              outerR={90}
              completedText={t(
                getSingularPluralLabel(
                  data?.data?.totalstepscompleted ?? 0,
                  t('Miles'),
                  t('Mile')
                )
              )}
              completedText1={t('Completed')}
              centerText={t(
                getSingularPluralLabel(
                  data?.data?.totalsteps ?? 0,
                  t('Total Miles Required'),
                  t('Total Mile Required')
                )
              )}
              selectedArea={(area: any) => handlePieSelectedArea(area)}
            />
          ) : (
            <ActiveShapePieChart
              Completedvale={data?.data?.completedsteps || 1}
              goalValue={data?.data?.remainsteps || 0}
              totalvalue={data?.data?.totalsteps || 0}
              innerR={80}
              outerR={90}
              centerText={t(
                getSingularPluralLabel(
                  data?.data?.totalsteps ?? 0,
                  t('Total Miles Required'),
                  t('Total Mile Required')
                )
              )}
              hideOuterText={true}
            />
          )}
          {isMobile ? (
            <Grid container spacing={2} mt={0}>
              <InfoCard
                value={data?.data?.totalstepscompleted || 0}
                label={t(
                  getSingularPluralLabel(
                    data?.data?.totalstepscompleted ?? 0,
                    t('Miles completed'),
                    t('Mile completed')
                  )
                )}
                backgroundColor={
                  selectedArea === 0
                    ? 'var(--theme-color)'
                    : 'var(--card-background-color)'
                }
                valueColor={
                  selectedArea === 0
                    ? '#fff'
                    : 'var(--primary-button-background-color)'
                }
                labelColor={
                  selectedArea === 0
                    ? '#fff'
                    : 'var(--module-card-light-text-color)'
                }
              />

              <InfoCard
                value={moreStepToGoal}
                label={t(
                  getSingularPluralLabel(
                    moreStepToGoal ?? 0,
                    t('More Miles To Goal'),
                    t('More Mile To Goal')
                  )
                )}
                backgroundColor={
                  selectedArea === 1
                    ? 'var(--theme-color)'
                    : 'var(--card-background-color)'
                }
                valueColor={
                  selectedArea === 1
                    ? '#fff'
                    : 'var(--primary-button-background-color)'
                }
                labelColor={
                  selectedArea === 1
                    ? '#fff'
                    : 'var(--module-card-light-text-color)'
                }
              />
            </Grid>
          ) : null}
          <Grid container spacing={2}>
            <InfoCard
              value={data?.data?.averagesteps || 0}
              label={t(
                getSingularPluralLabel(
                  data?.data?.averagesteps ?? 0,
                  t('Avg. Daily Miles'),
                  t('Avg. Daily Mile')
                )
              )}
            />
            <InfoCard
              value={data.data?.dailysteps || 0}
              label={t(
                `${
                  data?.sc?.rank_type === 'average_steps' ? 'Avg. ' : ''
                }${getSingularPluralLabel(
                  data?.data?.dailysteps ?? 0,
                  t('Daily Miles Required'),
                  t('Daily Mile Required')
                )}`
              )}
            />
          </Grid>
        </Box>
      )}
    </Box>
  );
};

export default MileChallengeLogGraph;
