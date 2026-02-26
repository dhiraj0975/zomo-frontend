import * as React from 'react';
import { Cell, Label, Pie, PieChart } from 'recharts';
import _map from 'lodash/map';

interface Data {
  name: string;
  value: number;
  [key: string]: string | number;
}

interface Props {
  data: Data[] | number;
  size: number;
}

export default function PieChartWithCenterLabel({ data, size }: Props) {
  const newData: Data[] =
    typeof data === 'number'
      ? [
          { name: 'completed', value: data },
          { name: 'inCompleted', value: 100 - data },
        ]
      : data;

  return (
    <PieChart width={size} height={size}>
      <Pie
        data={newData}
        dataKey='value'
        innerRadius='85%'
        outerRadius='100%'
        startAngle={90}
        endAngle={-270}
        fill='#82ca9d'
        cornerRadius={5}
      >
        {_map(newData, (e, index) => {
          if (index === 1) {
            return (
              <Cell
                key={`cell-${index}`}
                fill='#F5F6FA'
                className='stroke-none'
              />
            );
          }
          return (
            <Cell
              key={`cell-${index}`}
              fill='var(--primary-button-background-color)'
              className='stroke-none'
            />
          );
        })}
        <Label
          value={`${newData?.[0]?.value}%` || '0%'}
          position='center'
          fill='var(--table-text-color)'
          fontSize={22}
          fontWeight={700}
        />
      </Pie>
    </PieChart>
  );
}
