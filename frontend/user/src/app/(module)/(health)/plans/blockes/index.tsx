'use client';

// React
import { Fragment } from 'react';

// MUI Components
import styled from '@emotion/styled';
import Box from '@mui/material/Box';
import Grid from '@mui/material/Grid';
import Stack from '@mui/material/Stack';
import Typography from '@mui/material/Typography';
import useMediaQuery from '@mui/material/useMediaQuery';
import EventIcon from '@mui/icons-material/Event';

// Third-party Libraries
import _isEmpty from 'lodash/isEmpty';
import _map from 'lodash/map';

// Contexts and Redux
import { useTranslation } from '@/contexts/LangContext';
import { RootState, useSelector } from '@/redux/store';

// Components
import CardStyled from '@/components/Card';
import ChipStyled from '@/components/Chip';
import FallbackImage from '@/components/FallBackImage/FallBackImg';
import PlanActivities from '../plan-activities';
import ProgressBar from '@/components/ProgressBar';
import ViewMore from '@/components/ViewMore';

// Constants and Assets
import { SCREEN_SOLUTION } from '@common/constants/defaults';
import { NoDataFoundSvg } from '@/images/common/comminSvgFile';

interface BlockItem {
  params: any;
  index: number;
  getplans: any;
  id: number;
  blockItem: {
    map: any;
    imageSrc: string;
    BlockTitle: string;
    BlockDescription: string;
    chipLabel: string;
    activities: any;
    completed: number;
    planLable: string;
    planMsg: string;
    planDates: string;
    progress: number;
  };
}
const StyledPlanImage = styled(FallbackImage)`
  border-radius: 12px;
  width: 100%;
  max-width: 9.375rem;
  height: auto;
  max-height: 9.375rem;
`;
const StyledEventIcon = styled(EventIcon)`
  font-size: 1.125rem;
`;
const Blocks = ({ blockItem, index, getplans, id }: BlockItem) => {
  const { t } = useTranslation();
  const isMobile = useMediaQuery(SCREEN_SOLUTION.MOBILE);
  const { activitiesVisible } = useSelector((state: RootState) => state.myplan);

  return (
    <Fragment>
      <Grid spacing={3} marginTop={activitiesVisible ? '24px' : 0}>
        <Grid size={{ xs: 12 }} key={index}>
          <CardStyled
            width='100%'
            height='100%'
            mb={!isMobile ? 24 : '0px'}
            p='0px'
            radius={!isMobile ? '12px' : '0px'}
            boxShadow='none'
            border={activitiesVisible ? '1px solid #E5E5E5' : 'none'}
            backgroundColor='var(--card-background-color)'
          >
            {blockItem?.map?.display_block === 1 && activitiesVisible && (
              <Grid
                container
                position='relative'
                p='1.5rem'
                spacing={{ xs: 1, md: 1.75 }}
              >
                <Grid size={{ xs: isMobile ? 2 : 1.3 }}>
                  <StyledPlanImage
                    src={blockItem?.imageSrc}
                    alt='Plan'
                    width={149}
                    height={149}
                    fallbackSrcSize={{ width: 149, height: 149 }}
                  />
                </Grid>
                {isMobile && (
                  <Grid size={10} display='flex' alignItems='center'>
                    <Typography
                      variant='h4'
                      fontWeight={600}
                      mb={1}
                      color='var(--card-text-color)'
                    >
                      {blockItem?.BlockTitle}
                    </Typography>
                  </Grid>
                )}

                <Grid
                  size={{ xs: isMobile ? 12 : 10.7 }}
                  display='flex'
                  flexDirection='column'
                  gap={{ xs: 1, md: 1.75 }}
                >
                  {!isMobile && (
                    <Fragment>
                      <Typography
                        variant='h4'
                        fontWeight={600}
                        color='var(--card-text-color)'
                      >
                        {blockItem?.BlockTitle}
                      </Typography>
                    </Fragment>
                  )}
                  {blockItem?.BlockDescription !== '' && (
                    <Stack width={isMobile ? '100%' : '70%'}>
                      <ViewMore
                        description={blockItem?.BlockDescription}
                        title={blockItem?.BlockTitle}
                        maxChar={isMobile ? 200 : 150}
                        fontsize={'1rem'}
                        weight={400}
                      />
                    </Stack>
                  )}
                  <Stack
                    direction={isMobile ? 'column' : 'row'}
                    gap={0.5}
                    mb={isMobile ? 1 : 0}
                  >
                    <ChipStyled
                      label={blockItem?.planLable}
                      className={
                        blockItem?.progress >= 100 ? 'completed' : 'optional'
                      }
                      width={isMobile ? 'max-content' : 'auto'}
                    />
                    {blockItem?.planMsg && (
                      <ChipStyled
                        label={blockItem?.planMsg}
                        className={
                          blockItem?.progress >= 100 ? 'completed' : 'optional'
                        }
                        transform='none'
                        lineheight={isMobile ? 1.5 : 1}
                        textalign={isMobile ? 'left' : 'center'}
                        width={isMobile ? 'max-content' : 'auto'}
                      />
                    )}
                  </Stack>

                  <Grid size={{ xs: 12 }}>
                    <ProgressBar
                      leftText={
                        blockItem?.planDates && (
                          <Stack
                            component='span'
                            direction='row'
                            alignItems='center'
                            spacing={0.5}
                          >
                            <StyledEventIcon />
                            <Typography
                              component='span'
                              fontWeight={400}
                              fontSize='0.875rem'
                            >
                              {blockItem?.planDates}
                            </Typography>
                          </Stack>
                        )
                      }
                      rightText={
                        !isMobile && `${blockItem?.progress}% ${t('Completed')}`
                      }
                      bottomRightText={
                        isMobile && `${blockItem?.progress}% ${t('Completed')}`
                      }
                      trColor={
                        // blockItem?.progress >= 100
                        //   ? 'var( --success-text-color)'
                        //   : 'var(--primary-button-background-color)'
                        'var(--progress-bar-color)'
                      }
                      backgroundColor={
                        // blockItem?.progress >= 100
                        //   ? 'var( --success-text-color)'
                        //   : 'var(--primary-button-background-color)'
                        'var(--progress-bar-color)'
                      }
                      progress={blockItem?.progress}
                      trSize={'1rem'}
                    />
                  </Grid>
                </Grid>
              </Grid>
            )}

            <Box>
              {activitiesVisible && (
                <Typography
                  fontSize='1.125rem'
                  p={3}
                  pb={3}
                  borderTop='1px solid #E5E5E5'
                  borderBottom='1px solid #E5E5E5'
                  color='var(--text-color)'
                >
                  {t('Activities')}
                </Typography>
              )}
              {!_isEmpty(blockItem?.activities) ? (
                <PlanActivities
                  key={index}
                  list={blockItem?.activities}
                  getplans={getplans}
                  id={id}
                />
              ) : (
                <Grid size={{ xs: 12 }} textAlign='center' mt={10}>
                  <NoDataFoundSvg line1='Activity Not' line2='Available' />
                </Grid>
              )}
            </Box>
          </CardStyled>
        </Grid>
      </Grid>
    </Fragment>
  );
};

export default Blocks;
