'use client';

import { Fragment, useMemo } from 'react';
import Paper from '@mui/material/Paper';
import { useTranslation } from '@/contexts/LangContext';
import _map from 'lodash/map';
import _every from 'lodash/every';
import _slice from 'lodash/slice';
import _split from 'lodash/split';
import Typography from '@mui/material/Typography';
import { LineChart } from '@mui/x-charts/LineChart';
import {
  getLast7DaysGraphData,
  resolveCssVariable,
} from '@common/helpers/defaults';
import { ChartsTooltipContainer, useItemTooltip } from '@mui/x-charts';

const CustomItemTooltip = ({ graphList }: { graphList: any[] }) => {
  const { t } = useTranslation();
  const tooltipData = useItemTooltip();
  if (!tooltipData) {
    return null;
  }
  const dataIndex = tooltipData.identifier?.dataIndex;
  const fullDate =
    dataIndex !== undefined ? graphList?.[dataIndex]?.fulldate : '';

  return (
    <Fragment>
      <Paper
        elevation={0}
        sx={{
          m: 1,
          p: 1.5,
          border: '1px solid #D9D9D9',
          backgroundColor: 'rgba(255, 255, 255, 0.4)',
          backdropFilter: 'blur(5px)',
          borderRadius: '5px',
          padding: '7px',
        }}
      >
        <Typography fontSize='0.75rem' color='var(--theme-color)'>
          {`${tooltipData.formattedValue} ${t('Steps')}`}
        </Typography>
        <Typography
          fontSize='0.875rem'
          fontWeight={400}
          className='label'
          lineHeight='12px'
        >
          {fullDate}
        </Typography>
      </Paper>
    </Fragment>
  );
};

const FootballChallengeGraph = ({
  graphData,
  unit = 'lbs',
  graphHeight = 330,
}: any) => {
  const { t } = useTranslation();

  const graphList = useMemo(() => {
    const latestByDate = getLast7DaysGraphData(
      t,
      graphData,
      'steps',
      'added_date'
    );
    return latestByDate;
  }, [graphData]);

  const uData = useMemo(
    () =>
      _map(graphList, (item) => {
        const key = item?.key;
        if (typeof key === 'object' && key !== null) {
          return typeof key?.steps === 'number' ? key?.steps : 0;
        }
        return typeof key === 'number' ? key : 0;
      }),
    [graphList]
  );
  const xLabels = useMemo(
    () => _map(graphList, (item) => item?.date),
    [graphList]
  );
  const themeColor = resolveCssVariable('var(--theme-color)');
  const allZero = _every(uData, (opt) => opt === 0);

  return (
    <Fragment>
      <LineChart
        height={300}
        margin={{
          left: 0,
          right: 30, // add this
          bottom: -5, // adjust bottom as well
        }}
        slots={{
          legend: () => null,
        }}
        slotProps={{
          loadingOverlay: { message: 'Data should be available soon.' },
          noDataOverlay: { message: ' ' },
        }}
        grid={{
          vertical: false,
          horizontal: true,
        }}
        series={[
          {
            data: uData,
            label: t('Steps'),
            area: true,
            color: themeColor,
            showMark: true,
            baseline: 'min',
            curve: 'monotoneX',
          },
        ]}
        yAxis={
          !allZero
            ? [
                {
                  valueFormatter: (value: any) => `${value} ${t('Step')}`,
                  width: 70,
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
        xAxis={[
          {
            scaleType: 'point',
            data: graphList.length ? xLabels : [''],
            tickNumber: graphList.length || 3,
            // disableTicks: false,
            // tickSize: !allZero ? 6 : 6,
            tickLabelStyle: {
              fontSize: 12,
              marginTop: 15,
            },
          },
        ]}
        sx={{
          '& .MuiMarkElement-root:hover': {
            fill: 'var(--theme-color)',
            stroke: 'var(--theme-color)',
          },
          '& .MuiMarkElement-root': {
            transition: 'all 0.2s ease-in-out',
          },
          '& .MuiAreaElement-root': {
            fill: 'url(#myGradient) !important',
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
          <CustomItemTooltip graphList={graphList} />
        </ChartsTooltipContainer>
        <svg width='0' height='0'>
          <defs>
            <linearGradient id='myGradient' x1='0' x2='0' y1='0' y2='1'>
              <stop offset='5%' stopColor='var(--theme-color)' />
              <stop offset='95%' stopColor='var(--theme-opacity-20)' />
            </linearGradient>
          </defs>
        </svg>
      </LineChart>
    </Fragment>
  );
};

export default FootballChallengeGraph;
