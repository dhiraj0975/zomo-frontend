'use client';

import { Fragment, useMemo, useState } from 'react';

import CardStyled from '@/components/Card';
import ToolBar from '@/components/ToolBar/ToolBar';
import Box from '@mui/material/Box';
import Grid from '@mui/material/Grid';
import ListItem from '@mui/material/ListItem';
import ListItemAvatar from '@mui/material/ListItemAvatar';
import ListItemText from '@mui/material/ListItemText';
import Avatar from '@mui/material/Avatar';
import Typography from '@mui/material/Typography';
import _map from 'lodash/map';
import _find from 'lodash/find';
import _parseInt from 'lodash/parseInt';
import {
  ChartsTooltipContainer,
  LineChart,
  useItemTooltip,
} from '@mui/x-charts';
import { useTranslation } from '@/contexts/LangContext';
import useDynamicHeight from '../useDynamicHeight';
import { resolveCssVariable } from '@common/helpers/defaults';
import ProgressBar from '@/components/ProgressBar';
import _get from 'lodash/get';
import {
  LiveRunningTimeProgress,
  RemainingTimeProgress,
} from '@/app/(module)/(challenge)/my-challenges/(all-challenges)/relay-race/component/timeConversionHelper';
import CountDown from '../../../../(challenge)/my-challenges/components/CountDown';

const CustomItemTooltip = ({ graphList }: { graphList: any[] }) => {
  const { t } = useTranslation();
  const tooltipData = useItemTooltip();
  if (!tooltipData) {
    return null;
  }
  const dataIndex = tooltipData.identifier?.dataIndex;
  const userName = dataIndex !== undefined ? graphList?.[dataIndex]?.label : '';
  const timeCompleted =
    dataIndex !== undefined ? graphList?.[dataIndex]?.timeCompleted : '';

  return (
    <Box
      className='custom-tooltip'
      sx={{
        border: '1px solid #D9D9D9',
        backgroundColor: 'rgba(255, 255, 255, 0.4)',
        backdropFilter: 'blur(5px)',
        borderRadius: '12px',
        padding: '10px',
      }}
    >
      <Typography
        fontSize={'14px'}
        className='label'
        lineHeight={'12px'}
        mb={0.5}
      >
        {t(userName)}
      </Typography>
      <Typography
        className='progress'
        fontSize={'12px'}
        color={'#066CFF'}
        lineHeight={'12px'}
        mb={0.5}
      >{`Progress: ${tooltipData?.value} steps`}</Typography>
      <Typography
        className='progress'
        fontSize={'12px'}
        color={'#D9214E'}
        lineHeight={'12px'}
      >{`Completed in: ${timeCompleted}`}</Typography>
    </Box>
  );
};

