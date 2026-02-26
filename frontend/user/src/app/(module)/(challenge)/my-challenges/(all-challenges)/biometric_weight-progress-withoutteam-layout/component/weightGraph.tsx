'use client';

import { useMemo } from 'react';
import Box from '@mui/material/Box';
import Paper from '@mui/material/Paper';
import Typography from '@mui/material/Typography';
import _map from 'lodash/map';
import _round from 'lodash/round';
import { LineChart } from '@mui/x-charts/LineChart';

import { useTranslation } from '@/contexts/LangContext';

import {
  getLast7DaysGraphData,
  resolveCssVariable,
} from '@common/helpers/defaults';
import {
  ChartsTooltipContainer,
  useItemTooltip,
} from '@mui/x-charts/ChartsTooltip';

const CustomItemTooltip = ({ graphList }: { graphList: any[] }) => {
  const { t } = useTranslation();
  const tooltipData = useItemTooltip();
  if (!tooltipData) {
    return null;
  }
  const dataIndex = tooltipData.identifier?.dataIndex;
  const fullDate = dataIndex !== undefined ? graphList?.[dataIndex]?.date : '';

  return (
    <>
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
          {`${t('Weight')}: ${tooltipData.formattedValue} ${t('lbs')}`}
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
    </>
  );
};

const WeightGraph = ({ graphData }: any) => {
  const { t } = useTranslation();

  const graphList = useMemo(() => {
    const latestByDate = getLast7DaysGraphData(
      t,
      graphData,
      'weight',
      'added_date_copy'
    );
    return latestByDate;
  }, [graphData]);

  const uData = useMemo(
    () => _map(graphList, (item) => item?.key),
    [graphList]
  );
  const xLabels = useMemo(
    () => _map(graphList, (item) => item?.date),
    [graphList]
  );
  const themeColor = resolveCssVariable('var(--theme-color)');

  return (
    <Box>
      <LineChart
        height={330}
        margin={{
          left: -3,
          bottom: -5,
        }}
        slots={{
          legend: () => null,
        }}
        slotProps={{
          loadingOverlay: { message: t('Data should be available soon.') },
          noDataOverlay: { message: ' ' },
        }}
        grid={{
          vertical: false,
          horizontal: true,
        }}
        series={[
          {
            data: uData,
            label: t('Weight'),
            area: true,
            color: themeColor,
            showMark: true,
            baseline: 'min',
            curve: 'monotoneX',
          },
        ]}
        yAxis={
          graphList.length
            ? [
                {
                  valueFormatter: (value: any) =>
                    `${_round(value, 2)} ${t('lbs')}`,
                  width: 68,
                },
              ]
            : [
                {
                  min: 0,
                  max: 5,
                  valueFormatter: (value: any) => `${value} ${t('lbs')}`,
                  width: 50,
                },
              ]
        }
        axisHighlight={{ x: 'none', y: 'none' }}
        xAxis={[
          {
            scaleType: 'point',
            data: graphList.length ? xLabels : ['', '', ''],
            tickNumber: graphList.length || 3,
            disableTicks: true,
            tickSize: graphList.length ? 6 : 0,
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
    </Box>
  );
};

export default WeightGraph;
