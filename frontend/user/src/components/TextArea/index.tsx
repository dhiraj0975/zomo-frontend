// Libraries
import { Fragment, useMemo } from 'react';
import { styled } from '@mui/material/styles';
import TextareaAutosize from '@mui/material/TextareaAutosize';
import Typography from '@mui/material/Typography';
import { useTranslation } from '@/contexts/LangContext';
import { InputStyled } from '@/styles/common';

const TextFieldWrapper = styled(TextareaAutosize, {
  shouldForwardProp: (prop: string) =>
    ![
      'maxWidth',
      'borderColor',
      'backgroundColor',
      'color',
      'textAlignLast',
      'padding',
      'marginBottom',
      'borderRadius',
      'fullWidth',
      'height',
      'width',
    ].includes(prop),
})`
  ${(props: any) => InputStyled(props)};
  border-radius: ${(props: any) => props.borderRadius || 8}px;
  max-width: ${(props: any) => props.maxWidth || '100%'};
  overflow: auto !important;
  &:focus {
    outline: 0;
    border-color: var(--primary-button-background-color);
  }
  &:focus-visible {
    outline: 0;
  }
  &::placeholder {
    color: var(--placeholder-text-color);
  }
`;

const TextAreaField = ({
  formik,
  name,
  placeHolder,
  backgroundColor,
  minRows = 3,
  maxRows = 10,
  borderRadius,
  disabled = false,
  padding,
  fontSize,
  color,
  mb,
  height,
  width,
  label,
  className,
  onMouseDown,
}: any) => {
  const { t } = useTranslation();
  const showError = formik?.touched[name] && formik?.errors[name];

  const textFieldStyle = useMemo(
    () => ({
      borderRadius: borderRadius || 8,
      backgroundColor: 'transparent',
      height: height || 'auto',
      width: width || '100%',
      maxWidth: '100%',
      padding: padding || 14,
      fontSize: fontSize || '0.875rem',
      color: color || 'var(--input-text-color)',
      alignItems: 'flex-start',
      fontFamily: 'inherit',
      letterSpacing: 'inherit',
      lineHeight: 'inherit',
    }),
    [borderRadius, backgroundColor, height, width, padding, fontSize, color]
  );

  return (
    <Fragment>
      <TextFieldWrapper
        {...formik.getFieldProps(name)}
        name={name}
        placeholder={t(placeHolder)}
        minRows={minRows}
        maxRows={maxRows}
        disabled={disabled}
        className={className}
        style={textFieldStyle}
        onMouseDown={onMouseDown}
      />
      {showError && (
        <Typography variant='caption' mb={2} color='var(--error-text-color)'>
          {t(formik.errors[name])}
        </Typography>
      )}
    </Fragment>
  );
};

export default TextAreaField;