const VirtualRelayRace = ({ data, gridHave }: any) => {
  const { ref, height } = useDynamicHeight('relay-race');
  const { t } = useTranslation();
  const MyTeamData = data?.data?.TeamMemberDetails || [];
  const convertTimeToSeconds = (timeString: string) => {
    if (!timeString) return 0;
    const [hours, minutes, seconds] = _map(timeString.split(':'), parseInt);
    return (hours || 0) * 3600 + (minutes || 0) * 60 + (seconds || 0);
  };
  const [hasCompleted, setHasCompleted] = useState(false);

  const xAxisData = _map(data?.data?.TeamMemberDetails, (item, index) => {
    const timeCompletedSeconds = convertTimeToSeconds(item?.timeCompleted);
    const timeRequiredSeconds = convertTimeToSeconds(item?.timeRequired);

    return {
      key: index,
      value: item?.completedSteps,
      label: item?.user?.name, // Name label
      timeCompleted: item?.timeCompleted,
    };
  });

  const seriesData = useMemo(
    () => _map(xAxisData, (item) => 0) || [],
    [xAxisData]
  );

  const xAxisKeys = useMemo(
    () => _map(xAxisData, (item) => item?.key) || [],
    [xAxisData]
  );

  const themeColor = resolveCssVariable('var(--theme-color)');

  const LiveProgress = LiveRunningTimeProgress(
    data?.data?.myTeamDetails?.timeCompleted,
    data?.data?.myTeamDetails?.timeRemaining
  );

  const getrunningTime = (time: any, item: any) => {
    if (time === 0 && !hasCompleted) {
      setHasCompleted(true);
    }
  };

  return (
    <CardStyled width='100%' ref={ref}>
      <ToolBar
        id='relay-race'
        currentTitle={data?.challengeDetails?.customname}
        href={`my-challenges/${data?.challengeDetails?.challenge_id}?${data?.ch?.bio_challenge_type}`}
        customName='View Challenge'
      />

      <Grid size={{ xs: 12, sm: 12, md: 12 }}>
        <ListItem
          disableGutters
          disablePadding
          sx={{ gap: { xs: 1, md: 1.75 }, mb: 2, mt: 1 }}
        >
          <ListItemAvatar sx={{ minWidth: 0 }}>
            <Avatar
              sx={{
                width: { xs: 40, md: 60 },
                height: { xs: 40, md: 60 },
              }}
              alt={data?.data?.myTeamDetails?.tname}
              src={data?.data?.myTeamDetails?.logo}
            />
          </ListItemAvatar>
          <ListItemText
            slotProps={{
              primary: {
                sx: {
                  fontSize: '1.125rem',
                  fontWeight: 500,
                },
              },
            }}
            primary={data?.data?.myTeamDetails?.tname}
          />
        </ListItem>
        <ProgressBar
          // progress={data?.data?.myTeamDetails?.progress || 0}
          progress={
            _find(data?.data?.TeamMemberDetails, { baton_status: 2 })
              ? LiveProgress
              : _find(data?.data?.TeamMemberDetails, { baton_status: 1 })
              ? RemainingTimeProgress(
                  data?.data?.myTeamDetails?.timeCompleted,
                  data?.data?.myTeamDetails?.timeRequired
                )
              : 100
          }
          height={8}
          // leftText={data?.data?.myTeamDetails?.completedsteps_str}
          // rightText={data?.data?.myTeamDetails?.dailysteps_str}
          bottomLeftText={data?.data?.myTeamDetails?.bottomLeftText}
          // bottomRightText={data?.data?.myTeamDetails?.timeRemaining}
          bottomRightText={
            <Fragment>
              <Typography
                variant='h3'
                component={'span'}
                fontWeight={500}
                mr={0.5}
              >
                {_find(data?.data?.TeamMemberDetails, { baton_status: 2 }) ? (
                  <CountDown
                    initialSeconds={
                      convertTimeToSeconds(
                        data?.data?.myTeamDetails?.timeRemaining
                      ) || 0
                    }
                    liveTime={(time: number) => {
                      getrunningTime(time, data?.data?.TeamMemberDetails[0]); // Pass the time and team member to getrunningTime
                    }}
                    size={'1.375rem'}
                    weight={600}
                  />
                ) : _find(data?.data?.TeamMemberDetails, {
                    baton_status: 1,
                  }) ? (
                  data?.data?.myTeamDetails?.timeRemaining
                ) : (
                  '00:00:00'
                )}
              </Typography>
              {t('Remaining')}
            </Fragment>
          }
        />
      </Grid>

      <Box height={height}>
        <LineChart
          height={300}
          margin={{
            left: 0,
          }}
          series={[
            {
              data: seriesData,
              area: true,
              showMark: true,
              color: themeColor,
              baseline: 'min',
              curve: 'monotoneX',
            },
          ]}
          slotProps={{
            loadingOverlay: { message: ' ' },
            noDataOverlay: { message: ' ' },
          }}
          xAxis={[
            {
              scaleType: 'point',
              data: xAxisData?.length ? xAxisKeys : ['', '', ''],
              valueFormatter: (key) => {
                return (
                  _find(xAxisData, (item) => item?.key === key)?.label || key
                );
              },
            },
          ]}
          yAxis={
            xAxisData.length
              ? [
                  {
                    min: 0,
                    max: _get(data, 'data.maxCompletedSteps', 5),
                    valueFormatter: (value: any) => `${value}`,
                    width: 50,
                  },
                ]
              : [
                  {
                    min: 0,
                    max: 5,
                    valueFormatter: (value: any) => `${value}`,
                    width: 30,
                  },
                ]
          }
          axisHighlight={{ x: 'none', y: 'none' }}
          grid={{
            vertical: true,
            horizontal: true,
          }}
          sx={{
            '& .MuiAreaElement-root': {
              fill: 'url(#myGradient) !important',
            },
            '& .MuiMarkElement-root:hover': {
              fill: 'var(--theme-color)',
              stroke: 'var(--theme-color)',
            },
            '& .MuiMarkElement-root': {
              transition: 'all 0.2s ease-in-out',
            },
          }}
        >
          <ChartsTooltipContainer
            trigger='item'
            sx={{
              '& .MuiChartsTooltipContainer-paper': {
                backgroundColor: 'transparent',
                boxShadow: 'none',
                border: 'none',
                padding: 0,
              },
              '& .MuiTooltip-arrow': {
                color: 'transparent',
              },
            }}
          >
            <CustomItemTooltip graphList={xAxisData} />
          </ChartsTooltipContainer>
          <defs>
            <linearGradient id='myGradient' x1='0' x2='0' y1='0' y2='1'>
              <stop
                offset='5%'
                stopColor='var(--primary-button-background-color)'
              />
              <stop
                offset='95%'
                stopColor='var(--primary-button-back-opacity)'
              />
            </linearGradient>
          </defs>
        </LineChart>
      </Box>
    </CardStyled>
  );
};

export default VirtualRelayRace;
