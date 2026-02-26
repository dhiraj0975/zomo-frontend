import Grid from '@mui/material/Grid';
import Box from '@mui/material/Box';
import Skeleton from '@mui/material/Skeleton';
import Stack from '@mui/material/Stack';
import _map from 'lodash/map';

const styles = {
  box: {
    width: '100%',
    height: '100%',
    borderRadius: '5px',
    marginBottom: '24px',
  },
  skeletonRectangular: {
    borderRadius: '5px',
  },
  skeletonSmall: {
    width: '40%',
    height: '30px',
    marginBottom: '14px',
  },
  skeletonLarge: {
    width: '80%',
    height: '25px',
    marginBottom: '14px',
  },
  skeletonRow: {
    width: '60%',
    height: '30px',
    marginBottom: '14px',
  },
  skeletonButton: {
    width: '119px',
    height: '40px',
    borderRadius: '5px',
  },
  skeletonCircle: {
    width: '38px',
    height: '38px',
    borderRadius: '50%',
  },
  skeletonThin: {
    width: '100%',
    height: '8px',
  },
  skeletonWide: {
    width: '95%',
    height: '25px',
    marginTop: '10px',
  },
  skeletonMedium: {
    width: '50%',
    height: '45px',
    marginTop: '10px',
    borderRadius: '5px',
  },
  skeletonCustom: {
    width: '130px',
    height: '30px',
  },
  skeletonFullWidth: {
    width: '100%',
    height: '8px',
    marginBottom: '14px',
  },
};

export const PlanDetailLoader = () => {
  return (
    <Grid spacing={3} mt={2}>
      <Grid size={{ xs: 12 }}>
        <Box sx={styles.box}>
          <Grid container position='relative' spacing={2}>
            <Grid size={{ xs: 2 }}>
              <Skeleton
                variant='rectangular'
                width='100%'
                height='100%'
                sx={styles.skeletonRectangular}
              />
            </Grid>
            <Grid
              size={{ xs: 10 }}
              display='flex'
              flexDirection='column'
              alignItems='flex-start'
              justifyContent='center'
            >
              <Stack position='absolute' right={0} top={0}>
                <Skeleton variant='rectangular' sx={styles.skeletonButton} />
              </Stack>
              <Skeleton variant='rectangular' sx={styles.skeletonSmall} />
              <Skeleton variant='rectangular' sx={styles.skeletonLarge} />

              <Stack direction='row' gap='4px' width='60%'>
                <Skeleton variant='rectangular' sx={styles.skeletonSmall} />
                <Skeleton variant='rectangular' sx={styles.skeletonRow} />
              </Stack>

              <Grid size={{ xs: 12 }}>
                <Skeleton variant='rectangular' sx={styles.skeletonThin} />
              </Grid>
            </Grid>
          </Grid>
        </Box>
        <Grid
          container
          marginTop='24px'
          border='1px solid #E5E5E5'
          width='100%'
          height='100%'
          p={3}
        >
          <Grid size={{ xs: 2 }}>
            <Skeleton
              variant='rectangular'
              width='100%'
              height='100%'
              sx={styles.skeletonRectangular}
            />
          </Grid>
          <Grid
            size={{ xs: 10 }}
            display='flex'
            flexDirection='column'
            alignItems='flex-start'
            justifyContent='center'
            pl={3}
          >
            <Skeleton variant='rectangular' sx={styles.skeletonSmall} />
            <Skeleton variant='rectangular' sx={styles.skeletonLarge} />

            <Stack direction='row' gap='4px' width='60%'>
              <Skeleton variant='rectangular' sx={styles.skeletonSmall} />
              <Skeleton variant='rectangular' sx={styles.skeletonRow} />
            </Stack>

            <Grid size={{ xs: 12 }}>
              <Skeleton variant='rectangular' sx={styles.skeletonThin} />
            </Grid>
          </Grid>
          <Grid
            size={{ xs: 12 }}
            p={3}
            pb={3}
            mt={3}
            border='1px solid #E5E5E5'
          >
            <Skeleton variant='rectangular' sx={styles.skeletonSmall} />
          </Grid>
          <Grid size={{ xs: 6 }}>
            <Box overflow='auto'>
              {_map(new Array(4), (_, index) => (
                <Box p={3} border='1px solid #E1E5EC' key={index}>
                  <Grid container position='relative' spacing={2}>
                    <Grid size={{ xs: 2 }}>
                      <Skeleton
                        variant='rectangular'
                        width='100%'
                        height='100%'
                        sx={styles.skeletonRectangular}
                      />
                    </Grid>
                    <Grid
                      size={{ xs: 10 }}
                      display='flex'
                      flexDirection='column'
                      alignItems='flex-start'
                      justifyContent='center'
                    >
                      <Stack position='absolute' right={0} top={0}>
                        <Skeleton
                          variant='rectangular'
                          sx={styles.skeletonCircle}
                        />
                      </Stack>
                      <Skeleton
                        variant='rectangular'
                        sx={styles.skeletonSmall}
                      />
                      <Skeleton
                        variant='rectangular'
                        sx={styles.skeletonLarge}
                      />

                      <Grid size={{ xs: 12 }}>
                        <Skeleton
                          variant='rectangular'
                          sx={styles.skeletonThin}
                        />
                      </Grid>
                    </Grid>
                  </Grid>
                </Box>
              ))}
            </Box>
          </Grid>

          <Grid size={{ xs: 6 }} border='1px solid #E1E5EC'>
            <Box overflow='auto'>
              <Grid padding='24px'>
                <div>
                  <Stack direction='row' alignItems='center' gap={2}>
                    <Skeleton
                      variant='rectangular'
                      sx={styles.skeletonCircle}
                    />

                    <Skeleton
                      variant='rectangular'
                      sx={styles.skeletonCustom}
                    />
                  </Stack>

                  <Box mt={1.8} mb={1.8}>
                    <Skeleton variant='rectangular' sx={styles.skeletonWide} />
                    <Skeleton variant='rectangular' sx={styles.skeletonSmall} />
                  </Box>
                  <Skeleton variant='rectangular' sx={styles.skeletonMedium} />
                </div>
              </Grid>
            </Box>
          </Grid>
        </Grid>
      </Grid>
    </Grid>
  );
};

export const PlanLoader = () => {
  return (
    <Grid size={{ xs: 12 }}>
      <Box sx={styles.box}>
        <Grid container position='relative' spacing={2}>
          <Grid size={{ xs: 2 }}>
            <Skeleton
              variant='rectangular'
              width='100%'
              height='100%'
              sx={styles.skeletonRectangular}
            />
          </Grid>
          <Grid
            size={{ xs: 10 }}
            display='flex'
            flexDirection='column'
            alignItems='flex-start'
            justifyContent='center'
          >
            <Stack position='absolute' right={0} top={0}>
              <Skeleton variant='rectangular' sx={styles.skeletonButton} />
            </Stack>
            <Skeleton variant='rectangular' sx={styles.skeletonSmall} />
            <Skeleton variant='rectangular' sx={styles.skeletonLarge} />

            <Stack direction='row' gap='4px' width='60%'>
              <Skeleton variant='rectangular' sx={styles.skeletonSmall} />
              <Skeleton variant='rectangular' sx={styles.skeletonRow} />
            </Stack>

            <Grid size={{ xs: 12 }}>
              <Skeleton variant='rectangular' sx={styles.skeletonFullWidth} />
            </Grid>
          </Grid>
        </Grid>
      </Box>
    </Grid>
  );
};
