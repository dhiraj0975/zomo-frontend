'use client';

import { Fragment, useState } from 'react';
import CardStyled from '@/components/Card';
import ViewMore from '@/components/ViewMore';
import Grid from '@mui/material/Grid';
import Stack from '@mui/material/Stack';
import Box from '@mui/material/Box';
import Button from '@/components/Button';
import { BUTTON_TYPE } from '@common/constants/defaults';
import { useRouter } from 'next/navigation';
import { useApiQueries } from '@/api';
import useAuth from '@/contexts/useAuth';
import { useErrorToast, useServerToast } from '@/utils/serverError';
import DeleteConfirmationModal from '@/components/Modal/DeleteConfirmation';
import Typography from '@mui/material/Typography';

import { dispatch } from '@/redux/store';
import { fetchJoinChallengeList } from '@/redux/slices/userSlices/joinChallengeSlice';
import {
  fetchMyChallengeList,
  myAllChallengesList,
} from '@/redux/slices/userSlices/myChallengeSlice';
import EventIcon from '@mui/icons-material/Event';
import _find from 'lodash/find';
import { leaderBoardAsked } from '@common/helpers/defaults';
import FallBackImg from '@/components/FallBackImage/FallBackImg';
import IconButtonStyled from '@/components/IconButton';
import { BackSvg } from '@/images/module';
import _isEmpty from 'lodash/isEmpty';
import Alert from '@mui/material/Alert';
import useMediaQuery from '@mui/material/useMediaQuery';
import { useTranslation } from '@/contexts/LangContext';
const style = {
  width: '100%',
  height: '100%',
  marginBottom: '20px',
  padding: '4px 16px',
  fontSize: '16px',
};
const ChallengesHeader = ({ data }: any) => {
  const { getListQuery } = useApiQueries();
  const { t } = useTranslation();
  const router = useRouter();
  const [loading, setLoading] = useState(false);
  const successToast = useErrorToast('success');
  const { user } = useAuth();
  const serverErrorToast = useServerToast();
  const [open, setOpen] = useState(false);
  const isTablet = useMediaQuery((theme) => theme.breakpoints.down('md'));
  const isMobile = useMediaQuery((theme) => theme.breakpoints.down('sm'));

  const showAlert = data?.challengeDetails?.challengeStatus === 3;
  const showWarning = data?.challengeDetails?.challengeStatus === 2;

  const cancelRegistration = async () => {
    try {
      setLoading(true);
      const response = await getListQuery(
        'challenge/schedule-challenge/unenroll_challenge',
        {
          id: data?.id,
          ctype: data?.ch?.challenge_type,
          bctype: data?.ch?.bio_challenge_type,
          schedule_id: data?.sc?.id,
        }
      );
      if (response?.data?.success === 1) {
        dispatch(
          fetchMyChallengeList(getListQuery, {
            user_id: user?.id,
            org_id: user?.org_id,
          })
        );
        dispatch(
          fetchJoinChallengeList(getListQuery, {
            user_id: user?.id,
            org_id: user?.org_id,
            status: 1,
          })
        );
        dispatch(
          myAllChallengesList(getListQuery, {
            user_id: user?.id,
            org_id: user?.org_id,
          })
        );
        leaderBoardAsked(data, true);
        router.push('/join-challenges');
        setLoading(false);
        successToast(response?.data?.message);
      }
    } catch (error) {
      setLoading(false);
      return serverErrorToast(error);
    }
  };

  const confirmAlert = () => {
    setOpen(true);
  };

  return (
    <Fragment>
      <DeleteConfirmationModal
        openModal={open}
        loading={loading}
        toggle={() => setOpen(!open)}
        title='Cancel Registration'
        buttonName='OK'
        content='Are you sure that you want to cancel your registration for this challenge?'
        deleteRecord={() => cancelRegistration()}
      />
      <CardStyled
        ModelTitle={
          <Fragment>
            <IconButtonStyled
              onClick={() => {
                router.push('/join-challenges/');
              }}
            >
              <BackSvg fillColor='var(--icon-opacity)' />
            </IconButtonStyled>
            {t('Challenge')}
          </Fragment>
        }
      >
        <Grid container spacing={3}>
          <Grid size={{ xs: 12, sm: 8, md: 9 }}>
            <Stack direction={{ xs: 'row' }} gap={3} textAlign={{ xs: 'left' }}>
              <Box>
                <FallBackImg
                  src={data?.challengeDetails?.custom_logo}
                  alt='Challenge Logo'
                  height={100}
                  width={100}
                  objectFit='cover'
                  fallbackSrcSize={{
                    height: 100,
                    width: 100,
                  }}
                  quality={100}
                  className='image-border-radius-50'
                  style={{
                    objectFit: 'cover',
                  }}
                />
              </Box>
              <Box>
                <Typography variant='h3' fontWeight={500} mb={1.3} mt={2}>
                  {data?.challengeDetails?.customname}
                </Typography>
                <ViewMore
                  description={data?.challengeDetails?.customdesc}
                  title={data?.challengeDetails?.customname}
                  maxChar={isTablet || isMobile ? 20 : 270}
                  withLins={true}
                />
                {data?.challengeDetails?.sdate &&
                  data?.challengeDetails?.edate && (
                    <Stack
                      alignItems='center'
                      direction='row'
                      gap={1}
                      marginTop={1}
                    >
                      <EventIcon
                        sx={{
                          color: 'var(--light-color)',
                          fontSize: '1.125rem',
                        }}
                      />

                      <Typography
                        color='var(--light-color)'
                        fontWeight={400}
                        fontSize='0.875rem'
                      >
                        {data?.challengeDetails?.Tsdate} -{' '}
                        {data?.challengeDetails?.Tedate}
                      </Typography>
                    </Stack>
                  )}
              </Box>
            </Stack>
          </Grid>
          <Grid
            size={{ xs: 12, sm: 4, md: 3 }}
            textAlign={{ xs: 'center', md: 'right' }}
            display='flex'
            justifyContent={{ xs: 'center', sm: 'flex-end' }}
          >
            {data?.data?.myTeamDetails?.created_by !== user?.id && (
              <Button
                type={BUTTON_TYPE.SUBMIT}
                loading={loading}
                text='Cancel Registration'
                onClick={() => confirmAlert()}
                backgroundColor='var(--disable-button-color)'
                borderColor='var(--disable-button-color)'
                width={!isMobile ? '169px' : '100%'}
              />
            )}
          </Grid>
        </Grid>
      </CardStyled>
      {showAlert && (
        <Alert
          severity='error'
          style={style}
          className='challenge-end-alert'
          id='challenge-end-alert'
        >
          {t('Your challenge has been ended')}.
        </Alert>
      )}
      {showWarning && (
        <Alert severity='warning' style={style}>
          {data?.challengeDetails?.xdayremain_message}
        </Alert>
      )}
    </Fragment>
  );
};

export default ChallengesHeader;
