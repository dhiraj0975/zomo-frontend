'use client';

import Container, { ContainerProps } from '@mui/material/Container';
import { PropsWithChildren } from 'react';

export default function ContainerLayout({
  children,
  sx,
  ...props
}: PropsWithChildren<ContainerProps>) {
  return (
    <Container
      {...props}
      sx={{
        padding: { xs: '0px 14px', sm: '0px 16px', lg: '0px' },
        maxWidth: { lg: 'calc(100vw - 80px)', xl: '100rem' },
        ...sx,
      }}
    >
      {children}
    </Container>
  );
}
