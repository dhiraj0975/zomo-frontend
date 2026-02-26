'use client';
import React, { useEffect, useState } from 'react';
import { getBMIColor, handleDataColor } from '@common/helpers/colors';
import _map from 'lodash/map';
import _slice from 'lodash/slice';
import _round from 'lodash/round';
import _find from 'lodash/find';
import _flatMap from 'lodash/flatMap';
import _split from 'lodash/split';
import Box from '@mui/material/Box';
import Typography from '@mui/material/Typography';
import moment from 'moment';
import _flatten from 'lodash/flatten';
import { tooltipProps } from '@/components/Charts/TooltipConfig';
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
  Cell,
} from 'recharts';
import { useTranslation } from '@/contexts/LangContext';

interface ChartDataEntry {
  name: string;
  xLabel?: string;
  [key: string]: string | number | undefined;
}

const tabsConfig = {
  '0': [{ dataKey: 'bmi' }],
  '1': [{ dataKey: 'systolic' }, { dataKey: 'diastolic' }],
  '2': [{ dataKey: 'total' }],
  '3': [{ dataKey: 'glu' }, { dataKey: 'medi' }],
};

interface CustomTooltipProps {
  active?: boolean;
  payload?: any[];
  label?: string;
}

const CustomGraphTooltip: React.FC<CustomTooltipProps> = ({
  active,
  payload,
}) => {
  const { t } = useTranslation();
  if (!active || !payload?.length) return null;

  const { dataKey, payload: data } = payload[0] || {};

  const configMap: Record<
    string,
    { title: string; valueKey: string; colorKey: string }
  > = {
    bmi: { title: 'BMI', valueKey: 'bmi', colorKey: 'bmi_color' },
    systolic: {
      title: 'Systolic',
      valueKey: 'systolic',
      colorKey: 'systolic_color',
    },
    total: {
      title: 'Total Cholesterol',
      valueKey: 'total',
      colorKey: 'total_color',
    },
    glu: { title: 'Blood Glucose', valueKey: 'glu', colorKey: 'glu_color' },
  };

  const config = configMap[dataKey!];
  if (!config || !data) return null;

  const { title, valueKey, colorKey } = config;
  const value = data[valueKey];
  const color = data[colorKey];

  return (
    <Box className='custom-tooltip' sx={tooltipProps?.custom}>
      <Typography className='progress' fontSize='1rem'>
        {data.xLabel}
      </Typography>

      {dataKey === 'glu' && data.glucose_type && (
        <Typography className='progress' fontSize='0.875rem' color={color}>
          {`${t('F / R')} : ${t(data.glucose_type)}`}
        </Typography>
      )}

      <Typography className='progress' fontSize='0.875rem' color={color}>
        {`${t(title)}: ${value || 0}`}
      </Typography>

      {dataKey === 'systolic' && (
        <Typography
          className='progress'
          fontSize='0.875rem'
          color={data.diastolic_color}
        >
          {`${t('Diastolic')}: ${data.diastolic || 0}`}
        </Typography>
      )}

      {dataKey === 'glu' && (
        <Typography
          className='progress'
          fontSize='0.875rem'
          color={data.medi_color}
        >
          {`${t('Medication')}: ${data.medi || 0}`}
        </Typography>
      )}
    </Box>
  );
};

