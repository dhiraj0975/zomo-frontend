// Libraries
import { css } from '@emotion/react';
import styled from '@emotion/styled';
import Box from '@mui/material/Box';
import TableCell from '@mui/material/TableCell';

// Utils
import { INPUT_SIZE } from '@common/constants/defaults';

const miniScrollSize = 3;
const miniScrollPadding = 5;

const scrollSize = 8;

export const scrollbars = css`
  &::-webkit-scrollbar {
    width: ${scrollSize}px;
    height: ${scrollSize}px;

    @media (min-width: 320px) and (max-width: 767px) {
      width: ${miniScrollSize}px;
      height: ${miniScrollPadding}px;
    }
  }

  &::-webkit-scrollbar-track {
    border-radius: 10px;
  }

  &::-webkit-scrollbar-thumb {
    background: #c5c5c5;
    border-radius: 10px;
  }

  &::-webkit-scrollbar-thumb:hover {
    background: #6d6b6b;
  }
`;

export const Placeholder = (
  color?: string,
  size?: number,
  weight?: number
) => css`
  &::placeholder {
    font-size: ${size || 14}px;
    font-weight: ${weight || 500};
    color: ${color || 'var(--color-input-text-placeholder)'};
    opacity: 1;
  }
`;

export const Form: any = styled.form``;

export const InputStyled = ({
  error,
  borderColor,
  textColor,
  iconColor,
  radius,
  padding,
  marginBottom,
}: any) => css`
  &&.MuiFormControl-root {
    margin-bottom: ${marginBottom || 0}px;
    width: 100%;

    input {
      padding: 0;
      ${Placeholder(error ? 'var(--color-text-error)' : textColor)}
    }

    textarea {
      height: 100% !important;
      overflow: auto !important;
    }

    .MuiInputBase-input.MuiOutlinedInput-input.Mui-disabled {
      -webkit-text-fill-color: ${textColor || 'var(--color-input-text-border)'};
    }

    .MuiInputBase-root.MuiOutlinedInput-root {
      font-size: 14px;
      font-weight: 500;
      color: ${error
        ? 'var(--color-text-error)'
        : textColor || 'var(--color-input-text-border)'};
      width: 100%;
      padding: ${padding || '16px'};
      font-family: unset;
    }

    .MuiOutlinedInput-notchedOutline {
      border-color: ${error
        ? 'var(--color-text-error)'
        : borderColor || 'var(--color-input-text-border)'};
      border-radius: ${radius || 6}px;
    }

    .MuiInputBase-root.MuiOutlinedInput-root.Mui-focused
      .MuiOutlinedInput-notchedOutline {
      border-color: ${error
        ? 'var(--color-text-error)'
        : borderColor || 'var(--color-common-border-focused)'};
      border-width: 1px;
    }

    .MuiButtonBase-root.MuiIconButton-root {
      margin-right: -8px;
    }

    svg {
      fill: ${iconColor || 'var(--color-icon-button-svg)'};
    }
  }

  /* For WebKit-based browsers (Chrome, Safari) */
  input[type='number']::-webkit-inner-spin-button,
  input[type='number']::-webkit-outer-spin-button {
    -webkit-appearance: none;
    appearance: none;
    margin: 0;
  }

  /* For Firefox */
  input[type='number'] {
    -moz-appearance: textfield;
    appearance: textfield; /* Ensure compatibility with other browsers as well */
  }
`;

export const SelectBoxStyled = ({
  height,
  error,
  borderColor,
  backgroundColor,
  textColor,
  disabled,
  iconColor,
  marginBottom,
}: any) => css`
  margin-bottom: ${marginBottom || 0}px;
  width: 100%;

  &&.multiple-section {
    .MuiInputBase-root.MuiOutlinedInput-root {
      min-height: ${height || INPUT_SIZE}px;
      height: auto;

      input {
        padding: 0 5px;
      }
    }
  }

  .MuiInputBase-input.MuiOutlinedInput-input.Mui-disabled {
    -webkit-text-fill-color: ${textColor || 'var(--color-input-text-border)'};
  }

  .MuiOutlinedInput-notchedOutline {
    border-color: ${error
      ? 'var(--color-text-error)'
      : borderColor || 'var(--color-input-text-border)'};
    border-radius: 6px;
  }

  .MuiInputBase-root.MuiOutlinedInput-root {
    font-size: 14px;
    font-weight: 500;
    background-color: ${backgroundColor || disabled
      ? backgroundColor || 'var(--color-button-background-secondary)'
      : 'var(--color-input-background)'};
    color: ${error
      ? 'var(--color-text-error)'
      : textColor || 'var(--color-input-text-border)'};
    font-family: unset;
    height: ${height || INPUT_SIZE}px;
  }

  .MuiAutocomplete-input {
    ${Placeholder(error ? 'var(--color-text-error)' : '')};
  }

  .MuiAutocomplete-endAdornment {
    top: ${(height || INPUT_SIZE) / 2}px;
  }

  .MuiSvgIcon-root {
    fill: ${iconColor || 'var(--color-icon-button-svg)'};
  }

  .MuiInputBase-root.MuiOutlinedInput-root.Mui-disabled
    .MuiOutlinedInput-notchedOutline,
  .MuiInputBase-root.MuiOutlinedInput-root:hover
    .MuiOutlinedInput-notchedOutline {
    border-color: ${error
      ? 'var(--color-text-error)'
      : borderColor || 'var(--color-input-text-border)'};
  }

  .MuiInputBase-root.MuiOutlinedInput-root.Mui-focused
    .MuiOutlinedInput-notchedOutline {
    border-color: ${error
      ? 'var(--color-text-error)'
      : borderColor || 'var(--color-common-border-focused)'};
    border-width: 1px;
  }

  .MuiInputBase-root.MuiOutlinedInput-root {
    grid-gap: 10px;
  }

  .MuiButtonBase-root.MuiChip-root.Mui-disabled {
    opacity: 1;
  }

  .MuiButtonBase-root.MuiChip-root {
    border-radius: 6px;
    background: var(--color-select-box-chip-background);
    color: var(--color-select-box-chip-text);
    padding: 10px;
    font-size: 14px;
    font-weight: 500;
    font-family: unset;
    height: 28px;
    margin: 0;

    .MuiChip-label {
      padding: 0;
      padding-right: 15px;
    }

    .MuiChip-deleteIcon {
      margin: 0;
    }
  }
`;

