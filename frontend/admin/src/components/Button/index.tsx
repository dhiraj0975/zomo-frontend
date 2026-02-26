// Libraries
import Button from '@mui/material/Button';
import styled from '@emotion/styled';
import CircularProgress from '@mui/material/CircularProgress';

// Utils
import { BUTTON_TYPE } from '@common/constants/defaults';

const ButtonWrapper: any = styled(Button, {
  shouldForwardProp: (prop) =>
    ![
      'fontSize',
      'textColor',
      'backgroundColor',
      'borderColor',
      'marginLeft',
      'marginTop',
      'marginBottom',
    ].includes(prop),
})`
  &&.MuiButtonBase-root {
    font-size: ${({ fontSize }: any) => fontSize || 15}px;
    font-weight: ${({ weight }: any) => weight || 500};
    border-radius: ${({ radius }: any) => radius || 6}px;
    height: ${({ height }: any) => height || 42}px;
    width: ${({ width }: any) => width || 100}px;
    min-width: ${({ width }: any) => width || 100}px;
    margin-left: ${({ marginLeft }: any) => marginLeft || 0}px;
    margin-top: ${({ marginTop }: any) => marginTop || 0}px;
    margin-bottom: ${({ marginBottom }: any) => marginBottom || 0}px;
    text-transform: capitalize;
    font-family: unset;
    box-shadow: none;
    white-space: nowrap;
    background: ${({ backgroundColor }: any) =>
      backgroundColor || 'var(--color-button-background-primary)'};
    color: ${({ textColor }: any) => textColor || 'var(--color-white)'};
    border: 1px solid
      ${({ borderColor }: any) =>
        borderColor || 'var(--color-button-background-primary)'};
  }

  &&.block-button {
    width: 100%;
  }
`;

const ButtonStyled = ({
  type,
  className,
  text,
  height,
  width,
  weight,
  onClick,
  disabled,
  backgroundColor,
  borderColor,
  textColor,
  radius,
  loading,
  skipLoadingCheck,
  startIcon,
  fontSize,
  marginTop,
  marginBottom,
  marginLeft,
  variant,
}: any) => {
  return (
    <ButtonWrapper
      type={
        !skipLoadingCheck && loading
          ? BUTTON_TYPE.BUTTON
          : type || BUTTON_TYPE.BUTTON
      }
      variant={variant}
      className={className}
      height={height}
      width={width}
      fontWeight={weight}
      onClick={(event: any) => (!loading && onClick ? onClick(event) : {})}
      fontSize={fontSize}
      marginTop={marginTop}
      marginBottom={marginBottom}
      marginLeft={marginLeft}
      disabled={disabled}
      backgroundColor={backgroundColor}
      borderColor={borderColor}
      textColor={textColor}
      radius={radius}
      startIcon={startIcon}
    >
      {loading ? <CircularProgress size={20} color='inherit' /> : text}
    </ButtonWrapper>
  );
};

export default ButtonStyled;
