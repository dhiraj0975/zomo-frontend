import { css, keyframes } from '@emotion/react';
import styled from '@emotion/styled';
import { MobileDatePicker } from '@mui/x-date-pickers';

export const placeholder = (size?: number, weight?: number) => css`
  &::placeholder {
    font-size: ${(size || 14) / 16}rem;
    font-weight: ${weight || 400};
    color: var(--input-border-color);
    opacity: 1;
  }
`;

export const Form: any = styled.form``;

export const Title: any = styled.h1`
  font-size: ${({ size }: any) => size || 20}px;
  font-weight: ${({ weight }: any) => weight || 600};
  color: ${({ color }: any) => color || 'var(--body-text-color)'};
  text-transform: capitalize;
  margin-top: ${({ mt }: any) => mt || 0}px;
  margin-bottom: ${({ mb }: any) => mb || 0}px;
`;

export const AddTitle: any = styled.h1`
  font-size: ${({ size }: any) => size || 22}px;
  font-weight: ${({ weight }: any) => weight || 600};
  color: ${({ color }: any) => color || 'var(--primary-button-text-color)'};
  text-transform: ${({ textTransform }: any) => textTransform || 'capitalize'};
  margin-top: ${({ mt }: any) => mt || 0}px;
  margin-bottom: ${({ mb }: any) => mb || 0}px;
`;

export const Typography: any = styled.p`
  padding: ${({ p }: any) => p || 0}px;
  font-weight: ${({ weight }: any) => weight || 500};
  color: ${({ color }: any) => color || 'var(--card-text-color)'} !important;
  text-align: ${({ position }: any) => position || 'left'};
  line-height: ${({ lineHeight }: any) =>
    lineHeight ? `${lineHeight}px` : 'normal'};
  width: ${({ width }: any) => (width ? width : 'auto')};
  margin-left: ${({ ml }: any) => ml || 0}px;
  margin-right: ${({ mr }: any) => mr || 0}px;
  word-break: ${({ breakWord }: any) => breakWord};
  margin-top: ${({ mt }: any) => mt || 0}px;
  margin-bottom: ${({ mb }: any) => mb || 0}px;
  padding-bottom: ${({ pb }: any) => pb || 0}px;
  opacity: ${({ opacity }: any) => opacity || 1};
  z-index: ${({ zIndex }: any) => zIndex};
  background-color: ${({ bg }: any) => bg};
  border-top: ${({ borderTop }: any) => borderTop};
  border-bottom: ${({ borderBottom }: any) => borderBottom};
  font-family: ${({ ff }: any) => ff};
  text-transform: ${({ textTransform }: any) => textTransform || 'none'};
  letter-spacing: ${({ letterSpacing }: any) => letterSpacing};
  overflow-wrap: ${({ overflowWrap }: any) => overflowWrap};
  ${({ nowrap }: any) =>
    nowrap
      ? `white-space: nowrap;
    overflow: hidden;
    text-overflow: ellipsis;`
      : ''};
  text-decoration: ${({ textDecoration }: any) => textDecoration || 'none'};
  white-space: ${({ whiteSpace }: any) => whiteSpace || 'unset'};

  &.link:hover {
    text-decoration: underline;
    color: var(--link-color) !important;
  }

  // xs
  @media (min-width: 320px) {
    font-size: ${({ xs, xlg, lg, md, sm, size }: any) =>
      xs || xlg || lg || md || sm || size || 14}px;
  }

  // sm
  @media (min-width: 640px) {
    font-size: ${({ sm, xlg, lg, md, size }: any) =>
      sm || xlg || lg || md || size || 14}px;
  }

  // md
  @media (min-width: 900px) {
    font-size: ${({ md, xlg, lg, size }: any) =>
      md || xlg || lg || size || 14}px;
  }

  // lg
  @media (min-width: 1200px) {
    font-size: ${({ lg, xlg, size }: any) => lg || xlg || size || 14}px;
  }

  // xlg
  @media (min-width: 1600px) {
    font-size: ${({ xlg, size }: any) => xlg || size || 14}px;
  }
`;