export const TableContainerStyled = ({
  maxHeight,
  fontSize,
  marginTop,
  marginBottom,
}: any) => css`
  margin-top: ${marginTop || 0}px;
  margin-bottom: ${marginBottom || 0}px;
  max-height: ${maxHeight ? `${maxHeight}px` : 'none'};

  &&.MuiTableContainer-root {
    box-shadow: none;
    border: 1px solid var(--color-table-border);

    .MuiTableHead-root {
      border-bottom: 1px solid var(--color-table-border);

      .MuiTableCell-root {
        background-color: var(--color-body-background);
      }

      .MuiTableCell-root {
        padding: 8px 16px;
        font-size: ${fontSize}px;
        border-bottom: 0;
        font-weight: 500;
        color: var(--color-table-head-text);
        font-family: unset;
        white-space: nowrap;
      }
    }

    .MuiTableBody-root {
      .MuiTableRow-root:nth-of-type(odd) {
        background-color: var(--color-table-odd-col);
      }

      .MuiTableRow-root:nth-of-type(even) {
        background-color: var(--color-body-background);
      }

      .MuiTableCell-root.not-exit {
        color: var(--color-text-error);
      }

      .MuiTableCell-root {
        padding: 8px 16px;
        font-size: ${fontSize}px;
        border-bottom: 0;
        font-weight: 500;
        color: var(--color-table-body-text);
        font-family: unset;
      }
    }

    .MuiButtonBase-root.MuiTableSortLabel-root.Mui-active {
      color: var(--color-button-background-alt);

      &:hover {
        opacity: 1;
      }
    }

    .MuiButtonBase-root.MuiTableSortLabel-root {
      color: var(--color-button-background-alt);

      &:hover {
        opacity: 0.5;
      }

      svg {
        fill: var(--color-button-background-alt);
      }
    }
  }
`;

export const DateTimePicker = ({ marginBottom }: any) => css`
  margin-bottom: ${marginBottom || 0}px !important;
  position: relative;
  width: 100%;

  .clear-icon {
    position: absolute;
    top: 50%;
    right: 42px;
    padding: 4px;
    transform: translate(0%, -50%);

    svg {
      width: 0.8em;
      height: 0.8em;
      fill: var(--color-icon-button-svg);
    }
  }
`;

export const StatusSectionStyled = {
  display: 'flex',
  justifyContent: 'flex-end',
  alignItems: 'center',
  flexWrap: 'wrap',
  '@media (max-width: 900px)': {
    justifyContent: 'flex-start',
  },
};

export const TableFilterStyled = {
  display: 'flex',
  justifyContent: 'flex-end',
  '@media (max-width: 900px)': {
    justifyContent: 'flex-start',
  },
};

export const FilterSectionStyled = {
  display: 'flex',
  justifyContent: 'flex-end',
  alignItems: 'center',
  '@media (max-width: 1024px)': {
    justifyContent: 'flex-start',
  },
};

export const TableTabStyled = styled(Box)`
  border: 1px solid var(--color-button-background-alt);
  border-radius: 6px;
  padding: 10px 15px;
  display: flex;
  align-items: center;
  width: fit-content;
  white-space: nowrap;
  user-select: none;
  cursor: pointer;

  &:hover {
    background-color: var(--color-button-background-alt);

    .tab-name {
      color: var(--color-white);
    }

    svg {
      fill: var(--color-white);
    }
  }
`;

export const CustomTableCell: any = styled(TableCell, {
  shouldForwardProp: (prop) => !['columnMinWidth'].includes(prop),
})`
  min-width: ${({ columnMinWidth }: any) => `${columnMinWidth}px` || 'auto'};
`;
