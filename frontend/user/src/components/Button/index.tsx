import React, { Fragment, useEffect, useRef, useState } from 'react';
import Button from '@mui/material/Button';
import Box from '@mui/material/Box';
import styled from '@emotion/styled';
import CircularProgress from '@mui/material/CircularProgress';
import { css } from '@emotion/react';
import clsx from 'clsx';

// components
import { useTranslation } from '@/contexts/LangContext';
import { darkenHexColor, lightenHexColor } from '@common/helpers/colors';
import { BUTTON_TYPE } from '@common/constants/defaults';

interface ButtonProps {
  HoverbgColor?: string;
  HoverColor?: string;
  HoverBorder?: string;
  type?: any;
  className?: string;
  text?: any;
  height?: number | string;
  width?: number | string;
  weight?: number;
  onClick?: any;
  position?: string;
  left?: number | string;
  marginLeft?: number | string;
  disabled?: boolean | any;
  backgroundColor?: string;
  minwidth?: number | string;
  borderColor?: string;
  textColor?: string;
  radius?: number | string;
  loading?: boolean | any;
  minheight?: number | string;
  startIcon?: any;
  endIcon?: any;
  fontSize?: number | string;
  mt?: any;
  mb?: any;
  mr?: any;
  ml?: any;
  padding?: number | string;
  id?: string;
  textTransform?: string;
  href?: string;
  target?: string;
  formik?: any;
  effect?: 'progress' | '';
  variant?: any;
  whiteSpace?: string;
}

const buttonError = css`
  &&.btn-error {
    -webkit-animation: shake 0.5s;
    -moz-animation: shake 0.5s;
    animation: shake 0.5s;
    color: transparent !important;
  }

  @-webkit-keyframes shake {
    0%,
    100% {
      -webkit-transform: translateX(0);
    }
    10%,
    30%,
    50%,
    70%,
    90% {
      -webkit-transform: translateX(-10px);
    }
    20%,
    40%,
    60%,
    80% {
      -webkit-transform: translateX(10px);
    }
  }

  @-moz-keyframes shake {
    0%,
    100% {
      -moz-transform: translateX(0);
    }
    10%,
    30%,
    50%,
    70%,
    90% {
      -moz-transform: translateX(-10px);
    }
    20%,
    40%,
    60%,
    80% {
      -moz-transform: translateX(10px);
    }
  }

  @keyframes shake {
    0%,
    100% {
      transform: translateX(0);
    }
    10%,
    30%,
    50%,
    70%,
    90% {
      transform: translateX(-10px);
    }
    20%,
    40%,
    60%,
    80% {
      transform: translateX(10px);
    }
  }

  &&.btn-error:after {
    z-index: 1;
    color: #fff;
    content: attr(data-error-text);
    position: absolute;
    display: flex;
    align-items: center;
    justify-content: center;
    transition: all 0.3s;
    -webkit-animation: scaleFromUp 0.5s;
    -moz-animation: scaleFromUp 0.5s;
    animation: scaleFromUp 0.5s;
  }

  @-webkit-keyframes scaleFromUp {
    0% {
      -webkit-transform: scale(0);
      opacity: 0;
    }
    100% {
      opacity: 1;
      -webkit-transform: scale(1);
    }
  }

  @-moz-keyframes scaleFromUp {
    0% {
      -moz-transform: scale(0);
      opacity: 0;
    }
    100% {
      opacity: 1;
      -moz-transform: scale(1);
    }
  }

  @keyframes scaleFromUp {
    0% {
      transform: scale(0);
      opacity: 0;
    }
    100% {
      opacity: 1;
      transform: scale(1);
    }
  }
`;