export const Span: any = styled.span`
  font-size: ${({ size }: any) => size || 14}px;
  font-weight: ${({ weight }: any) => weight || 500};
  color: ${({ color }: any) => color || 'inherit'};
  margin-left: ${({ ml }: any) => ml || 0}px;
  margin-right: ${({ mr }: any) => mr || 0}px;
  text-decoration: ${({ textDecoration }: any) => textDecoration || 'none'};

  // xs
  @media (min-width: 320px) {
    font-size: ${({ xs, xlg, lg, md, sm, size }: any) =>
      xs || xlg || lg || md || sm || size || 14}px;
  }

  // sm
  @media (min-width: 900px) {
    font-size: ${({ sm, xlg, lg, md, size }: any) =>
      sm || xlg || lg || md || size || 14}px;
  }

  // md
  @media (min-width: 1200px) {
    font-size: ${({ md, xlg, lg, size }: any) =>
      md || xlg || lg || size || 14}px;
  }

  // lg
  @media (min-width: 1400px) {
    font-size: ${({ lg, xlg, size }: any) => lg || xlg || size || 14}px;
  }

  // xlg
  @media (min-width: 1536px) {
    font-size: ${({ xlg, size }: any) => xlg || size || 14}px;
  }
`;

export const InputStyled = ({
  color,
  radius,
  error,
  borderColor,
  mb,
  lineHeight,
  backgroundColor,
  ltop,
  textColor,
  iconColor,
  padding,
  textAlignLast,
}: any) => css`
  &&.MuiFormControl-root {
    margin-bottom: ${mb || 0}px;
    width: 100%;

    label {
      top: ${ltop || '0px'};
    }

    .MuiInputBase-input.MuiOutlinedInput-input.Mui-disabled {
      -webkit-text-fill-color: ${textColor ||
      'var(--field-disabled-text-color)'};
    }

    .MuiInputBase-input {
      padding: ${padding || 0};
      color: ${color || 'var(--input-text-color)'} !important;
      ${placeholder()};
    }

    .MuiOutlinedInput-root,
    .MuiInputLabel-root,
    .MuiPickersInputBase-root {
      font-size: 0.875rem;
      font-weight: 400;
      line-height: ${lineHeight || '25px'} !important;
      color: var(--placeholder-text-color);
      text-align-last: ${textAlignLast};
    }

    .MuiInputBase-root.MuiOutlinedInput-root {
      background-color: ${backgroundColor
        ? backgroundColor
        : 'var(--input-background-color)'};
      color: ${error ? 'var(--error-text-color)' : 'var(--input-text-color)'};
      width: 100%;
      padding: 16px;
      font-family: unset;
      ${placeholder()};
    }

    .MuiInputLabel-shrink {
      top: 0 !important;
    }

    .MuiOutlinedInput-notchedOutline {
      border-color: ${error
        ? 'var(--error-text-color)'
        : borderColor || 'var(--input-border-color)'};
      border-radius: ${radius || 6}px;
    }

    .MuiInputLabel-root.Mui-focused {
      color: ${error
        ? 'var(--error-text-color) !important'
        : textColor || 'var(--primary-button-background-color) !important'};
    }

    .MuiInputBase-root.MuiOutlinedInput-root.Mui-focused
      .MuiOutlinedInput-notchedOutline {
      border-color: ${error
        ? 'var(--error-text-color)'
        : borderColor || 'var(--primary-button-background-color)'};
      border-width: 2px;
    }

    .MuiButtonBase-root.MuiIconButton-root {
      margin-right: -8px;
    }

    .MuiPickersOutlinedInput-root {
      background-color: ${backgroundColor
        ? backgroundColor
        : 'var(--input-background-color)'};
      color: ${error ? 'var(--error-text-color)' : 'var(--input-text-color)'};
      width: 100%;
      padding: 16px;
      font-family: unset;
      ${placeholder()};
    }

    .MuiPickersOutlinedInput-notchedOutline {
      border-color: ${error
        ? 'var(--error-text-color) !important'
        : borderColor || 'var(--input-border-color) !important'};
    }

    .MuiPickersOutlinedInput-root.Mui-focused:not(.Mui-error)
      .MuiPickersOutlinedInput-notchedOutline {
      border-color: ${error
        ? 'var(--error-text-color) !important'
        : borderColor || 'var(--primary-button-background-color) !important'};
    }

    svg {
      fill: ${iconColor || 'var(--primary-button-background-color)'};
    }
  }

  /* For WebKit-based browsers (Chrome, Safari) */
  input[type='number']::-webkit-inner-spin-button,
  input[type='number']::-webkit-outer-spin-button {
    -webkit-appearance: none;
    -moz-appearance: none;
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
  color,
  error,
  borderColor,
  backgroundColor,
  textColor,
  height,
  basePadding,
  iconColor,
  mt,
  mb,
  pt,
  ltop,
  disabled,
}: any) => css`
  margin-bottom: ${mb || 24}px;
  margin-top: ${mt || 0}px;
  width: 100%;

  &&.multiple-section {
    .MuiInputBase-root.MuiOutlinedInput-root {
      min-height: ${height}px;
      height: auto;
    }
  }

  .MuiInputBase-input.MuiOutlinedInput-input.Mui-disabled {
    -webkit-text-fill-color: ${textColor || 'var(--field-disabled-text-color)'};
  }

  .MuiOutlinedInput-root,
  .MuiInputLabel-root {
    font-size: 0.875rem;
    font-weight: 400;
    line-height: 25px;
    color: ${disabled
      ? 'var(--field-disabled-text-color)'
      : 'var(--placeholder-text-color)'} !important;
  }

  .MuiOutlinedInput-notchedOutline {
    border-color: ${error
      ? 'var(--error-text-color)'
      : borderColor || 'var(--input-border-color)'};
    border-radius: 6px;
  }

  .MuiInputBase-root.MuiOutlinedInput-root {
    background-color: ${backgroundColor
      ? backgroundColor
      : 'var(--input-background-color)'};
    color: ${error
      ? 'var(--error-text-color)'
      : textColor || 'var(--input-text-color)'};
    height: ${height}px;
    padding: ${basePadding || '12px 15px'};
    padding-right: 39px;
    padding-top: ${pt};
    ${placeholder()};
  }

  .MuiInputLabel-root {
    top: ${ltop || 0}px;
  }
  .MuiInputLabel-shrink {
    top: 0 !important;
  }

  .MuiAutocomplete-input {
    padding: 0 !important;
    ${placeholder()};

    &::placeholder {
      color: ${textColor || 'var(--placeholder-text-color)'};
    }
  }

  .MuiSvgIcon-root {
    fill: ${disabled
      ? 'var(--field-disabled-text-color) !important'
      : iconColor || 'var(--input-border-color)'};
  }

  .MuiBox-root {
    height: 20px;
  }

  .MuiInputBase-root.MuiOutlinedInput-root.Mui-disabled
    .MuiOutlinedInput-notchedOutline,
  .MuiInputBase-root.MuiOutlinedInput-root:hover
    .MuiOutlinedInput-notchedOutline {
    border-color: ${error
      ? 'var(--error-text-color)'
      : borderColor || 'var(--input-border-color)'};
  }

  .MuiInputLabel-root.Mui-focused {
    color: ${error
      ? 'var(--error-text-color) !important'
      : color || 'var(--primary-button-background-color) !important'};
  }

  .MuiInputBase-root.MuiOutlinedInput-root.Mui-focused
    .MuiOutlinedInput-notchedOutline {
    border-color: ${error
      ? 'var(--error-text-color)'
      : borderColor || 'var(--primary-button-background-color)'};
    border-width: 2px;
  }

  .MuiInputBase-root.MuiOutlinedInput-root {
    grid-gap: 10px;
  }

  .MuiButtonBase-root.MuiChip-root.Mui-disabled {
    opacity: 1;
  }

  .MuiButtonBase-root.MuiChip-root {
    border-radius: 6px;
    color: var(--primary-second-button-background-color);
    padding: 11px 15px;
    font-size: 0.875rem;
    font-weight: 400;
    font-family: unset;
    height: 36px;
    margin: 0;

    .MuiChip-label {
      padding: 0;
      padding-right: 15px;
    }

    .MuiChip-deleteIcon {
      margin: 0;
    }
    .MuiFormLabel-root {
      font-weight: 400;
      font-size: 0.875rem;
      color: var(--placeholder-text-color);
      line-height: 1.8375em !important;
    }
  }
