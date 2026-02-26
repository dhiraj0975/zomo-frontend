// Libraries

import styled from '@emotion/styled';
import _map from 'lodash/map';

// Material-UI Components
import Badge from '@mui/material/Badge';
import Box from '@mui/material/Box';
import Grid from '@mui/material/Grid';

// Styles
import Typography from '@mui/material/Typography';

// Contexts
import { useTranslation } from '@/contexts/LangContext';
import FallbackImage from '@/components/FallBackImage';
import Stack from '@mui/material/Stack';
import useMediaQuery from '@mui/material/useMediaQuery';
import { WinnerIcon } from '@/images/icons/input';
import { SCREEN_SOLUTION } from '@common/constants/defaults';

const StyledBox: any = styled(Box)`
  height: 100%;
  padding: 20px;
  border-radius: 12px;
  background-color: var(--module-card-back-color);

  &:hover {
    background-color: var(--primary-button-back-opacity);
    color: var(--primary-button-background-color) !important;
    .steps-text {
      color: var(--card-text-color) !important;
    }
  }
`;

const CustomBadge = styled(Badge)`
  .MuiBadge-badge {
    width: 24px;
    height: 24px;
    border-radius: 50%;
    background-color: #fff;
    box-shadow: 0px 4px 4px 0px #00000040;
    left: 8%;
    top: 8%;
    font-size: 14px;
    white-space: nowrap;
    color: var(--primary-button-background-color);
  }
`;

const MoveMoreLeaderboard = ({ data }: any) => {
  const isMobile = useMediaQuery(SCREEN_SOLUTION.MOBILE);
  const { t } = useTranslation();

  return (
    <Grid container spacing={3}>
      {_map(data?.data?.ranking, (rData, index) => {
        return (
          <Grid size={{ xs: 12, md: 6, lg: 4 }} key={index}>
            <StyledBox key={index}>
              <Stack
                justifyContent={'space-between'}
                height={'100%'}
                direction={'row'}
                gap={2}
                alignItems={'center'}
              >
                <Stack
                  direction={'row'}
                  spacing={{ xs: 1, sm: 2 }}
                  alignItems={'center'}
                >
                  <CustomBadge
                    anchorOrigin={{
                      vertical: 'top',
                      horizontal: 'left',
                    }}
                    badgeContent={index === 0 ? <WinnerIcon /> : index + 1}
                  >
                    <FallbackImage
                      src={
                        rData?.profile_image ||
                        '/images/logo/company/avatar_0001.png'
                      }
                      alt='Profile Image'
                      fallbackSrc={'/images/logo/company/avatar_0001.png'}
                      fallbackSrcSize={{
                        width: isMobile ? 40 : 50,
                        height: isMobile ? 40 : 50,
                      }}
                      height={isMobile ? 40 : 50}
                      width={isMobile ? 40 : 50}
                      className='image-border-radius-50'
                    />
                  </CustomBadge>
                  <Stack gap={0.5}>
                    <Typography fontWeight={500}>{rData?.name}</Typography>
                  </Stack>
                </Stack>
                <Typography
                  variant='body1'
                  fontWeight={500}
                  textAlign={'end'}
                  color='var(--module-card-light-text-color)'
                >
                  {data?.sc?.rank_type === 'average_steps'
                    ? `${rData?.averagestep?.toLocaleString()} ${t(
                        'Avg. Steps/Movement'
                      )}`
                    : `${rData?.steps?.toLocaleString()} ${t(
                        'Steps/Movement'
                      )}`}
                </Typography>
              </Stack>
            </StyledBox>
          </Grid>
        );
      })}
    </Grid>
  );
};

export default MoveMoreLeaderboard;