const ButtonWrapper: any = styled(Button, {
  shouldForwardProp: (prop) =>
    ![
      'fontSize',
      'textColor',
      'backgroundColor',
      'borderColor',
      'marginLeft',
      'marginTop',
      'ml',
      'mt',
      'mb',
      'mr',
      'HoverbgColor',
      'HoverColor',
      'HoverBorder',
      'textTransform',
      'marginBottom',
      'minheight',
      'minwidth',
      'height',
      'weight',
      'radius',
      'position',
      'left',
      'padding',
      'whiteSpace',
    ].includes(prop),
})`
  ${buttonError}
  &&.MuiButtonBase-root {
    font-size: ${({ fontSize }: any) => `${(fontSize || 14) / 16}rem`};
    font-weight: ${({ weight }: any) => weight || 400};
    border-radius: ${({ radius }: any) => radius || 4}px;
    height: ${({ height }: any) =>
      typeof height === 'string' ? height : `${height || 42}px`};
    width: ${({ width }: any) => width || '100px'};
    box-shadow: none;
    white-space: ${({ whiteSpace }: any) => whiteSpace || 'nowrap'};

    min-height: ${({ minheight }: any) =>
      typeof minheight === 'string' ? minheight : `${minheight || 42}px`};
    min-width: ${({ width, minwidth }: any) =>
      minwidth ? minwidth : `${width}px` || '100px'};
    margin-top: ${({ mt }: any) => mt || 0}px;
    margin-right: ${({ mr }: any) => mr || 0}px;
    margin-bottom: ${({ mb }: any) => mb || 0}px;
    margin-left: ${({ ml }: any) => ml || 0}px;
    position: ${({ position }: any) => position};
    left: ${({ left }: any) => left};
    line-height: 1.4;
    text-transform: ${({ textTransform }: any) => textTransform || 'inherit'};
    padding: ${({ padding }: any) => padding || '6px 15px'};
    background: ${({ backgroundColor }: any) =>
      backgroundColor || 'var(--primary-button-background-color)'};
    color: ${({ textColor }: any) =>
      textColor || 'var(--primary-button-text-color)'};
    border: 1px solid
      ${({ borderColor }: any) =>
        borderColor || 'var(--primary-button-background-color)'};

    &:hover {
      background: ${({ HoverbgColor, backgroundColor }: any) =>
        HoverbgColor ||
        backgroundColor ||
        darkenHexColor('--primary-button-background-color', 20)};
      color: ${({ HoverColor, textColor }: any) =>
        HoverColor || textColor || 'var(--primary-button-text-color)'};
      border: 1px solid
        ${({ HoverBorder, borderColor }: any) =>
          HoverBorder ||
          borderColor ||
          'var(--primary-button-background-color)'};
    }

    .MuiButton-startIcon {
      margin-left: 0px;
    }
  }
  &&.Mui-disabled {
    background: var(--field-disabled-text-color) !important;
    -webkit-text-fill-color: var(--primary-button-text-color) !important;
    color: var(--primary-button-text-color) !important;
    border: 1px solid var(--field-disabled-text-color) !important;
    cursor: not-allowed;

    .MuiButton-icon {
      color: var(--primary-button-text-color) !important;
    }
  }

  &&.secondary.MuiButtonBase-root {
    background: ${({ backgroundColor }: any) =>
      backgroundColor || 'var(--secondary-button-background-color)'};
    color: ${({ textColor }: any) =>
      textColor || 'var(--secondary-button-text-color)'};
    border: 1px solid
      ${({ borderColor }: any) =>
        borderColor || 'var(--secondary-button-background-color)'};

    &:hover {
      background: ${({ HoverbgColor, backgroundColor }: any) =>
        HoverbgColor ||
        backgroundColor ||
        'var(--secondary-button-background-color)'};
      color: ${({ HoverColor, textColor }: any) =>
        HoverColor || textColor || 'var(--secondary-button-text-color)'};
      border: 1px solid
        ${({ HoverBorder, borderColor }: any) =>
          HoverBorder ||
          borderColor ||
          'var(--primary-button-background-color)'};
    }
  }

  &&.outline-primary.MuiButtonBase-root {
    background: ${({ backgroundColor }: any) =>
      backgroundColor || 'var(--transparent)'};
    color: ${({ textColor }: any) =>
      textColor || 'var(--primary-button-background-color)'};
    border: 1px solid
      ${({ borderColor }: any) =>
        borderColor || 'var(--primary-button-background-color)'};

    &:hover {
      background: ${({ HoverbgColor, backgroundColor }: any) =>
        HoverbgColor ||
        backgroundColor ||
        `${lightenHexColor('--primary-button-background-color', 90)}`};

      color: ${({ HoverColor, textColor }: any) =>
        HoverColor || textColor || 'var(--primary-button-background-color)'};
      border: 1px solid
        ${({ HoverBorder, borderColor }: any) =>
          HoverBorder ||
          borderColor ||
          'var(--primary-button-background-color)'};
    }
  }

  &&.block-button {
    width: 100%;
  }

  &&.animate {
    position: relative;
    /* Ensure ::after is positioned relative to the button */
    overflow: hidden;
    /* Clip ::after to the button's bounds */
    display: inline-flex;
    align-items: center;
    justify-content: center;
  }

  &&.animate::after {
    content: '';
    position: absolute;
    width: 100px;
    border-radius: 5%;
    top: 0;
    left: 0;
    right: 0;
    bottom: 0;
    background: var(--primary-button-back-opacity);
    z-index: 1;
    animation: background-wave 1500ms ease-in-out infinite;
    -webkit-filter: blur(5px);
    -moz-filter: blur(5px);
    -o-filter: blur(5px);
    -ms-filter: blur(5px);
    filter: blur(5px);
  }

  @keyframes background-wave {
    0% {
      transform: translateX(-70vh);
    }

    100% {
      transform: translateX(70vh);
    }
  }
  .text {
    z-index: 1;
  }
  .progress-inner {
    position: absolute;
    left: 0;
    top: 0;
    width: 0;
    height: 100%;
    transition: width 0.3s, opacity 0.3s;
    animation: progress-wave 1000ms ease-in-out infinite;
  }

  @keyframes progress-wave {
    0% {
      width: 0;
    }
    100% {
      width: 100%;
    }
  }
`;

