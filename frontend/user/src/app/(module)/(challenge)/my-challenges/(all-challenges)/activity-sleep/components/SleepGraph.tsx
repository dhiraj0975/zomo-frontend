'use client';

import { PieChart } from '@mui/x-charts/PieChart';
import React, { useMemo, useRef } from 'react';
import _map from 'lodash/map';
import _filter from 'lodash/filter';
import _reduce from 'lodash/reduce';
import _max from 'lodash/max';
import _isEmpty from 'lodash/isEmpty';
import { tooltipProps } from '@/components/Charts/TooltipConfig';
import {
  Bar,
  BarChart,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from 'recharts';
import Box from '@mui/material/Box';
import Stack from '@mui/material/Stack';
import Typography from '@mui/material/Typography';
import styled from '@emotion/styled';
import { useTranslation } from '@/contexts/LangContext';
import _head from 'lodash/head';
import _split from 'lodash/split';
import {
  convertDecimalToHrMin,
  getLast7DaysGraphData,
} from '@common/helpers/defaults';
import { useSearchParams } from 'next/navigation';
import Grid from '@mui/material/Grid';
import { HighlightItemData } from '@mui/x-charts';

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
interface CustomTooltipProps {
  active?: boolean;
  payload?: any[];
  label?: string;
}
const CustomGraphTooltip: React.FC<CustomTooltipProps> = ({
  active,
  payload,
  label = '',
}) => {
  const { t } = useTranslation();
  if (active && payload && payload.length) {
    const progressPayload = payload[0];
    const isRemmain = progressPayload?.payload?.Key_StackedBarKey > 0;

    if (progressPayload) {
      return (
        <Box className='custom-tooltip' sx={tooltipProps?.custom}>
          <Typography variant='caption' className='label'>
            {t(label)}
          </Typography>
          <Typography
            className='progress'
            fontSize={'0.75rem'}
            color={'var(--theme-color)'}
          >{`${t('Completed Duration')}: ${
            progressPayload?.payload?.fulldate
          }`}</Typography>

          <Typography
            className='progress'
            fontSize={'0.75rem'}
            color={'var(--disable-button-color)'}
          >{`${t('Required Duration')}: ${
            progressPayload?.payload?.StackedBar
          }`}</Typography>
          <Typography
            className='progress'
            fontSize='0.75rem'
            color={'var(--input-text-color)'}
          >
            Remaining Duration:{' '}
            {isRemmain
              ? convertDecimalToHrMin(
                  progressPayload?.payload?.Key_StackedBarKey
                )
              : t('0 Hr 0 Min')}
          </Typography>
        </Box>
      );
    }
  }

  return null;
};

const SleepGraph = ({ data, sleepList, loading }: any) => {
  const isTeam = data?.sc?.team === 1;
  const { t } = useTranslation();
  const searchParams = useSearchParams();
  const tab: any = searchParams.get('tab');
  const tabId = tab === '1' ? 1 : 2;
  const chartRef = useRef(null);
  const [highlightedItem, setHighlightedItem] = React.useState<
    HighlightItemData | null | any
  >({
    seriesId: 'default-series',
    dataIndex: 1, // Index of "Completed" in the dataset
  });
  const totalDataset = useMemo(() => {
    const latestByDate = getLast7DaysGraphData(
      t,
      sleepList,
      'totalTime',
      'collectionDate_copy',
      true,
      data?.data?.dailysleeprequired
    );
    return latestByDate;
  }, [sleepList]);

  const placeholderData = [
    { date: '', key: 0 },
    { date: '', key: 0 },
    { date: '', key: 0 },
    { date: '', key: 0 },
    { date: '', key: 0 },
    { date: '', key: 0 },
    { date: '', key: 0 },
  ];

  const today = new Date().toISOString().split('T')[0]; // 'YYYY-MM-DD'

  // Filter today's logs
  const todaySleep = _filter(
    sleepList,
    (item) => _split(item?.logDate_copy, ' ')[0] === today
  );

  // Calculate completed duration (in hours)
  const completed = _reduce(
    todaySleep,
    (acc, item) => acc + (item?.water + item?.amount / 60),
    0
  );

  const dataSet = [
    {
      id: 'A',
      label: t('Left duration'),
      color: '#CFD3D4',
      value: _max([24 - completed, 0]) || 0,
    },
    {
      id: 'B',
      label: t('Completed duration'),
      color: 'var(--theme-color)',
      value: completed,
    },
  ];

  return tabId === 1 ? (
    <Stack
      sx={{
        '.recharts-tooltip-cursor': {
          fill: 'var(--theme-color)',
          opacity: 0.1,
        },
      }}
      height={'100%'}
      alignItems={'center'}
      justifyContent={'center'}
    >
      <div
        onMouseLeave={() =>
          setHighlightedItem({
            seriesId: 'mySeries',
            dataIndex: 1,
          })
        }
      >
        <PieChart
          ref={chartRef}
          series={[
            {
              data: dataSet,
              highlightScope: { fade: 'global', highlight: 'item' },
              highlighted: {
                color: 'var(--theme-color)',
              },
              faded: {
                innerRadius: 30,
                additionalRadius: -30,
                color: 'gray',
              },
              arcLabel: (item) => {
                const totalMinutes = item?.value * 60;
                const hours = Math.floor(totalMinutes / 60);
                const minutes = Math.round(totalMinutes % 60);
                return `${hours} ${t('hr')} ${minutes} ${t('min')}`;
              },
              valueFormatter: (item: { value: number }) => {
                const totalMinutes = item?.value * 60;
                const hours = Math.floor(totalMinutes / 60);
                const minutes = Math.round(totalMinutes % 60);
                return `${hours} ${t('hr')} ${minutes} ${t('min')}`;
              },
              arcLabelMinAngle: 55,
              arcLabelRadius: '50%',
              id: 'mySeries',
            },
          ]}
          height={300}
          highlightedItem={{
            seriesId: 'mySeries',
            dataIndex: highlightedItem?.dataIndex,
          }}
          onHighlightChange={(event: any) => {
            setHighlightedItem({
              seriesId: event?.seriesId,
              dataIndex: event?.dataIndex,
            });
          }}
          margin={{
            top: 5,
            right: 0,
            bottom: 10,
            left: 0,
          }}
          slotProps={{
            legend: {
              sx: { display: 'none' },
              direction: 'horizontal',
              position: {
                vertical: 'bottom',
                horizontal: 'center',
              },
            },
          }}
        />
      </div>
    </Stack>
  ) : (
    <>
      <ResponsiveContainer
        height={
          totalDataset && totalDataset.length > 0
            ? isTeam
              ? 250
              : 350
            : isTeam
            ? 250
            : 350
        }
      >
        <BarChart
          data={totalDataset.length ? totalDataset : placeholderData}
          barSize={20}
          margin={{ top: 20, left: -30, right: 10, bottom: 10 }}
        >
          <XAxis
            tick={{ fontSize: '12px', fill: 'var(--body-text-color)' }}
            dataKey='date'
            fontSize={14}
            fontWeight={400}
            fill='var(--body-text-color)'
            className='padding-top-6'
          />
          <YAxis
            tick={{ fontSize: '12px', fill: 'var(--body-text-color)' }}
            fontSize={14}
            fontWeight={400}
            fill='var(--body-text-color)'
            tickFormatter={(value) => `${value}`}
            {...(_isEmpty(totalDataset) && { ticks: [0, 1, 2, 3, 4, 5] })}
            domain={_isEmpty(totalDataset) ? [0, 5] : [0, 'auto']}
          />

          <Tooltip
            content={
              _isEmpty(totalDataset) ? () => null : <CustomGraphTooltip />
            }
            {...tooltipProps}
          />
          <Bar
            dataKey='key'
            fill='var(--theme-color)'
            minPointSize={2}
            width={5}
            stackId='a'
            radius={[15, 15, 0, 0]}
          />

          <Bar
            dataKey='StackedBarKey'
            fill='var(--disable-button-color)'
            minPointSize={2}
            width={5}
            radius={[15, 15, 0, 0]}
          />
        </BarChart>
      </ResponsiveContainer>
      {isTeam && (
        <Grid container spacing={2} mt={0}>
          <Grid size={{ xs: 6 }}>
            <StyledDiv>
              <Typography
                variant='h1'
                fontWeight={500}
                color='var(--primary-button-background-color)'
                noWrap
              >
                {data?.data?.dailysleeprequired?.toLocaleString() || 0}
              </Typography>
              <Typography
                mt={1}
                color='var(--module-card-light-text-color)'
                textTransform={'capitalize'}
              >
                {t('Daily Required')}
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
                {data?.data?.totalsleeprequired?.toLocaleString() || 0}
              </Typography>
              <Typography
                mt={1}
                color='var(--module-card-light-text-color)'
                textTransform={'capitalize'}
              >
                {t('Total Required')}
              </Typography>
            </StyledDiv>
          </Grid>
        </Grid>
      )}
    </>
  );
};

export default SleepGraph;
