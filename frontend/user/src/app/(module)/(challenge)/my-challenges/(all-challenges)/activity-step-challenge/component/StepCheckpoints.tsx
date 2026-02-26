import Box from '@mui/material/Box';
import React, { Fragment, useEffect, useState } from 'react';
import _map from 'lodash/map';
import Stack from '@mui/material/Stack';
import Step from '@mui/material/Step';
import StepConnector from '@mui/material/StepConnector';
import { stepConnectorClasses } from '@mui/material/StepConnector';
import StepLabel from '@mui/material/StepLabel';
import Stepper from '@mui/material/Stepper';
import Table from '@mui/material/Table';
import TableBody from '@mui/material/TableBody';
import TableCell from '@mui/material/TableCell';
import TableRow from '@mui/material/TableRow';

import { useTranslation } from '@/contexts/LangContext';
import { Span } from '@/styles/common';
import DoneAllIcon from '@mui/icons-material/DoneAll';
import AccessTimeIcon from '@mui/icons-material/AccessTime';
import _findIndex from 'lodash/findIndex';
import AssistantPhotoIcon from '@mui/icons-material/AssistantPhoto';
import Typography from '@mui/material/Typography';
import styled from '@emotion/styled';
import ChipStyled from '@/components/Chip';
import CardStyled from '@/components/Card';
import Image from 'next/image';
import { StepIconProps } from '@mui/material/StepIcon';
import DoNotDisturbOffIcon from '@mui/icons-material/DoNotDisturbOff';
import _filter from 'lodash/filter';

