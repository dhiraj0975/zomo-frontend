'use client';

import Skeleton from '@mui/material/Skeleton';
import Stack from '@mui/material/Stack';

export default function Loading() {
  return (
    <Stack gap={3}>
      <Skeleton
        variant='text'
        sx={{
          fontSize: '2rem',
        }}
      />
      <Skeleton
        variant='rectangular'
        sx={{
          width: '100%',
          height: '500px',
        }}
      />
    </Stack>
  );
}
