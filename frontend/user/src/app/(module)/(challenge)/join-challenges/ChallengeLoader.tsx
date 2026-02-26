import Skeleton from '@mui/material/Skeleton';
import Grid from '@mui/material/Grid';
import Box from '@mui/material/Box';
import _map from 'lodash/map';
import Typography from '@mui/material/Typography';
import Stack from '@mui/material/Stack';
import { Fragment } from 'react';

const styles = {
  skeletonSmall: {
    width: '40%',
    height: '30px',
    marginBottom: '14px',
  },
  skeletonWide: {
    width: '45%',
    height: '45px',
    marginTop: '10px',
    borderRadius: '5px',
  },
  skeletonMedium: {
    width: '50%',
    height: '30px',
    marginBottom: '14px',
  },
  skeletonCustom: {
    width: '72px',
    height: '72px',
    borderRadius: '50%',
  },
  skeletonFullWidth: {
    width: '100%',
    height: '30px',
    marginBottom: '14px',
  },
};

export const ChallengeLoader = ({ number = 5 }: any) => {
  return (
    <Fragment>
      {_map(new Array(number), (_, index) => {
        return (
          <Grid size={{ xs: 12, sm: 6, md: 6, lg: 4 }} key={index}>
            <Box
              boxShadow='0px 0px 4px 1px #0000000F'
              padding='24px'
              borderRadius='12px'
              position='relative'
            >
              <Grid container spacing={2} columns={{ xs: 4, sm: 8, md: 12 }}>
                <Grid size={{ xs: 8 }}>
                  <Skeleton variant='rectangular' sx={styles.skeletonSmall} />
                  <Skeleton
                    variant='rectangular'
                    sx={styles.skeletonFullWidth}
                  />
                  <Typography
                    variant='caption'
                    mt={'12px'}
                    color='var(--light-text-color)'
                  >
                    <Skeleton
                      variant='rectangular'
                      sx={styles.skeletonMedium}
                    />
                  </Typography>
                </Grid>
                <Grid size={{ xs: 4 }}>
                  <Stack direction='row' justifyContent='flex-end'>
                    <Skeleton
                      variant='rectangular'
                      sx={styles.skeletonCustom}
                    />
                  </Stack>
                </Grid>
              </Grid>
              <Stack direction='row' gap={3}>
                <Skeleton variant='rectangular' sx={styles.skeletonWide} />
                <Skeleton variant='rectangular' sx={styles.skeletonWide} />
              </Stack>
            </Box>
          </Grid>
        );
      })}
    </Fragment>
  );
};