const QontoConnector = styled(StepConnector)(({ theme }: any) => ({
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

const QontoStepIconRoot = styled('div')(({ theme }: any) => ({
  color: theme.palette.mode === 'dark' ? theme.palette.grey[700] : '#eaeaf0',
  display: 'flex',
  height: 22,
  alignItems: 'center',
}));

function QontoStepIcon({
  active,
  completed,
  className,
  onClick,
  data,
}: StepIconProps | any) {
  const handleClick: React.MouseEventHandler<HTMLAnchorElement> = (event) => {
    if (onClick) {
      onClick(event as unknown as React.MouseEvent<HTMLDivElement, MouseEvent>);
    }
  };

  // const progressOnGoing = data?.checkpointstatus === 1 && data?.status === 1;
  const progressOnGoing = data?.status === 1; // Linear issue 614

  return (
    <a className={className} onClick={handleClick}>
      <QontoStepIconRoot>
        {completed && (
          <Box
            sx={{
              width: '48px',
              height: '48px',
              borderRadius: '50%',
              backgroundColor: 'var(--progress-bar-color)',
              border: '3px solid var(--transparent)',
              position: 'relative',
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
              width: '48px',
              height: '48px',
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
                top: '-40%',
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

const TableRowStyled = styled(TableRow)({
  borderBottom: 'none !important',
});

const TableCellStyled = styled(TableCell)({
  padding: '10px 0px  !important',
  borderBottom: 'none !important',
});
const StepCheckpoints = ({ data }: any) => {
  const { t } = useTranslation();
  const [activeStep, setActiveStep] = useState<any>('');

  useEffect(() => {
    const stepIndex: any = _map(
      data?.data?.checkpointinfo,
      (mdata: any) => mdata?.checkpointstatus === 1
    );
    setActiveStep(_filter(stepIndex, (x: any) => x === true).length - 1);
  }, [data?.data?.checkpointinfo]);

  return (
    <div>
      <Stack
        sx={{ width: '100%', height: '50%', justifyContent: 'flex-end' }}
        className={'overflow-x-auto'}
        padding='50px 0 20px 0px !important'
      >
        <Stepper
          alternativeLabel
          activeStep={activeStep}
          connector={<QontoConnector />}
        >
          {_map(data?.data?.checkpointinfo, (data, index) => {
            // const progressOnGoing = data?.checkpointstatus === 1 && data?.status === 1;
            const progressOnGoing = data?.status === 1; // Linear issue 614
            return (
              <Step key={index}>
                <StepLabel
                  slots={{
                    stepIcon: (props) => (
                      <QontoStepIcon {...props} data={data} />
                    ),
                  }}
                >
                  <Typography
                    variant='caption'
                    fontWeight={500}
                    mt={2}
                    color={progressOnGoing ? 'inherti' : '#F44336'}
                  >
                    {t('Checkpoint')} {index + 1}
                  </Typography>
                </StepLabel>
              </Step>
            );
          })}
        </Stepper>
      </Stack>

      <CardStyled
        mb={'0'}
        boxShadow='none'
        pt={14}
        pb={14}
        backgroundColor={'var(--module-card-back-color)'}
      >
        <Table>
          <TableBody>
            {_map(
              data?.data?.checkpointinfo,
              (checkpointinfos: any, index: any) => {
                const stepsOrMiles =
                  checkpointinfos?.type === 'miles'
                    ? Math.round(checkpointinfos?.steps / 2112)
                    : checkpointinfos?.steps;

                const remainingStepsOrMiles =
                  checkpointinfos?.require_step >= checkpointinfos?.steps
                    ? checkpointinfos?.type === 'miles'
                      ? Math.round(
                          (checkpointinfos?.require_step -
                            checkpointinfos?.steps) /
                            2112
                        )
                      : checkpointinfos?.require_step - checkpointinfos?.steps
                    : checkpointinfos?.type === 'miles'
                    ? Math.round(
                        (checkpointinfos?.steps -
                          checkpointinfos?.require_step) /
                          2112
                      )
                    : checkpointinfos?.steps - checkpointinfos?.require_step;
                return (
                  <TableRowStyled key={index}>
                    <TableCellStyled
                      width={checkpointinfos?.status !== 0 ? '25%' : 'auto'}
                    >
                      <Typography fontWeight={500}>
                        {checkpointinfos?.name}
                      </Typography>
                    </TableCellStyled>
                    <TableCellStyled
                      width={checkpointinfos?.status !== 0 ? '25%' : 'auto'}
                    >
                      <Typography
                        variant='caption'
                        color='var(--module-card-light-text-color)'
                      >
                        {checkpointinfos?.start_date} to{' '}
                        {checkpointinfos?.end_date}
                      </Typography>
                    </TableCellStyled>

                    <TableCellStyled
                      width={checkpointinfos?.status !== 0 ? '25%' : 'auto'}
                    >
                      <Typography fontWeight={500} component={'span'}>
                        {checkpointinfos?.status !== 0 ? (
                          <Fragment>
                            {checkpointinfos?.status !== 0 ||
                            checkpointinfos?.completeddate === 0 ||
                            checkpointinfos?.completeddate === 1 ? (
                              stepsOrMiles?.toLocaleString()
                            ) : (
                              <ChipStyled
                                className='completed'
                                label='Qualified'
                                width={'88px'}
                              />
                            )}

                            {checkpointinfos?.status !== 0 ||
                            checkpointinfos?.completeddate === 0 ||
                            checkpointinfos?.completeddate === 1
                              ? checkpointinfos?.type === 'miles'
                                ? ' Miles Completed'
                                : ' Steps Completed'
                              : null}
                          </Fragment>
                        ) : (
                          <ChipStyled
                            label='Disqualified'
                            backgroundColor='#FFCDD2'
                            textColor='#F44336'
                          />
                        )}
                      </Typography>
                    </TableCellStyled>

                    {checkpointinfos?.status !== 0 ? (
                      <TableCellStyled width='25%'>
                        <Typography
                          fontWeight={500}
                          color='var(--module-card-light-text-color)'
                        >
                          <Fragment>
                            <Span color='var(--primary-button-background-color)'>
                              {remainingStepsOrMiles?.toLocaleString()}{' '}
                            </Span>
                            {checkpointinfos?.require_step >=
                            checkpointinfos?.steps
                              ? checkpointinfos?.type === 'miles'
                                ? t('More Miles To Checkpoint')
                                : t('More Steps To Checkpoint')
                              : checkpointinfos?.type === 'miles'
                              ? t('Miles Beyond The Checkpoint')
                              : t('Steps Beyond The Checkpoint')}
                          </Fragment>
                        </Typography>
                      </TableCellStyled>
                    ) : null}
                  </TableRowStyled>
                );
              }
            )}
          </TableBody>
        </Table>
      </CardStyled>
    </div>
  );
};

export default StepCheckpoints;