const ButtonStyled = ({
  HoverbgColor,
  HoverColor,
  HoverBorder,
  type,
  className,
  text,
  height,
  width,
  weight,
  onClick,
  position,
  left,
  marginLeft,
  disabled,
  backgroundColor,
  minwidth,
  borderColor,
  textColor,
  radius,
  loading,
  startIcon,
  endIcon,
  fontSize,
  mt,
  mb,
  mr,
  ml,
  padding,
  id,
  minheight,
  textTransform,
  href,
  target,
  effect,
  formik,
  variant,
  whiteSpace = 'nowrap',
}: ButtonProps) => {
  const { t } = useTranslation();
  const buttonRef = useRef<any>(null);
  const [error, setError] = useState(false);

  useEffect(() => {
    if (formik && formik?.isSubmitting === false) {
      setError(formik.submitCount > 0 && !formik.isValid);
    }
  }, [formik]);

  useEffect(() => {
    if (error) {
      if (buttonRef?.current) {
        if (buttonRef?.current?.classList?.contains('btn-error')) {
          const timeout = setTimeout(() => {
            buttonRef?.current?.classList?.remove('btn-error');
          }, 2000);

          return () => clearTimeout(timeout); // Cleanup on component unmount or error change
        }
      }
    }
  }, [error]); // Only depend on `error` since buttonRef.current is not a stable dependency

  return (
    <ButtonWrapper
      ref={buttonRef}
      HoverbgColor={HoverbgColor}
      HoverColor={HoverColor}
      HoverBorder={HoverBorder}
      type={loading ? BUTTON_TYPE.BUTTON : type}
      className={clsx(className, error ? 'btn-error' : '')}
      variant={variant}
      height={height}
      minheight={minheight}
      width={width}
      minwidth={minwidth}
      id={id}
      weight={weight}
      left={left}
      position={position}
      onClick={(event: any) => (!loading && onClick ? onClick(event) : {})}
      fontSize={fontSize}
      marginLeft={marginLeft}
      mt={mt}
      mb={mb}
      ml={ml}
      mr={mr}
      whiteSpace={whiteSpace}
      disabled={disabled}
      backgroundColor={backgroundColor}
      borderColor={borderColor}
      textColor={textColor}
      radius={radius}
      startIcon={startIcon}
      endIcon={endIcon}
      padding={padding}
      textTransform={textTransform}
      href={href}
      target={target}
      data-error-text={t('Error!')}
    >
      {effect !== 'progress' &&
        (loading ? (
          <CircularProgress size={20} color='inherit' />
        ) : (
          t(text || '')
        ))}
      {effect === 'progress' && (
        <Fragment>
          {loading && (
            <Box
              component={'span'}
              sx={{
                background: darkenHexColor(
                  '--primary-button-background-color',
                  40
                ),
              }}
              className='progress-inner'
            ></Box>
          )}
          <span className='text'>{t(text || '')}</span>
        </Fragment>
      )}
    </ButtonWrapper>
  );
};

export default ButtonStyled;
