'use client';

import { Fragment, useEffect, useState } from 'react';

import { Pie, PieChart, ResponsiveContainer, Sector, Tooltip } from 'recharts';
import _map from 'lodash/map';
import useMediaQuery from '@mui/material/useMediaQuery';
import { SCREEN_SOLUTION } from '@common/constants/defaults';
import _round from 'lodash/round';
import Box from '@mui/material/Box';
import { useTranslation } from '@/contexts/LangContext';

interface RenderActiveShapeProps {
  cx: number;
  cy: number;
  midAngle: number;
  innerRadius: number;
  outerRadius: number;
  startAngle: number;
  endAngle: number;
  fill: string;
  payload: { name: string };
  percent: number;
  value: number;
  totalSteps: number;
  showText?: boolean;
  isMobile: boolean;
  hideOuterText?: boolean;
  hideOuterLine?: boolean;
  completedText: string;
  goalText: string;
  centerText: string;
  showInPointer: boolean;
  name1: string;
  completedText1: string;
}

const renderActiveShape = (
  props: RenderActiveShapeProps & { totalSteps: number; t: any }
) => {
  const {
    cx,
    cy,
    innerRadius,
    outerRadius,
    startAngle,
    endAngle,
    fill = 'var(--primary-button-background-color)', // default color
    payload,
    value,
    totalSteps,
    showText = true,
    isMobile,
    hideOuterText,
    hideOuterLine,
    centerText,
    showInPointer,
    name1,
    t,
  } = props;
  const xOffset = outerRadius + 25; // Move text to the right side
  const ex = cx + xOffset;
  const ey = cy;

  return (
    <g>
      <text
        x={cx}
        y={cy}
        dy={!showText ? 10 : 0}
        fontSize={24}
        textAnchor='middle'
        fill={'var(--primary-button-background-color)'}
      >
        {typeof totalSteps === 'string'
          ? totalSteps
          : _round(totalSteps, 2).toLocaleString() || 0}
      </text>
      {showText && (
        <text
          x={cx}
          y={cy}
          dy={20}
          fontSize={14}
          textAnchor='middle'
          style={{
            maxWidth: '30px',
            textTransform: 'capitalize',
          }}
          fill={'var(--primary-button-background-color)'}
        >
          {centerText || t('Steps Required')}
        </text>
      )}
      <Sector
        cx={cx}
        cy={cy}
        innerRadius={innerRadius}
        outerRadius={outerRadius}
        startAngle={startAngle}
        endAngle={endAngle}
        fill={fill}
      />
      {!hideOuterLine && (
        <Sector
          cx={cx}
          cy={cy}
          startAngle={startAngle}
          endAngle={endAngle}
          innerRadius={outerRadius + 6}
          outerRadius={outerRadius + 10}
          fill={fill}
        />
      )}
      {!isMobile && !hideOuterText && (
        <Fragment>
          {showInPointer && (
            <Fragment>
              <path
                d={`L${ex},${ey}`}
                stroke={'var(--primary-button-background-color)'}
              />
              <circle cx={ex} cy={ey} r={2} fill={fill} />
            </Fragment>
          )}
          <text
            x={ex}
            y={ey}
            dy={-13}
            fontSize={14}
            fill='var(--primary-button-background-color)'
          >
            {value?.toLocaleString() || 0}
          </text>
          {name1 && (
            <text
              x={ex}
              y={ey + 15}
              fontSize={12}
              fill='var(--primary-button-background-color)'
            >
              {name1}
            </text>
          )}
          <text
            x={ex}
            y={ey}
            fontSize={12}
            fill='var(--primary-button-background-color)'
          >
            {payload?.name}
          </text>
        </Fragment>
      )}
    </g>
  );
};

const ActiveShapePieChart: any = ({
  gData,
  height,
  data,
  Completedvale,
  goalValue,
  totalvalue,
  innerR,
  outerR,
  showText,
  type,
  hideOuterText,
  hideOuterLine,
  completedText,
  goalText,
  centerText,
  showInPointer,
  goalText1,
  completedText1,
  selectedArea = () => {},
}: any) => {
  const { t } = useTranslation();
  const [activeIndex, setActiveIndex] = useState<number | any>(0);
  const totalSteps = totalvalue || gData?.totalsteps || 0;
  const isMobile = useMediaQuery(SCREEN_SOLUTION.MOBILE);

  const graphData = [
    {
      name1: completedText1 || ``,
      name: completedText || t(`Steps Completed`),
      value:
        typeof Completedvale === 'string'
          ? Completedvale
          : _round(Completedvale, 2) || gData?.totalstepscompleted || 0,
      color: 'var(--progress-bar-color)', // color for completed steps
    },
    {
      name1: goalText1 || t('More Steps'),
      name: goalText || t('To Goal'),
      value: _round(goalValue, 2) || gData?.remainsteps || 0,
      color: 'var(--heading-opacity)', // color for remaining steps
    },
  ];

  useEffect(() => {
    setActiveIndex(0);
  }, [data]);

  const customActiveShape: any = (props: RenderActiveShapeProps) => {
    return renderActiveShape({
      ...props,
      totalSteps,
      showText,
      isMobile,
      hideOuterText,
      hideOuterLine,
      completedText,
      goalText,
      centerText,
      showInPointer,
      t,
    });
  };

  const onPieEnter = (_: any, index: number) => {
    setActiveIndex(index);
    selectedArea(index);
  };
  return (
    <Box width='100%' height={height || 220}>
      <ResponsiveContainer>
        <PieChart>
          <Pie
            data={data || graphData}
            dataKey='value'
            activeIndex={activeIndex}
            activeShape={customActiveShape}
            onMouseEnter={onPieEnter}
            innerRadius={innerR || 60}
            outerRadius={outerR || 75}
            fill={'var(--progress-bar-color)'}
            paddingAngle={3}
          />
          <Tooltip
            contentStyle={{ display: 'none' }}
            defaultIndex={activeIndex}
          />
        </PieChart>
      </ResponsiveContainer>
    </Box>
  );
};

export default ActiveShapePieChart;
