'use client';

import Avatar from '@mui/material/Avatar';
import Divider from '@mui/material/Divider';
import Skeleton from '@mui/material/Skeleton';
import Box from '@mui/material/Box';
import Grid from '@mui/material/Grid';
import Typography from '@mui/material/Typography';
import _map from 'lodash/map';
import { Fragment } from 'react';
import CardStyled from '../Card';

const ChatLoading = () => {
  return (
    <Grid container spacing={3}>
      <Grid size={{ xs: 12, sm: 4 }}>
        <CardStyled
          p='24px'
          height='100%'
          mb='0'
          maxHeight='calc(100vh - 48px)'
          boxShadow='none'
        >
          {_map(new Array(5), (_, index) => (
            <Fragment key={index}>
              <Box
                sx={{
                  display: 'flex',
                  alignItems: 'center',
                  padding: '14px',
                }}
              >
                <Box sx={{ margin: 1 }}>
                  <Skeleton variant='circular'>
                    <Avatar />
                  </Skeleton>
                </Box>

                <Box sx={{ width: '100%' }}>
                  <Skeleton width='100%'>
                    <Typography>.</Typography>
                  </Skeleton>
                </Box>
              </Box>
              <Divider
                sx={{
                  m: '14px 0',
                  borderColor: 'var(--light-text-color)',
                }}
              />
            </Fragment>
          ))}
        </CardStyled>
      </Grid>

      <Grid size={{ xs: 12, sm: 8 }}>
        <CardStyled
          p='24px'
          height='100%'
          mb='0'
          maxHeight='calc(100vh - 48px)'
          boxShadow='none'
        >
          <Skeleton width='100%'>
            <Typography>.</Typography>
          </Skeleton>
        </CardStyled>
      </Grid>
    </Grid>
  );
};

export default ChatLoading;
