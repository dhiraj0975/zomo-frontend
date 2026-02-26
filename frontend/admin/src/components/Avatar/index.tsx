// Libraries
import styled from '@emotion/styled';
import Avatar from '@mui/material/Avatar';

// Utils
import { getFirstCharacterOfString } from '@common/helpers/defaults';

const AvatarStyling: any = styled(Avatar, {
  shouldForwardProp: (prop) =>
    !['fontSize', 'backgroundColor', 'marginRight'].includes(prop),
})`
  &&.MuiAvatar-root {
    width: ${({ width }: any) => width || 50}px;
    height: ${({ height }: any) => height || 50}px;
    font-size: ${({ fontSize }: any) => fontSize || 20}px;
    font-weight: 400;
    margin-right: ${({ marginRight }: any) => marginRight || 0}px;
    background-color: ${({ backgroundColor }: any) =>
      backgroundColor || 'var(--color-body-background)'};
    color: ${({ color }: any) => color || 'var(--color-common-text)'};
    border-radius: 50%;
  }

  &&.radius {
    border-radius: ${({ radius }: any) => radius || 5}px;
  }
`;

const AvatarWrapper = ({
  className,
  alt,
  src,
  width,
  height,
  radius,
  backgroundColor,
  fontSize,
  color,
  marginRight,
}: any) => {
  return (
    <AvatarStyling
      className={className}
      alt={alt}
      src={src}
      width={width}
      height={height}
      marginRight={marginRight}
      radius={radius}
      backgroundColor={backgroundColor}
      color={color}
      fontSize={fontSize}
    >
      {getFirstCharacterOfString(alt)}
    </AvatarStyling>
  );
};

export default AvatarWrapper;
