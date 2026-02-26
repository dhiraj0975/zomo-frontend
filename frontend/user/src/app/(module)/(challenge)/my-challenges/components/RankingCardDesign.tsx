// Libraries
import React, { Fragment } from 'react';
import Image from 'next/image';
import styled from '@emotion/styled';
import _map from 'lodash/map';

// Material-UI Components
import Badge from '@mui/material/Badge';
import Box from '@mui/material/Box';
import Grid from '@mui/material/Grid';

// Common Components
import ProgressBar from '@/components/ProgressBar';

// Styles
import Typography from '@mui/material/Typography';

// Contexts
import { useTranslation } from '@/contexts/LangContext';
import Stack from '@mui/material/Stack';

const LeaderBoardStyledBox = styled(Box)`
  padding: 18px;
  overflow-y: auto;
  border-radius: 12px;
  min-width: 100%;
  background-color: var(--module-card-back-color);
  display: flex;
  flex-direction: column;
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

const StyledBox = styled(Box)`
  padding: 20px;
  border-radius: 12px;
  background-color: var(--module-card-back-color);
  max-height: 420px;
`;

const RankingCardDesign = ({ data, isBiked }: any) => {
  const { t } = useTranslation();
  return (
    <Fragment>
      <StyledBox minHeight={420}>
        <Typography variant='h3' fontWeight={500} mb={'14px'}>
          {t('Leaderboard')}
        </Typography>
        <Box overflow='auto' height={350} padding='0px 8px 2px 2px'>
          <Grid container spacing={3} columns={{ xs: 2, sm: 8, md: 12 }}>
            {_map(data, (data, index) => (
              <Grid size={{ xs: 12 }} key={index}>
                <LeaderBoardStyledBox>
                  <Box>
                    <Stack direction='row' spacing={2} alignItems='center'>
                      <CustomBadge
                        anchorOrigin={{
                          vertical: 'top',
                          horizontal: 'left',
                        }}
                        badgeContent={
                          Number(index) == Number(0) ? (
                            '🏆'
                          ) : (
                            <Typography
                              fontWeight={600}
                              color='var(--primary-button-background-color)'
                            >
                              {Number(index) + 1}
                            </Typography>
                          )
                        }
                      >
                        <Image
                          src={data.profile_image}
                          alt='profile image'
                          height={47}
                          width={47}
                          className='image-border-radius-50'
                        />
                      </CustomBadge>

                      <Typography
                        fontWeight={600}
                        mt={'14px'}
                        mb={'4px'}
                        textAlign='center'
                      >
                        {data.name}
                      </Typography>
                    </Stack>
                    <ProgressBar
                      progress={data?.progress}
                      height={8}
                      showProgress={true}
                      rightText={`${data?.progress}% Completed`}
                      bottomLeftText={`${data?.completedsteps}% Miles Completed`}
                      bottomRightText={`${data?.averagestep}% Avg Daily Miles`}
                      blSize={16}
                      blWeight={400}
                    />
                  </Box>
                </LeaderBoardStyledBox>
              </Grid>
            ))}
          </Grid>
        </Box>
      </StyledBox>
    </Fragment>
  );
};

export default RankingCardDesign;
