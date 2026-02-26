'use client';

// Libraries
import { Fragment, useState } from 'react';
import _map from 'lodash/map';
import _size from 'lodash/size';
import styled from '@emotion/styled';

// Material-UI Components
import Box from '@mui/material/Box';
import Stack from '@mui/material/Stack';
import Grid from '@mui/material/Grid';

// Common Components
import ChipStyled from '@/components/Chip';
import ProgressBar from '@/components/ProgressBar';
import ShowImagesModal from '@/components/ChallengesIcon/showImagesModal';

// Images
import { CalendarSvg } from '@/images/module';

// Styles
import Typography from '@mui/material/Typography';

// Contexts
import { useTranslation } from '@/contexts/LangContext';
import IconButtonStyled from '@/components/IconButton';
import LocationCard from './LocationCard';

const StyledBox = styled(Grid)`
  padding: 20px;
  border-radius: 12px;
  background-color: var(--card-background-color);
`;

const IndividualAcoordion = ({ data, refreshList }: any) => {
  const { t } = useTranslation();

  const [modelOpen, setModelOpen] = useState(false);
  const [locationName, setLocationName] = useState(null);
  const [openImage, setOpenImage] = useState(null);

  const handleOpen = (imageData: any, locationName: any) => {
    setOpenImage(imageData);
    setLocationName(locationName);
    setModelOpen(true);
  };

  return (
    <Fragment>
      {(data?.sc?.move_more_display === 0 ||
        data?.sc?.move_more_display === 2) && (
        <Stack
          className='overflow-y-auto'
          // maxHeight={380}
          mb={{ xs: 2, md: 3 }}
          gap={2}
        >
          {/* Week Cards */}
          <Grid container spacing={{ xs: 2, md: 3 }}>
            {_map(data?.data?.weekinfo, (item: any, index) => {
              return (
                <StyledBox size={{ xs: 12, md: 6 }} key={index}>
                  {item?.data === '-' ? (
                    <Fragment>
                      <Stack
                        direction='row'
                        justifyContent='space-between'
                        alignItems='center'
                      >
                        <Typography variant='h2' fontWeight={500}>
                          {t('Week')} {item?.week_number}
                        </Typography>

                        <ChipStyled
                          label={'Week Completed'}
                          className='not-approved'
                        />
                      </Stack>
                      <Box
                        sx={{
                          display: 'flex',
                          alignItems: 'center',
                          gap: '4px', // Adds spacing between the icon and text
                          mt: 0.3,
                        }}
                      >
                        <IconButtonStyled
                          sx={{
                            width: '20px',
                            height: '20px',
                          }}
                        >
                          <CalendarSvg />
                        </IconButtonStyled>
                        <Typography
                          variant='body1'
                          style={{ color: 'var(--dim-font-text-color)' }}
                        >
                          {`${item?.start_date_Trans || ''} - ${
                            item?.end_date_Trans || ''
                          }`}
                        </Typography>
                      </Box>
                    </Fragment>
                  ) : item?.meetfirstweek === 1 ? (
                    <Fragment>
                      <Stack
                        direction='row'
                        justifyContent='space-between'
                        alignItems='center'
                      >
                        <Typography variant='h2' fontWeight={500}>
                          {t('Week')} {item?.week_number}
                        </Typography>

                        {
                          /* {data?.data?.currentweeknumber === item?.week_number ? (
                          <ChipStyled
                            label='Week In Progress'
                            className='approved'
                          />
                        ) : ( */
                          <ChipStyled
                            label={
                              item?.weekStatus === 'pending'
                                ? 'Upcoming Week'
                                : item?.weekStatus === 'current'
                                ? 'Current Week'
                                : item?.weekStatus === ''
                                ? 'Week Completed'
                                : 'Current Week'
                            }
                            className={
                              item?.weekStatus === 'pending'
                                ? 'optional'
                                : item?.weekStatus === 'current'
                                ? 'pending'
                                : item?.weekStatus === ''
                                ? 'not-approved'
                                : ''
                            }
                          />
                        }
                      </Stack>
                      <Box
                        sx={{
                          display: 'flex',
                          alignItems: 'center',
                          gap: '4px', // Adds spacing between the icon and text
                          mt: 1,
                        }}
                      >
                        <IconButtonStyled
                          sx={{
                            width: '20px',
                            height: '20px',
                          }}
                        >
                          <CalendarSvg />
                        </IconButtonStyled>
                        <Typography
                          variant='body1'
                          style={{ color: 'var(--dim-font-text-color)' }}
                        >
                          {`${item?.start_date_Trans || ''} - ${
                            item?.end_date_Trans || ''
                          }`}
                        </Typography>
                      </Box>
                      <Stack
                        direction='row'
                        justifyContent='space-between'
                        alignItems='center'
                        mt={2.5}
                      >
                        <Stack direction='row' alignItems='center' gap='4px'>
                          <Typography variant={'h2'} fontWeight={600}>
                            {data?.sc?.rank_type === 'average_steps'
                              ? item?.weeksavg?.toLocaleString()
                              : item?.weeksteps?.toLocaleString()}
                          </Typography>
                          <Typography
                            variant={'body1'}
                            color='var(--module-card-light-text-color)'
                            textAlign='right'
                          >
                            {data?.sc?.rank_type === 'average_steps'
                              ? t('Avg. Steps/Movement')
                              : t('Steps/Movement')}
                          </Typography>
                        </Stack>
                        <Typography
                          variant={'body1'}
                          color='var(--theme-color)'
                        >
                          {t('Baseline Goal')}
                        </Typography>
                      </Stack>
                    </Fragment>
                  ) : (
                    <Fragment>
                      <Stack
                        component={'span'}
                        direction='row'
                        justifyContent='space-between'
                        alignItems='center'
                      >
                        <Typography
                          component={'span'}
                          variant='h2'
                          fontWeight={500}
                          color={
                            data?.data?.currentweeknumber === item?.week_number
                              ? 'var(--theme-color)'
                              : ''
                          }
                        >
                          {t('Week')} {item?.week_number}
                        </Typography>
                        <ChipStyled
                          label={
                            item?.weekStatus === 'pending'
                              ? 'Upcoming Week'
                              : item?.weekStatus === 'current'
                              ? 'Current Week'
                              : item?.weekStatus === ''
                              ? 'Week Completed'
                              : 'Current Week'
                          }
                          className={
                            item?.weekStatus === 'pending'
                              ? 'optional'
                              : item?.weekStatus === 'current'
                              ? 'pending'
                              : item?.weekStatus === ''
                              ? 'not-approved'
                              : ''
                          }
                        />
                      </Stack>
                      <Box
                        sx={{
                          display: 'flex',
                          alignItems: 'center',
                          gap: '4px', // Adds spacing between the icon and text
                          mt: 1,
                        }}
                      >
                        <IconButtonStyled
                          sx={{
                            width: '20px',
                            height: '20px',
                          }}
                        >
                          <CalendarSvg />
                        </IconButtonStyled>
                        <Typography
                          variant='body1'
                          style={{ color: 'var(--dim-font-text-color)' }}
                        >
                          {`${item?.start_date_Trans || ''} - ${
                            item?.end_date_Trans || ''
                          }`}
                        </Typography>
                      </Box>
                      <ProgressBar
                        progress={item?.progress}
                        height={12}
                        rightText={
                          <Fragment>
                            <Typography
                              component={'span'}
                              variant={'h2'}
                              fontWeight={600}
                            >
                              {item?.week_goal?.toLocaleString()}
                            </Typography>
                            <Typography
                              component={'span'}
                              variant={'body1'}
                              fontWeight={600}
                              color='var(--theme-color)'
                              ml={0.5}
                            >
                              {t('Goal to Reach')}
                            </Typography>
                          </Fragment>
                        }
                        bottomText={
                          <Stack
                            component={'span'}
                            direction='row'
                            alignItems='flex-start'
                            gap={1}
                            justifyContent={'space-between'}
                          >
                            <Stack
                              component={'span'}
                              direction='row'
                              alignItems='center'
                              gap='4px'
                            >
                              <Typography
                                component={'span'}
                                variant={'h2'}
                                fontWeight={600}
                              >
                                {data?.sc?.rank_type === 'average_steps'
                                  ? item?.weeksavg?.toLocaleString()
                                  : item?.weeksteps?.toLocaleString()}
                              </Typography>
                              <Typography
                                component={'span'}
                                variant={'body1'}
                                color='var(--module-card-light-text-color)'
                                textAlign='right'
                              >
                                {data.sc.rank_type === 'average_steps'
                                  ? t('Avg. Steps/Movement')
                                  : t('Steps/Movement')}
                              </Typography>
                            </Stack>
                            <Typography
                              component={'span'}
                              variant='caption'
                              color='var(--module-card-light-text-color)'
                              textAlign='right'
                            >
                              {item?.week_status}
                            </Typography>
                          </Stack>
                        }
                      />
                    </Fragment>
                  )}
                </StyledBox>
              );
            })}
          </Grid>
        </Stack>
      )}
      <Grid container spacing={{ xs: 2, md: 3 }}>
        {_map(data?.data?.myParkDetails, (item: any, index: any) => {
          return (
            <Grid size={{ xs: 12, sm: 6, md: 3 }} key={index}>
              <LocationCard
                data={data}
                item={item}
                handleOpen={handleOpen}
                from={'individual'}
                refreshList={refreshList}
              />
            </Grid>
          );
        })}
      </Grid>
      {/* display image_data here */}
      <ShowImagesModal
        title={locationName}
        open={modelOpen}
        onClose={() => setModelOpen(false)}
        data={openImage}
      />
    </Fragment>
  );
};

export default IndividualAcoordion;
