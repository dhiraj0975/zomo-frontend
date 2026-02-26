'use client';

import Box from '@mui/material/Box';
import Slider from '@mui/material/Slider';
import React from 'react';
import styled from '@emotion/styled';

function valuetext(value: number) {
  return `${value}`;
}

const StyledSlider = styled(Slider)`
  color: var(--primary-button-background-color) !important;
  margin-top: 10px;
  height: 8px !important;
  .MuiSlider-thumb {
    color: #fff;
  }
  .MuiSlider-track {
    color: var(--primary-button-background-color);
  }
  .MuiSlider-rail {
    color: var(--primary-button-background-color);
  }
  &.MuiSlider-root {
    padding: 0;
    margin-top: 25px;
  }
`;

interface SliderComponentProps {
  min?: number;
  max?: number;
  name: string;
  value: any[];
  onChange: (event: Event, newValue: number | number[]) => void;
}

const SliderComponent: React.FC<SliderComponentProps> = ({
  min = 0,
  max = 100,
  value,
  onChange,
}) => {
  return (
    <Box>
      <StyledSlider
        getAriaLabel={() => 'range'}
        value={value}
        onChange={onChange}
        valueLabelDisplay='auto'
        getAriaValueText={valuetext}
        min={min}
        max={max}
      />
    </Box>
  );
};

export default SliderComponent;
