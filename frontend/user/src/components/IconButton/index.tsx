import { PropsWithChildren } from 'react';
import IconButton from '@mui/material/IconButton';
import { IconButtonProps } from '@mui/material/IconButton';

const IconButtonStyled = ({
  children,
  sx,
  color,
  mt,
  ml,
  ...rest
}: PropsWithChildren<
  IconButtonProps & {
    mt?: any;
    ml?: any;
  }
>) => {
  return (
    <IconButton
      {...rest}
      sx={{
        ...sx,
        height: 'fit-content',
        padding: '4px',
        marginTop: mt || '-4px',
        marginLeft: ml || '0px',
        color: 'var(--icon-color)',
      }}
    >
      {children}
    </IconButton>
  );
};

export default IconButtonStyled;
