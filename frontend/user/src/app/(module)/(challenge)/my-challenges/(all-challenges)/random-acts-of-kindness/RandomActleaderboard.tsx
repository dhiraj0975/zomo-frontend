import CardStyled from '@/components/Card';
import Box from '@mui/material/Box';
import Grid from '@mui/material/Grid';
import Typography from '@mui/material/Typography';
import { WinnerIcon } from '@/images/icons/input';
import styled from '@emotion/styled';
import Badge from '@mui/material/Badge';
import _map from 'lodash/map';
import { EMPTY_STRING } from '@common/constants/defaults';
import FallbackImage from '@/components/FallBackImage/FallBackImg';

const CustomBadge = styled(Badge)`
  .MuiBadge-badge {
    width: 16px;
    height: 16px;
    border-radius: 50%;
    background-color: #fff;
    box-shadow: 0px 4px 4px 0px #00000040;
    left: 8%;
    top: 8%;
    font-size: 0.625rem;
    white-space: nowrap;
    color: var(--theme-color);
  }
`;

const RandomActleaderboard = ({
  data,
  History,
  TeamProgress,
  UserProgress,
}: any) => {
  const gridItems = TeamProgress
    ? data?.data?.allteams
    : data?.data?.challengeMembers;
  return (
    <CardStyled IncardTitle='Leaderboard' mb='0' height='100%'>
      <Box
        className='overflow-y-auto'
        maxHeight={
          !History && TeamProgress
            ? '100%'
            : !History && !TeamProgress
            ? 600
            : 553
        }
        height={'100%'}
        mt={{ xs: 2, md: 3 }}
      >
        <Grid container spacing={2}>
          {_map(gridItems, (item, index) => {
            const name = TeamProgress
              ? item?.tname
              : `${item?.user?.first_name} ${item?.user?.last_name}`;
            const imageSrc = TeamProgress
              ? item?.logo
              : item?.user?.profile_image;
            const showText = TeamProgress
              ? item?.showtextonleaderdbord
              : item?.data?.showtextonleaderdbord;
            const Ranking = item?.ranking || 1;

            return (
              <Grid
                size={{
                  xs: 6,
                  sm: 6,
                  md:
                    (History && TeamProgress) || (!History && !TeamProgress)
                      ? 4
                      : 3,
                  lg:
                    (History && TeamProgress) || (!History && !TeamProgress)
                      ? 3
                      : 2,
                  xl:
                    (History && TeamProgress) || (!History && !TeamProgress)
                      ? 3
                      : 2,
                }}
                key={index}
              >
                <Box
                  p={1.75}
                  height='100%'
                  bgcolor='var(--module-card-back-color)'
                  sx={{
                    borderRadius: '6px',
                    alignItems: 'center',
                    textAlign: 'center',
                    display: 'flex',
                    flexDirection: 'column',
                    justifyContent: 'space-between',
                    gap: 1,
                  }}
                >
                  <CustomBadge
                    anchorOrigin={{ vertical: 'top', horizontal: 'left' }}
                    sx={{
                      fontSize: '16px',
                      fontWeight: 600,
                      lineHeight: 'normal',
                      whiteSpace: 'nowrap',
                    }}
                    badgeContent={
                      Ranking === 1 ? <WinnerIcon /> : Ranking || EMPTY_STRING
                    }
                  >
                    <FallbackImage
                      src={imageSrc}
                      fallbackSrc='/images/logo/company/avatar_0001.png'
                      fallbackSrcSize={{ width: 60, height: 60 }}
                      alt='progress'
                      width={60}
                      height={60}
                      className='image-border-radius-50'
                    />
                  </CustomBadge>

                  <Typography
                    fontSize='0.875rem'
                    fontWeight={500}
                    textAlign='center'
                  >
                    {name}
                  </Typography>

                  <Typography
                    fontSize='0.875rem'
                    fontWeight={500}
                    textAlign='center'
                    color='var(--theme-color)'
                  >
                    {showText || 'Completed'}
                  </Typography>
                </Box>
              </Grid>
            );
          })}
        </Grid>
      </Box>
    </CardStyled>
  );
};

export default RandomActleaderboard;
