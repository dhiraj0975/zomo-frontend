import React from 'react';
import _map from 'lodash/map';
import ToggleButton from '@mui/material/ToggleButton';
import ToggleButtonGroup from '@mui/material/ToggleButtonGroup';
import styled from '@emotion/styled';
import { useTranslation } from '@/contexts/LangContext';

const ToggleButtonWrapper = styled(ToggleButton)`
  &&.MuiToggleButton-root {
    border: 1px solid var(--primary-button-background-color);
    color: var(--placeholder-text-color);
    text-transform: capitalize;
    &:last-of-type {
      border-top-right-radius: 8px;
      border-bottom-right-radius: 8px;
    }
    &:first-of-type {
      border-top-left-radius: 8px;
      border-bottom-left-radius: 8px;
    }
  }
  &&.MuiToggleButton-root.Mui-selected {
    background-color: var(--primary-button-background-color);
    color: var(--primary-button-text-color);
    border: 1px solid var(--primary-button-background-color);
  }
`;

interface Option {
  value: number;
  label: string;
}

interface Props {
  value: number | null;
  onChange: (
    event: React.MouseEvent<HTMLElement> | any,
    newValue: number | null
  ) => void;
  options: Option[];
  width?: string;
  height?: any;
  mb?: string;
}

const StyledToggleButton: React.FC<Props> = ({
  value,
  onChange,
  options,
  width,
  height,
  mb,
  ...restProps
}) => {
  const { t } = useTranslation();
  const selectedValue = value ?? options[0]?.value;

  return (
    <ToggleButtonGroup
      value={selectedValue}
      exclusive
      onChange={onChange}
      aria-label='Platform'
      sx={{
        width: width || 'auto',
        height: height || 'auto',
        marginBottom: mb || '20px',
      }}
    >
      {_map(options, (option, index) => (
        <ToggleButtonWrapper key={index} value={option.value} {...restProps}>
          {t(option.label)}
        </ToggleButtonWrapper>
      ))}
    </ToggleButtonGroup>
  );
};

export default StyledToggleButton;
