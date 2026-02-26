import Skeleton from '@mui/material/Skeleton';
import Grid from '@mui/material/Grid';
import Box from '@mui/material/Box';
import _map from 'lodash/map';
import Typography from '@mui/material/Typography';
import Stack from '@mui/material/Stack';
import { Fragment } from 'react';

export const JoinChallengeLoader = () => {
  return (
    <Fragment>
      {_map(new Array(5), (_, index: any) => {
        return (
          <Grid size={{ xs: 4 }} key={index}>
            <Box
              boxShadow='0px 0px 4px 1px #0000000F'
              padding='24px'
              borderRadius='12px'
              position='relative'
            >
              <Grid container spacing={2} columns={{ xs: 4, sm: 8, md: 12 }}>
                <Grid size={{ xs: 8 }}>
                  <Skeleton
                    variant='rectangular'
                    style={{
                      width: '40%',
                      height: '30px',
                      marginBottom: '14px',
                    }}
                  />
                  <Skeleton
                    variant='rectangular'
                    style={{
                      width: '100%',
                      height: '30px',
                      marginBottom: '14px',
                    }}
                  />
                  <Typography
                    variant='caption'
                    mt={'12px'}
                    color='var(--light-text-color)'
                  >
                    <Skeleton
                      variant='rectangular'
                      style={{
                        width: '50%',
                        height: '30px',
                        marginBottom: '14px',
                      }}
                    />
                  </Typography>
                </Grid>
                <Grid size={{ xs: 4 }}>
                  <Stack direction='row' justifyContent='flex-end'>
                    <Skeleton
                      variant='rectangular'
                      style={{
                        width: '72px',
                        height: '72px',
                        borderRadius: '50%',
                      }}
                    />
                  </Stack>
                </Grid>
              </Grid>
              <Stack direction='row' gap={3}>
                <Skeleton
                  variant='rectangular'
                  style={{
                    width: '45%',
                    height: '45px',
                    marginTop: '10px',
                    borderRadius: '5px',
                  }}
                />

                <Skeleton
                  variant='rectangular'
                  style={{
                    width: '45%',
                    height: '45px',
                    marginTop: '10px',
                    borderRadius: '5px',
                  }}
                />
              </Stack>
            </Box>
          </Grid>
        );
      })}
    </Fragment>
  );
};
