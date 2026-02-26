// Libraries
import { Fragment, useState } from 'react';
import _map from 'lodash/map';

// Material-UI Components
import Box from '@mui/material/Box';
import Button from '@mui/material/Button';
import Divider from '@mui/material/Divider';
import Stack from '@mui/material/Stack';

// Common Components
import ButtonStyled from '@/components/Button';
import CardStyled from '@/components/Card';
import ChipStyled from '@/components/Chip';
import ModalStyled from '@/components/Modal';
import ProgressBar from '@/components/ProgressBar';
import RadioButton from '@/components/RadioButton/RadioButton';

// Styles
import { Span } from '@/styles/common';

// Utils
import { BUTTON_VARIANT_TYPE, UNDEFINED } from '@common/constants/defaults';
import { useErrorToast, useServerToast } from '@/utils/serverError';
import { useApiQueries } from '@/api';
import useAuth from '@/contexts/useAuth';
import Typography from '@mui/material/Typography';
import { useTranslation } from '@/contexts/LangContext';
import { getSingularPluralLabel } from '@common/helpers/defaults';

const HealthyHabitActivities = ({ data, mainData, refreshActList }: any) => {
  const { addUpdateQuery } = useApiQueries();
  const { t } = useTranslation();
  const [modalOpen, setModalOpen] = useState(false);
  const [completedmodalOpen, setCompletedmodalOpen] = useState(false);
  const [selectedActivityIndex, setSelectedActivityIndex] = useState<
    number | null | any
  >(null);
  const [selectedActivityData, setSelectedActivityData] = useState<any | null>(
    null
  );
  const serverErrorToast = useServerToast();
  const [loading, setLoading] = useState(false);
  const successToast = useErrorToast('success');
  const errorToast = useErrorToast('error');
  const [popupMsg, setpopupMsg] = useState('');
  const { user } = useAuth();
  const fieldDisable = mainData?.challengeDetails?.challengeStatus !== 1;
  const isPointsGoal = mainData?.sc?.tr_totalgoaltype === 'points';
  const handleRadioButtonClick = (activity: any) => {
    const miles =
      activity?.today_remain === UNDEFINED ? 0 : activity?.today_remain;
    const frequency =
      activity?.frequency === UNDEFINED ? 0 : activity?.frequency;
    if (miles === 0) {
      const frequencyMessages: any = {
        0: t(
          'Great job completing this task! However it looks like you have reached the maximum amount for this activity for today. Please try again tomorrow. Thanks.'
        ),
        1: t(
          'Great job completing this task! However it looks like you have reached the maximum amount for this activity for this week. Please try again next week. Thanks.'
        ),
        2: t(
          'Great job completing this task! However it looks like you have reached the maximum amount for this activity for this month. Please try again next month. Thanks.'
        ),
        3: t(
          'Great job completing this task! However it looks like you have reached the maximum amount for this activity for this year. Please try again next year. Thanks.'
        ),
      };
      const message = frequencyMessages[frequency];
      setpopupMsg(message);
      setCompletedmodalOpen(true);
      setModalOpen(false);
    } else {
      setSelectedActivityIndex(activity?.id);
      setSelectedActivityData(activity);
      setModalOpen(true);
    }
  };

  const handleModalClose = () => {
    setModalOpen(false);
    setSelectedActivityIndex(null);
    setCompletedmodalOpen(false);
  };

  const handleComplete = async () => {
    if (selectedActivityIndex !== null) {
      try {
        setLoading(true);
        const activityCompleteResp: any = await addUpdateQuery(
          '/challenge/schedule-challenge/add-activity',
          {
            act_id: selectedActivityData?.id,
            challenge_id: selectedActivityData?.schedule_id,
            miles: selectedActivityData?.amax,
            action: 'add',
            user_id: user?.id,
            org_id: user?.org_id,
          }
        );
        if (activityCompleteResp?.data?.success === 1) {
          const updatedActivities = selectedActivityData;
          updatedActivities.label = 'Complete';
          refreshActList();
          setLoading(false);
        } else errorToast(activityCompleteResp?.data?.message);
      } catch (error) {
        serverErrorToast(error);
        setLoading(false);
        return;
      }
    } else {
      errorToast(t('Please select an activity to complete'));
    }

    handleModalClose();
  };

  const handleCancel = () => {
    handleModalClose();
  };

  const ProgressCard = () => {
    const isComplete = data?.progressData >= data?.EarnTotalProgress;
    return (
      <CardStyled>
        <Stack direction='row' justifyContent='space-between' mb={1}>
          <Typography variant='h3' fontWeight={500} color='var(--theme-color)'>
            {t('My Progress')}
          </Typography>
          <ChipStyled
            label={
              data?.progress === 0
                ? 'Incomplete'
                : data?.progress >= 100
                ? 'Complete'
                : 'Incomplete'
            }
          />
        </Stack>
        <ProgressBar
          progress={data?.progress}
          bottomLeftText={(() => {
            if (!isComplete) {
              if (data?.progress > 0 || data?.total_complete === 0) {
                return getSingularPluralLabel(
                  data?.progressData,
                  isPointsGoal ? t('Points Completed') : t('Miles Completed'),
                  isPointsGoal ? t('Point') : t('Mile'),
                  true
                );
              } else {
                return getSingularPluralLabel(
                  data?.EarnTotalProgress,
                  isPointsGoal ? t('Points Required') : t('Miles Required'),
                  isPointsGoal ? t('Point Required') : t('Mile Required'),
                  true
                );
              }
            }
          })()}
          bottomRightText={
            <Fragment>
              <Typography
                component={'span'}
                variant='body2'
                fontWeight={500}
                color='var(--theme-color)'
                mr={0.5}
              >
                {data?.EarnTotalProgress}
              </Typography>
              {getSingularPluralLabel(
                data?.EarnTotalProgress,
                isPointsGoal ? t('Points Required') : t('Miles Required'),
                isPointsGoal ? t('Point Required') : t('Mile Required'),
                false
              )}
            </Fragment>
          }
          brWeight={400}
          brSize={'1rem'}
          blWeight={400}
          blSize={'1rem'}
          height='12px'
        />
      </CardStyled>
    );
  };

  return (
    <Fragment>
      <ModalStyled
        open={completedmodalOpen}
        handleClose={handleModalClose}
        width='50vw'
        minWidth='50vw'
      >
        <Box textAlign='center'>
          <Typography variant='h3' fontWeight={500} mb={3}>
            {popupMsg}
          </Typography>

          <ButtonStyled
            text='Okay'
            height={30}
            variant={BUTTON_VARIANT_TYPE.CONTAINED}
            backgroundColor='var(--error-text-color)'
            textColor='var(--white-color)'
            borderColor='var(--error-text-color)'
            onClick={() => {
              setCompletedmodalOpen(false);
            }}
          />
        </Box>
      </ModalStyled>
      <ModalStyled
        open={modalOpen}
        handleClose={handleModalClose}
        width='50vw'
        minWidth='50vw'
      >
        <Fragment>
          <Typography variant='h3' fontWeight={500} textAlign='center'>
            {t('I Agree That I Completed This Activity')}.
          </Typography>
          <Stack
            direction='row'
            spacing={2}
            mt={2}
            justifyContent='center'
            gap={1.5}
          >
            <ButtonStyled
              text='Yes'
              height={30}
              backgroundColor='var(--error-text-color)'
              textColor='var(--white-color)'
              borderColor='var(--error-text-color)'
              variant={BUTTON_VARIANT_TYPE.CONTAINED}
              onClick={handleComplete}
              loading={loading}
            />
            <ButtonStyled
              text='No'
              height={30}
              variant={BUTTON_VARIANT_TYPE.CONTAINED}
              backgroundColor='#d9d9d9'
              borderColor='#d9d9d9'
              textColor='var(--white-color)'
              onClick={handleCancel}
            />
          </Stack>
        </Fragment>
      </ModalStyled>
      {mainData?.sc?.bingo_self !== 0 && <ProgressCard />}
      {mainData?.sc?.bingo_self == 0 &&
        mainData?.sc?.tr_totalgoaltype === 'points' && <ProgressCard />}
      <CardStyled IncardTitle='My Activities'>
        <Box sx={{ marginTop: '24px' }}>
          {_map(data?.Challengehealthactivities, (activity, index) => {
            return (
              <Fragment key={index}>
                <Box>
                  <Stack
                    direction='row'
                    justifyContent='space-between'
                    alignItems={'center'}
                    mb={1}
                  >
                    <Stack direction='row' alignItems='center' spacing={1}>
                      {activity.complete !== 1 &&
                        activity?.label !== 'Complete' &&
                        mainData?.sc?.bingo_self === 1 && (
                          <RadioButton
                            disabled={fieldDisable}
                            checked={selectedActivityIndex === activity?.id}
                            onClick={() => handleRadioButtonClick(activity)}
                          />
                        )}
                      <Typography variant='body2' fontWeight={500}>
                        {activity.name}
                        <Typography
                          component={'span'}
                          variant='body1'
                          fontWeight={400}
                          ml={{ xs: 1, md: 1.75 }}
                        >
                          {activity.complete_date}
                        </Typography>
                      </Typography>
                    </Stack>

                    <ChipStyled
                      label={
                        activity.complete === 1 ? 'Complete' : 'Incomplete'
                      }
                      height={'fit-content'}
                      pt={5}
                      pb={5}
                    />
                  </Stack>

                  <ProgressBar
                    progress={
                      activity?.complete === 1 ? 100 : activity?.acprogress || 0
                    }
                    bottomLeftText={
                      activity?.complete === 1 ||
                      activity?.label === 'Complete' ? null : (
                        <Fragment>
                          <Typography
                            component={'span'}
                            variant='body2'
                            fontWeight={600}
                            color='var(--theme-color)'
                            mr={0.5}
                          >
                            {activity?.Miles || 0}
                          </Typography>
                          {activity?.Miles
                            ? activity?.atype === 1
                              ? t('Points Completed')
                              : t('Miles Completed')
                            : activity?.atype === 1
                            ? t('Point')
                            : t('Mile')}
                        </Fragment>
                      )
                    }
                    bottomRightText={
                      <Fragment>
                        <Typography
                          component={'span'}
                          variant='body2'
                          fontWeight={600}
                          color='var(--theme-color)'
                          mr={0.5}
                        >
                          {activity?.amax}
                        </Typography>
                        {getSingularPluralLabel(
                          activity?.amax,
                          activity?.atype === 1
                            ? t('Points Max')
                            : t('Miles Max'),
                          activity?.atype === 1 ? t('Point Max') : t('Mile Max')
                        )}
                      </Fragment>
                    }
                    brWeight={400}
                    brSize={'1rem'}
                    blWeight={400}
                    blSize={'1rem'}
                    height='12px'
                  />
                </Box>
                <Divider
                  sx={{
                    borderColor: 'var(--light-text-color)',
                    margin: '24px 0',
                  }}
                />
              </Fragment>
            );
          })}
        </Box>
      </CardStyled>
    </Fragment>
  );
};

export default HealthyHabitActivities;