`;

export const TableContainerStyled = ({
  minHeight,
  maxHeight,
  height,
  padding,
  fontSize,
  borderRadius,
  marginTop,
  marginBottom,
  headerBackgroundColor,
  bodybackColor,
  columnBackgroundColor,
  border,
}: any) => css`
  margin-top: ${marginTop || 0}px;
  margin-bottom: ${marginBottom || 0}px;
  max-height: ${maxHeight ? `${maxHeight}px` : 'none'};

  &&.MuiTableContainer-root {
    border: ${border
      ? `${border}`
      : `1px solid
      ${columnBackgroundColor || 'var(--table-background-color)'}`};
    background-color: ${columnBackgroundColor};
    width: 100% !important;
    min-height: ${minHeight || 'auto'};
    max-height: ${maxHeight || 'auto'};
    height: ${height || 'auto'};
    border-radius: ${borderRadius ? borderRadius : '0'};

    .MuiTable-root {
      border-collapse: collapse;
    }

    .MuiTableHead-root {
      .MuiTableCell-root {
        border-bottom: 0;
        background-color: ${headerBackgroundColor || 'transparent'};
        font-weight: 500;
        font-size: 1rem;
        margin-right: 1rem;
        white-space: nowrap;
        font-family: unset;
      }
    }
    .MuiTable-stickyHeader .MuiTableHead-root .MuiTableCell-root {
      background-color: ${headerBackgroundColor ||
      'var(--card-background-color)'};
    }
    .MuiTableBody-root {
      .MuiTableRow-root:nth-of-type(odd) {
        background-color: ${columnBackgroundColor ||
        'var(--table-background-color)'};
      }

      .MuiTableCell-root {
        padding: ${padding || '16px 24px'};
        font-size: ${fontSize || '0.875rem'};
        font-weight: 400;
        color: var(--body-text-color);
        font-family: unset;
        margin-right: 1rem;
        background-color: ${bodybackColor};
        border-bottom: none;
        word-break: break-word;
      }
    }

    .MuiButtonBase-root.MuiTableSortLabel-root.Mui-active {
      color: var(--primary-button-background-color);

      &:hover {
        opacity: 1;
      }
    }

    .MuiButtonBase-root.MuiTableSortLabel-root {
      color: var(--primary-button-background-color);

      &:hover {
        opacity: 0.5;
      }

      svg {
        fill: var(--primary-button-background-color);
      }
    }
  }
