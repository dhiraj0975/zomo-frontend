// Libraries
import React, { PropsWithChildren } from 'react';
import Stack from '@mui/material/Stack';
import Skeleton from '@mui/material/Skeleton';

// Common Components
import ToolBar from '@/components/ToolBar/ToolbarText';

export const Section = ({
  title,
  condition = true,
  loading,
  children,
}: PropsWithChildren<{
  title: string;
  condition?: boolean;
  loading?: boolean;
}>) => {
  if (condition) {
    return (
      <Stack gap={'16px'}>
        {loading ? (
          <Skeleton variant='rectangular' width={'100%'} height={40} />
        ) : (
          <ToolBar
            currentTitle={title}
            fontSize='22px'
            mb={'0px'}
            textColor='var(--placeholder-text-color)'
          />
        )}
        {children}
      </Stack>
    );
  }
};
