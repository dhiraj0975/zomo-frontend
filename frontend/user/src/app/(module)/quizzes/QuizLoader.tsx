import Skeleton from '@mui/material/Skeleton';
import Grid from '@mui/material/Grid';
import Box from '@mui/material/Box';
import _map from 'lodash/map';
import Stack from '@mui/material/Stack';
import { Fragment } from 'react';
import Typography from '@mui/material/Typography';

export const QuizLoader = () => {
  return (
    <Fragment>
      {/* <Grid container spacing={2} columns={{ xs: 4, sm: 8, md: 12 }}>
        <Grid size={{ xs: 12, sm: 12, md: 3 }}>
          <Skeleton
            variant='rectangular'
            style={{
              width: '100%',
              height: '54px',
              marginBottom: '14px',
              borderRadius: '5px',
            }}
          />
        </Grid>
      </Grid> */}

      <Grid
        container
        columnSpacing={{ xs: 1, sm: 2, md: 3 }}
        rowSpacing={{ xs: 1, sm: 2, md: 3 }}
        columns={{ xs: 4, sm: 8, md: 12 }}
      >
        {_map(new Array(4), (_, index: any) => {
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
                      mt={1.5}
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
      </Grid>
    </Fragment>
  );
};

export const NameLoader = () => {
  return (
    <Stack
      direction='row'
      justifyContent='space-between'
      alignItems='center'
      mb={3}
    >
      <Skeleton
        variant='rectangular'
        sx={{
          width: '30%',
          height: '40px',
          borderRadius: '5px',
        }}
      />

      <Skeleton
        variant='rectangular'
        style={{
          width: '20%',
          height: '40px',
        }}
      />
    </Stack>
  );
};

export const ButtonLoader = () => {
  return (
    <Stack
      direction='row'
      justifyContent='space-between'
      alignItems='center'
      mb={1.8}
    >
      <div></div>
      <Stack direction='row' justifyContent='end' gap={2} width='50%'>
        <Skeleton
          variant='rectangular'
          style={{
            width: '20%',
            height: '40px',
            marginBottom: '24px',
            borderRadius: '5px',
          }}
        />
        <Skeleton
          variant='rectangular'
          style={{
            width: '20%',
            height: '40px',
            borderRadius: '5px',
          }}
        />
      </Stack>
    </Stack>
  );
};

export const QuestionLoader = () => {
  return (
    <Fragment>
      <Grid size={{ xs: 0.5 }} mb={2}>
        <Skeleton
          variant='rectangular'
          style={{
            width: '35px',
            height: '35px',
            borderRadius: '50%',
          }}
        />
      </Grid>
      <Grid size={{ xs: 11.5 }} mb={2}>
        <Skeleton
          variant='rectangular'
          style={{
            width: '60%',
            height: '40px',
          }}
        />
      </Grid>
      <Grid size={{ xs: 0.5 }} mb={2}></Grid>
      <Grid size={{ xs: 11.5 }} mb={3}>
        <Stack direction='row' gap={2}>
          <Skeleton
            variant='rectangular'
            style={{
              width: '20%',
              height: '30px',
            }}
          />
          <Skeleton
            variant='rectangular'
            style={{
              width: '20%',
              height: '30px',
            }}
          />
        </Stack>
      </Grid>
    </Fragment>
  );
};