`;

export const DateTimePicker = ({ mb, fillColor }: any) => css`
  margin-bottom: ${mb || 0}px !important;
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
      fill: ${fillColor || 'var(--placeholder-text-color)'};
    }
  }

  .calendar-icon {
    position: absolute;
    top: 50%;
    right: 14px;
    transform: translate(0%, -50%);
    padding: 0;
    pointer-events: none;

    svg {
      width: 1em;
      height: 1em;
      fill: ${fillColor || 'var(--placeholder-text-color)'};
    }
  }
`;

export const DateRangePicker = styled(MobileDatePicker)`
  .MuiInputBase-root.MuiOutlinedInput-root {
    height: ${({ height }: any) => height || 20}px;
    width: ${({ width }: any) => width || 100}px;
  }
  cursor: pointer !important;
  .MuiOutlinedInput-notchedOutline {
    border: none;
    font-size: 12px;
  }
  .MuiInputBase-input,
  .MuiOutlinedInput-input {
    color: var(--theme-color) !important;
    padding: 0px !important;
  }
  .MuiFormControl-root-MuiTextField-root,
  .MuiFormControl-root .MuiInputBase-input {
    color: var(--theme-color) !important;
    padding: 0px !important;
  }
  .MuiInputBase-root.MuiOutlinedInput-root {
    font-size: 0.875rem !important;
    font-weight: 500 !important;
    color: var(--theme-color) !important;
    padding: 11px 0px !important;
  }

  .MuiInputBase-root {
    pointer-events: none;
  }

  .MuiButtonBase-root {
    pointer-events: auto;
    padding: 0;
    padding-left: 5px;
    display: none;
  }
  .MuiPickersSectionList-root {
    padding: 0px !important;
    width: auto;
  }
  .MuiInputAdornment-root {
    /* display: none !important; */
    margin: 0px !important;
  }
  .MuiPickersInputBase-root {
    padding: 0px !important;
    border: none !important;
    cursor: pointer !important;
    color: var(--theme-color) !important;
  }
  .MuiPickersOutlinedInput-notchedOutline {
    border: none !important;
  }
  svg {
    fill: var(--icon-color) !important;
  }
`;

export const slideInFromLeft = keyframes`
  0% {
    transform: translateX(-100%);
    opacity: 0;
  }
  100% {
    transform: translateX(0);
    opacity: 1;
  }
`;

export const slideInFromRight = keyframes`
  0% {
    transform: translateX(100%);
    opacity: 0;
  }
  100% {
    transform: translateX(0);
    opacity: 1;
  }
`;
