'use client';

import CardStyled from '@/components/Card';
import Badge from '@mui/material/Badge';
import Grid from '@mui/material/Grid';
import Stack from '@mui/material/Stack';
import Typography from '@mui/material/Typography';
import Image from 'next/image';
import _map from 'lodash/map';
import _slice from 'lodash/slice';
import { RootState, useSelector } from '@/redux/store';
import _isEmpty from 'lodash/isEmpty';
import { TrophyIcon } from '@/images/common/comminSvgFile';
import { useTranslation } from '@/contexts/LangContext';

const UsersListing = ({ data }: any) => {
  const { t } = useTranslation();
  const { topLeaderBoardLoading, topLeaderBoardData, topLeaderBoardError } =
    useSelector((state: RootState) => state.dashboardReducer);

  return (
    <Grid container spacing={{ md: 3, xs: 2 }}>
      {topLeaderBoardData?.users?.length > 0
        ? _map(_slice(topLeaderBoardData?.users, 0, 10), (item: any) => {
            return (
              <Grid size={{ xs: 12, sm: 6, md: 4, lg: 2.4 }} key={item?.rank}>
                <CardStyled
                  width='100%'
                  height='100%'
                  backgroundColor='var(--module-card-back-color)'
                  boxShadow='0px 0px 4px 1px #00000014'
                  mb='0'
                  p='1.5rem'
                >
                  <Stack direction={'row'} spacing={2} alignItems='center'>
                    <Badge
                      badgeContent={
                        item?.rank === 1 ? <TrophyIcon /> : item?.rank
                      }
                      overlap='circular'
                      anchorOrigin={{
                        vertical: 'top',
                        horizontal: 'left',
                      }}
                      sx={{
                        color: 'var(--module-card-light-text-color)',
                        backgroundColor:
                          'var(--module-card-light-bg-color) !important',
                        '.MuiBadge-badge': {
                          boxShadow: '0px 4px 4px 0px #00000025',
                          backgroundColor: '#fff',
                          width: '24px',
                          height: '24px',
                          borderRadius: '50%',
                        },
                      }}
                    >
                      <Image
                        src={item?.profile_image}
                        alt='avatar'
                        width={60}
                        height={60}
                        style={{
                          borderRadius: '9px',
                          width: '100%',
                          height: 'auto',
                          maxWidth: '60px',
                          maxHeight: '60px',
                          objectFit: 'cover',
                        }}
                      />
                    </Badge>

                    <Stack spacing={0.5}>
                      <Typography fontWeight={500}>
                        {item?.full_name}
                      </Typography>
                      <Typography
                        variant='caption'
                        color='var(--module-card-light-text-color)'
                      >
                        {`${item?.Point} ${t('Points')}`}
                      </Typography>
                    </Stack>
                  </Stack>
                </CardStyled>
              </Grid>
            );
          })
        : t('No Leaderboard Data Found')}
    </Grid>
  );
};

export default UsersListing;
