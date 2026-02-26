'use client';

import React, { Fragment, useEffect, useState } from 'react';
import CardStyled from '@/components/Card';
import DoneAllIcon from '@mui/icons-material/DoneAll';
import AccessTimeIcon from '@mui/icons-material/AccessTime';
import AssistantPhotoIcon from '@mui/icons-material/AssistantPhoto';
import Stack from '@mui/material/Stack';
import MuiTypography from '@mui/material/Typography';
import Typography from '@mui/material/Typography';
import Box from '@mui/material/Box';
import { styled } from '@mui/material/styles';
import Grid from '@mui/material/Grid';
import DoNotDisturbOffIcon from '@mui/icons-material/DoNotDisturbOff';
import Stepper from '@mui/material/Stepper';
import Step from '@mui/material/Step';
import StepLabel from '@mui/material/StepLabel';
import StepConnector, {
  stepConnectorClasses,
} from '@mui/material/StepConnector';
import { StepIconProps } from '@mui/material/StepIcon';
import { useTranslation } from '@/contexts/LangContext';
import _map from 'lodash/map';
import _filer from 'lodash/filter';
import _find from 'lodash/find';
import _findIndex from 'lodash/findIndex';
import Image from 'next/image';
import _filter from 'lodash/filter';

const QontoConnector = styled(StepConnector)(({ theme }) => ({
  [`&.${stepConnectorClasses.active}`]: {
    [`& .${stepConnectorClasses.line}`]: {
      borderColor: 'var(--progress-bar-color)',
    },
  },
  [`&.${stepConnectorClasses.completed}`]: {
    [`& .${stepConnectorClasses.line}`]: {
      borderColor: 'var(--progress-bar-color)',
    },
  },
  [`& .${stepConnectorClasses.line}`]: {
    borderColor:
      theme.palette.mode === 'dark' ? theme.palette.grey[800] : '#eaeaf0',
    borderTopWidth: 3,
    borderRadius: 1,
  },
}));

const QontoStepIconRoot = styled('div')(({ theme }) => ({
  color: theme.palette.mode === 'dark' ? theme.palette.grey[700] : '#eaeaf0',
  display: 'flex',
  height: 22,
  alignItems: 'center',
}));

interface QontoStepIconProps extends StepIconProps {
  data: any; // Replace 'any' with the appropriate type if known
}

function QontoStepIcon({
  active,
  completed,
  className,
  onClick,
  data,
}: QontoStepIconProps) {
  const handleClick: React.MouseEventHandler<HTMLAnchorElement> = (event) => {
    if (onClick) {
      onClick(event as unknown as React.MouseEvent<HTMLDivElement, MouseEvent>);
    }
  };

  // const progressOnGoing = data?.checkpointstatus === 1 && data?.status === 1;
  const progressOnGoing = data?.status === 1; // Zomo-614

  return (
    <a className={className} onClick={handleClick}>
      <QontoStepIconRoot>
        {completed && (
          <Box
            sx={{
              width: '34px',
              height: '34px',
              borderRadius: '50%',
              backgroundColor: 'var(--progress-bar-color)',
              border: '3px solid var(--transparent)',
              position: 'relative', // Needed for absolute positioning of children
            }}
          >
            <DoneAllIcon
              sx={{
                position: 'absolute',
                top: '50%',
                left: '50%',
                transform: 'translate(-50%, -50%)',
                width: '18px',
                height: '18px',
                color: 'var(--card-background-color)',
              }}
            />
          </Box>
        )}
        {active && !completed && (
          <Box
            sx={{
              width: '34px',
              height: '34px',
              borderRadius: '50%',
              backgroundColor: 'var(--progress-bar-color)',
              border: '3px solid #FFFFFF',
              position: 'relative', // Needed for absolute positioning of children
            }}
          >
            <AssistantPhotoIcon
              sx={{
                position: 'absolute',
                top: '50%',
                left: '50%',
                transform: 'translate(-50%, -50%)',
                width: '18px',
                height: '18px',
                color: 'var(--card-background-color)',
              }}
            />
            <Image
              src={'/images/icons/man_celebration.gif'}
              alt='celebration'
              width={38}
              height={38}
              style={{
                position: 'absolute',
                top: '-53%',
                left: '50%',
                transform: 'translate(-50%, -50%)',
              }}
              unoptimized
            />
          </Box>
        )}
        {!active && !completed && (
          <Box
            sx={{
              width: '24px',
              height: '24px',
              borderRadius: '50%',
              border: progressOnGoing
                ? '3px solid #80808F'
                : '3px solid #FFCDD2',
              backgroundColor: progressOnGoing ? '#EDF2F7' : '#FFCDD2',
              position: 'relative', // Needed for absolute positioning of children
            }}
          >
            {progressOnGoing ? (
              <AccessTimeIcon
                sx={{
                  position: 'absolute',
                  top: '50%',
                  left: '50%',
                  transform: 'translate(-50%, -50%)',
                  width: '18px',
                  height: '18px',
                  color: '#80808F',
                }}
              />
            ) : (
              <DoNotDisturbOffIcon
                sx={{
                  position: 'absolute',
                  top: '50%',
                  left: '50%',
                  transform: 'translate(-50%, -50%)',
                  width: '18px',
                  height: '18px',
                  color: '#F44336',
                }}
              />
            )}
          </Box>
        )}
      </QontoStepIconRoot>
    </a>
  );
}

