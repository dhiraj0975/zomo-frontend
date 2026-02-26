import Chip from '@mui/material/Chip';
import styled from '@emotion/styled';
import { useTranslation } from '@/contexts/LangContext';
import Skeleton from '@mui/material/Skeleton';

const ChipWrapper: any = styled(Chip, {
  shouldForwardProp: (prop) =>
    ![
      'fontSize',
      'weight',
      'radius',
      'height',
      'minheight',
      'width',
      'pt',
      'pr',
      'pb',
      'pl',
      'mt',
      'mr',
      'mb',
      'ml',
      'backgroundColor',
      'marginLeft',
      'textWrap',
      'textalign',
      'lineheight',
      'disableRipple',
      'transform',
      'textColor',
      'whiteSpace',
      'minWidth',
      'maxWidth',
      'padding',
    ].includes(prop),
})`
  && {
    font-size: ${({ fontSize }: any) => fontSize || 12}px;
    font-weight: ${({ weight }: any) => weight || 400};
    line-height: ${({ lineheight }: any) => lineheight || 1};
    border-radius: ${({ radius }: any) => radius || 3}px;
    height: ${({ height }: any) => height || 'auto'};
    min-height: ${({ minheight }: any) => minheight || '24px'};
    width: ${({ width }: any) => width || 'auto'};
    min-width: ${({ minWidth }: any) => minWidth};
    white-space: ${({ whiteSpace }: any) => whiteSpace || 'normal'};
    padding-top: ${({ pt }: any) => pt || 0}px;
    padding-right: ${({ pr }: any) => pr || 0}px;
    padding-bottom: ${({ pb }: any) => pb || 0}px;
    padding-left: ${({ pl }: any) => pl || 0}px;
    margin-top: ${({ mt }: any) => mt || 0}px;
    margin-right: ${({ mr }: any) => mr || 0}px;
    margin-bottom: ${({ mb }: any) => mb || 0}px;
    margin-left: ${({ ml }: any) => ml || 0}px;
    max-width: ${({ maxWidth }: any) => maxWidth || 'auto'};
    text-transform: ${({ transform }: any) => transform || 'capitalize'};
    background: ${({ backgroundColor }: any) =>
      backgroundColor || 'var(--chip-back-color)'};
    color: ${({ textColor }: any) => textColor || 'var(--chip-text-color)'};
    border: ${({ border }: any) => border || ''};
  }

  .MuiChip-label {
    text-align: ${({ textalign }: any) => textalign || 'center'};
    text-wrap: ${({ textWrap }: any) => textWrap};
    text-overflow: unset;
    padding: ${({ padding }: any) => padding || '4px 8px'};
    overflow: unset;
  }

  &&.complete {
    background: ${({ backgroundColor }: any) => backgroundColor || '#C8E6C9'};
    color: ${({ textColor }: any) => textColor || '#007124'};
  }
  &&.completed {
    background: ${({ backgroundColor }: any) => backgroundColor || '#C8E6C9'};
    color: ${({ textColor }: any) => textColor || '#007124'};
  }
  &&.approved {
    background: ${({ backgroundColor }: any) => backgroundColor || '#C8E6C9'};
    color: ${({ textColor }: any) => textColor || '#007124'};
  }
  &&.auto-approved {
    background: ${({ backgroundColor }: any) => backgroundColor || '#C8E6C9'};
    color: ${({ textColor }: any) => textColor || '#007124'};
  }

  &&.not-approved {
    background: ${({ backgroundColor }: any) => backgroundColor || '#FFCDD2'};
    color: ${({ textColor }: any) => textColor || '#F44336'};
  }
  &&.incomplete {
    background: ${({ backgroundColor }: any) => backgroundColor || '#FFE0B2'};
    color: ${({ textColor }: any) => textColor || '#BF6300'};
  }
  &&.pending {
    background: ${({ backgroundColor }: any) => backgroundColor || '#FFE0B2'};
    color: ${({ textColor }: any) => textColor || '#FF9800'};
  }
  &&.under-review {
    background: ${({ backgroundColor }: any) => backgroundColor || '#FFE0B2'};
    color: ${({ textColor }: any) => textColor || '#FF9800'};
  }
  &&.pending-review {
    background: ${({ backgroundColor }: any) => backgroundColor || '#FFE0B2'};
    color: ${({ textColor }: any) => textColor || '#FF9800'};
  }

  &&.optional {
    background: ${({ backgroundColor }: any) => backgroundColor || '#EBEBEB'};
    color: ${({ textColor }: any) => textColor || '#757575'};
  }
  &&.elective {
    background: ${({ backgroundColor }: any) => backgroundColor || '#EBEBEB'};
    color: ${({ textColor }: any) => textColor || '#757575'};
  }
  &&.week-not-started {
    background: ${({ backgroundColor }: any) => backgroundColor || '#EBEBEB'};
    color: ${({ textColor }: any) => textColor || '#757575'};
  }
  &&.Flip-to-Learn-More {
    background: ${({ backgroundColor }: any) => backgroundColor || '#EBEBEB'};
    color: ${({ textColor }: any) => textColor || '#25282B'};
  }

  &&.required {
    background: ${({ backgroundColor }: any) => backgroundColor || '#FFF8DD'};
    color: ${({ textColor }: any) => textColor || '#F6C000'};
  }

  &&.challenge-has-ended {
    background: ${({ backgroundColor }: any) => backgroundColor || '#FFCDD2'};
    color: ${({ textColor }: any) => textColor || '#F44336'};
  }
  &&.declined {
    background: ${({ backgroundColor }: any) => backgroundColor || '#FFCDD2'};
    color: ${({ textColor }: any) => textColor || '#F44336'};
  }
`;

const ChipStyled = ({
  className,
  label,
  height,
  weight,
  marginLeft,
  disabled,
  backgroundColor,
  textColor,
  status,
  radius,
  width,
  minWidth,
  fontSize,
  minheight,
  textalign,
  lineheight,
  textWrap,
  transform,
  mt,
  mb,
  mr,
  ml,
  pt,
  pb,
  pr,
  pl,
  loading,
  border,
  maxWidth,
  whiteSpace,
  padding,
  ...rest
}: any) => {
  const { t } = useTranslation();
  const state = (label ? label?.toLowerCase() : '').replace(/\s+/g, '-');
  const state1 = (status ? status?.toLowerCase() : '').replace(/\s+/g, '-');
  return (
    <ChipWrapper
      className={`${className} ${state} ${state1}`}
      label={
        loading ? <Skeleton variant='text' width={50} height={20} /> : t(label)
      }
      width={width}
      height={height}
      weight={weight}
      fontSize={fontSize}
      marginLeft={marginLeft}
      mt={mt}
      mb={mb}
      textWrap={textWrap}
      textalign={textalign}
      lineheight={lineheight}
      minheight={minheight}
      status={status}
      transform={transform}
      ml={ml}
      mr={mr}
      pt={pt}
      pb={pb}
      pr={pr}
      pl={pl}
      disabled={disabled}
      backgroundColor={backgroundColor}
      textColor={textColor}
      maxWidth={maxWidth}
      radius={radius}
      border={border}
      disableRipple
      whiteSpace={whiteSpace}
      minWidth={minWidth}
      padding={padding}
      {...rest}
    />
  );
};

export default ChipStyled;
