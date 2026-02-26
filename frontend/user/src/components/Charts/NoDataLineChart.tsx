import * as React from 'react';
import Stack from '@mui/material/Stack';
import { LineChart } from '@mui/x-charts/LineChart';

const emptySeries = {
  series: [],
  margin: { top: 10, right: 10, left: 25, bottom: 25 },
};

const data = [
  {
    date: 'mon',
    value: 0,
  },
  {
    date: 'tue',
    value: 0,
  },
  {
    date: 'wed',
    value: 0,
  },
  {
    date: 'thu',
    value: 0,
  },
  {
    date: 'fri',
    value: 0,
  },
  {
    date: 'sat',
    value: 0,
  },
  {
    date: 'sun',
    value: 0,
  },
];

export default function NoDataLineChart({ height = 258 }: any) {
  return (
    <Stack direction={{ md: 'row', xs: 'column' }} sx={{ width: '100%' }}>
      <LineChart
        height={height}
        yAxis={[{ min: 0, max: 5 }]}
        xAxis={[
          {
            scaleType: 'time',
            data: data,
            tickNumber: 3,
          },
        ]}
        {...emptySeries}
      />
    </Stack>
  );
}