const CheckpointWiseCh = ({ data }: any) => {
  const { t } = useTranslation();
  const [activeStep, setActiveStep] = useState<any>('');
  const [height, setHeight] = useState('205px');

  useEffect(() => {
    const height =
      document.getElementById('checkpoint-step-challenge')?.clientHeight || 0;
    setHeight(`calc(100% - ${height + 94}px)`);
  }, []);

  useEffect(() => {
    const stepIndex: any = _map(
      data?.data?.checkpointinfo,
      (mdata: any) => mdata?.checkpointstatus === 1
    );
    setActiveStep(_filter(stepIndex, (x: any) => x === true).length - 1);
  }, [data?.data?.checkpointinfo]);

  const bothCheckPoints = [
    _find(data?.data?.checkpointinfo, { id: data?.data?.currentCheckPointId }),
    _find(data?.data?.checkpointinfo, {
      id: data?.data?.nextCheckPointId || 0,
    }),
  ].filter(Boolean); // removes undefined if not found

  return (
    <Fragment>
      <Stack
        sx={{
          width: '100%',
          height: '120px',
          justifyContent: 'flex-end',
          '&::-webkit-scrollbar': {
            height: '8px',
          },
        }}
        className={'overflow-x-auto'}
      >
        <Stepper
          alternativeLabel
          activeStep={activeStep}
          connector={<QontoConnector />}
        >
          {_map(data?.data?.checkpointinfo, (data, index) => {
            // const progressOnGoing = data?.checkpointstatus === 1 && data?.status === 1;
            const progressOnGoing = data?.status === 1; // Zomo-614
            return (
              <Step key={index}>
                <StepLabel
                  slots={{
                    stepIcon: (props) => (
                      <QontoStepIcon {...props} data={data} />
                    ),
                  }}
                  sx={{
                    '.MuiStepLabel-label': {
                      fontSize: '0.75rem',
                      lineHeight: 1.2,
                      whiteSpace: 'nowrap',
                    },
                  }}
                >
                  <Typography color={progressOnGoing ? 'inherti' : '#F44336'}>
                    {t(data?.name)}
                  </Typography>
                </StepLabel>
              </Step>
            );
          })}
        </Stepper>
      </Stack>

      <Grid container spacing={{ xs: 1.75, md: 3 }} mt={{ xs: 1.75, md: 3 }}>
        {_map(bothCheckPoints, (data: any, index: any) => {
          // const progressOnGoing = checkpointstatus === 1 && status === 1;
          // index === activeStep || index === activeStep + 1;
          const progressOnGoing = data?.status === 1; // Zomo-614

          return (
            <Grid key={`${activeStep}-${index}`} size={{ xs: 12, md: 6 }}>
              <Typography
                variant='h4'
                fontWeight='500'
                mb={{ xs: 1.75, md: 2 }}
              >
                {index === 0 ? t('Current Task') : t('Upcoming Task')}
              </Typography>
              <CardStyled
                mb={1}
                marginTop={4}
                boxShadow='none'
                radius='10'
                backgroundColor='var(--module-card-back-color)'
              >
                {
                  // index === 0 &&
                  progressOnGoing ? (
                    <Box>
                      <Typography
                        variant='caption'
                        color='var(--module-card-light-text-color)'
                        sx={{ mb: 1 }}
                        gutterBottom
                      >
                        {data?.name}
                      </Typography>
                      <Box
                        component='section'
                        sx={{
                          p: 2,
                          mb: { xs: 1.75, md: 2 },
                          borderRadius: 0,
                          backgroundColor: 'var(--card-background-color)',
                        }}
                      >
                        <MuiTypography variant='caption' gutterBottom>
                          {t('Checkpoint goal')}: {data?.value} {data?.type}
                        </MuiTypography>
                        <MuiTypography variant='caption' gutterBottom>
                          {t('Current')} {data?.type} : {data?.checkpointSteps}
                        </MuiTypography>
                      </Box>
                      <Box
                        component='section'
                        sx={{
                          p: 2,
                          pb: 2,
                          borderRadius: 0,
                          backgroundColor: 'var(--card-background-color)',
                        }}
                      >
                        <MuiTypography variant='caption' gutterBottom>
                          {t('Total day to achieve goal')}: {data?.end_date}
                        </MuiTypography>
                        <MuiTypography variant='caption' gutterBottom>
                          {t('Day remaining')}:{' '}
                          {data?.remainingDays && data?.remainingDays > 1
                            ? data?.remainingDays + ' ' + t('days')
                            : data?.remainingDays + ' ' + t('day')}
                        </MuiTypography>
                      </Box>
                    </Box>
                  ) : (
                    <Typography
                      variant='caption'
                      color={'#F44336'}
                      fontWeight={500}
                      sx={{ mb: 1 }}
                      gutterBottom
                    >
                      {t('You have been disqualified')}
                    </Typography>
                  )
                }
              </CardStyled>
            </Grid>
          );
        })}
      </Grid>
    </Fragment>
  );
};

export default CheckpointWiseCh;