const BiomeAllTabsGraph = ({
  graphData,
  height,
  xAxisLabel,
  yAxisLabel,
  tabId,
}: any) => {
  const [finalData, setFinalData] = useState<ChartDataEntry[]>([]);

  useEffect(() => {
    if (!graphData) return;

    const slicedData = _slice(graphData, 0, 7);
    const transformedData: any = _map(
      slicedData,
      (item: any, index: number) => {
        const xLabel = _split(item?.date, ',', 1)[0];
        const uniqueName = `${index}`;

        switch (tabId) {
          case 'weight':
            return {
              name: uniqueName,
              bmi: _round(item?.bmi, 2),
              xLabel: xLabel,
            };

          case 'blood_pressure':
            return {
              name: uniqueName,
              systolic: item?.systolic,
              diastolic: item?.diastolic,
              xLabel: xLabel,
            };

          case 'cholesterol':
            return {
              name: uniqueName,
              total: item?.chol_total,
              xLabel: xLabel,
            };

          case 'blood_glucose':
            return {
              name: uniqueName,
              glu: item?.glucose,
              medi: item?.medication,
              xLabel: xLabel,
              glucose_type: item?.glucose_type,
            };

          default:
            return { name: uniqueName }; // Fallback case
        }
      }
    );
    setFinalData(transformedData);
  }, [graphData, tabId]);

  const getBarColor = (entry: any, dataKey: any) => {
    const value = entry?.[dataKey];
    let type = '';
    let tab = '';

    switch (dataKey) {
      case 'systolic':
      case 'diastolic':
        type = dataKey;
        tab = 'blood_pressure';
        break;
      case 'total':
        type = dataKey === 'tri' ? 'triglycerides' : dataKey;
        tab = 'cholesterol';
        break;
      case 'glu':
      case 'medi':
        type = entry?.glucose_type;
        tab = 'blood_glucose';
        break;
      case 'bmi':
        tab = 'weight';
        break;
    }

    return dataKey === 'bmi'
      ? getBMIColor(value)
      : handleDataColor(value, type, tab);
  };

  const currentTabIndex =
    tabId === 'weight'
      ? 0
      : tabId === 'blood_pressure'
      ? 1
      : tabId === 'cholesterol'
      ? 2
      : 3;

  const chartBars = _map(tabsConfig?.[currentTabIndex], (config) => {
    return {
      label: config?.dataKey,
      data: _map(finalData, (entry) => entry?.[config?.dataKey]),
      color: _map(finalData, (entry) => getBarColor(entry, config?.dataKey)),
    };
  });

  const totalDataset = _map(finalData, (entry, index) => {
    const obj: any = {
      name: entry?.name,
      xLabel: entry?.xLabel,
      ...(entry?.glucose_type !== undefined && {
        glucose_type: entry.glucose_type,
      }),
    };
    chartBars.forEach((bar) => {
      obj[bar.label] = bar.data?.[index];
      obj[`${bar.label}_color`] = bar.color?.[index];
    });
    return obj;
  });

  return (
    <Box style={{ width: '100%', height: 'inherit' }}>
      <Typography variant='subtitle1' sx={{ textAlign: 'center', mb: 1 }}>
        {xAxisLabel}
      </Typography>
      <ResponsiveContainer height={425} width={'100%'}>
        <BarChart
          data={totalDataset}
          barSize={20}
          margin={{ top: 10, left: 0, right: 10, bottom: 0 }}
          style={{}}
        >
          <XAxis
            dataKey='xLabel'
            tick={{ fontSize: 12, fill: 'var(--body-text-color)' }}
          />
          <YAxis
            tick={{ fontSize: 12, fill: 'var(--body-text-color)' }}
            tickFormatter={(val) => _round(val, 2)?.toString()}
          />
          <Tooltip content={<CustomGraphTooltip />} {...tooltipProps} />

          {/* Render dynamic bars with per-bar color */}
          {_map(chartBars, (bar, index) => {
            return (
              <Bar
                key={bar.label}
                dataKey={bar.label}
                stackId={`a-${index}`}
                radius={[15, 15, 0, 0]}
                minPointSize={2}
              >
                {totalDataset.map((entry, index) => (
                  <Cell
                    key={`cell-${index}`}
                    fill={entry[`${bar.label}_color`] || 'var(--theme-color)'}
                  />
                ))}
              </Bar>
            );
          })}
        </BarChart>
      </ResponsiveContainer>
    </Box>
  );
};

export default BiomeAllTabsGraph;
