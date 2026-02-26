'use client';

import Grid from '@mui/material/Grid';
import Skeleton from '@mui/material/Skeleton';

export default function ZomoLoadingScreen() {
  return (
    <Grid container spacing={2} height={'500px'}>
      <Grid size={{ xs: 12, sm: 6 }}>
        <Skeleton variant='rectangular' width={'100%'} height={'100%'} />
      </Grid>
      <Grid size={{ xs: 12, sm: 6 }}>
        <Skeleton
          variant='rectangular'
          sx={{
            width: '100%',
            height: '20px',
            marginBottom: '10px',
          }}
        />
        <Skeleton
          variant='rectangular'
          sx={{
            width: '100%',
            height: '20px',
            marginBottom: '10px',
          }}
        />
        <Skeleton
          variant='rectangular'
          sx={{
            width: '100%',
            height: '170px',
            marginBottom: '10px',
          }}
        />
        <Skeleton
          variant='rectangular'
          sx={{
            width: '100%',
            height: '20px',
            marginBottom: '10px',
          }}
        />
        <Skeleton
          variant='rectangular'
          sx={{
            width: '100%',
            height: '20px',
            marginBottom: '10px',
          }}
        />
        <Skeleton
          variant='rectangular'
          sx={{
            width: '100%',
            height: '20px',
            marginBottom: '10px',
          }}
        />
        <Skeleton
          variant='rectangular'
          sx={{
            width: '100%',
            height: '170px',
          }}
        />
      </Grid>
    </Grid>
  );
}
