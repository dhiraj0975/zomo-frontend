import Box from '@mui/material/Box';
import Stack from '@mui/material/Stack';
import Typography from '@mui/material/Typography';
import Grid from '@mui/material/Grid';
import React from 'react';
import { PieChart, Pie, Cell } from 'recharts';
import FiberManualRecordIcon from '@mui/icons-material/FiberManualRecord';
import _map from 'lodash/map';
import { NULL } from '@common/constants/defaults';
import { useTranslation } from '@/contexts/LangContext';

const COLORS = ['#0C5DE7', '#12C05B', '#FF8B26', '#FF8042'];

const PieChartWithCustomizedLabel = ({ width, height, data }: any) => {
  const { t } = useTranslation();

  const renderCustomizedLabel = ({
    cx,
    cy,
    midAngle,
    innerRadius,
    outerRadius,
    percent,
  }: any) => {
    const radius = innerRadius + (outerRadius - innerRadius) * 0.5;
    const x = cx + radius * Math.cos(-midAngle * (Math.PI / 180));
    const y = cy + radius * Math.sin(-midAngle * (Math.PI / 180));

    return (
      <text
        x={x}
        y={y}
        fill='white'
        textAnchor={x > cx ? 'start' : 'end'}
        dominantBaseline='central'
      >
        {`${(percent * 100).toFixed(0)}%`}
      </text>
    );
  };

  const totalValue = data.reduce((acc: any, cur: any) => acc + cur.value, 0);
  return (
    <Stack alignItems={'center'} gap={{ xs: 1, md: 2 }}>
      {totalValue ? (
        <PieChart width={width} height={height}>
          <Pie
            data={data}
            labelLine={false}
            label={renderCustomizedLabel}
            cx={'50%'}
            cy={'50%'}
            outerRadius={100}
            fill='#8884d8'
            dataKey='value'
          >
            {_map(data, (entry: any, index: number) => (
              <Cell
                key={`cell-${index}`}
                fill={COLORS[index % COLORS.length]}
              />
            ))}
          </Pie>
        </PieChart>
      ) : (
        <Box width={'100%'} padding={3}>
          <Typography
            variant='subtitle1'
            color='var(--light-text-color)'
            textAlign='center'
          >
            {t(
              'No graph data available for this date. Please add some data to see the graph'
            )}
          </Typography>
        </Box>
      )}
      <Grid
        container
        size={12}
        spacing={1}
        direction='column'
        alignItems='flex-start'
        justifyContent='center'
      >
        {_map(data, (entry: any, index: number) => {
          return (
            <Grid
              key={`legend-${index}`}
              size={{ xs: 12 }}
              container
              alignItems='stretch'
              justifyContent='center'
              spacing={1}
            >
              <Grid size={{ xs: 2, sm: 1 }}>
                <FiberManualRecordIcon
                  sx={{ color: COLORS[index % COLORS.length] }}
                />
              </Grid>
              <Grid size={{ xs: 8, sm: 9 }}>
                <Typography variant='body2' fontWeight={500}>
                  {t(entry?.name)}
                </Typography>
              </Grid>
              <Grid size={{ xs: 2 }}>
                <Typography
                  fontWeight={500}
                  color='var(--placeholder-text-color)'
                >
                  {`${entry?.value.toFixed(2)}`}
                </Typography>
              </Grid>
            </Grid>
          );
        })}
      </Grid>
    </Stack>
  );
};

export default PieChartWithCustomizedLabel;
