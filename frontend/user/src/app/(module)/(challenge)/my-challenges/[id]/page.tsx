'use client';

import React, { useEffect, useState } from 'react';
import _find from 'lodash/find';

// Material-UI Components
import Skeleton from '@mui/material/Skeleton';
import Grid from '@mui/material/Grid';

// Common Components
import CardStyled from '@/components/Card';

// Utils
import { useApiQueries } from '@/api';
import { useServerToast } from '@/utils/serverError';

// Contexts
import useAuth from '@/contexts/useAuth';
import useLangTranslation from '@/contexts/useLangTranslation';

// Local Components
import A_FitnessChallenge from '../(all-challenges)/activity-fitness';
import A_FootballStepChallenge from '../(all-challenges)/activity-football-step';
import A_HydrateChallenge from '../(all-challenges)/activity-hydrate';
import A_MileChallenge from '../(all-challenges)/activity-mile-challenge';
import A_MoveMoreChallenge from '../(all-challenges)/move-more';
import A_OlympicsChallenge from '../(all-challenges)/activity-olympics';
import A_RandomActOfKindnessChallenge from '../(all-challenges)/random-acts-of-kindness';
import A_RelayRaceChallenge from '../(all-challenges)/relay-race';
import A_SleepChallenge from '../(all-challenges)/activity-sleep';
import A_StepChallenge from '../(all-challenges)/activity-step-challenge';
import A_TrekStepChallenge from '../(all-challenges)/activity-trek-step';
import B_BiomFootballLayoutCha from '../(all-challenges)/biometric-football-layout';
import B_BiomWeightProgressLayoutCha from '../(all-challenges)/biometric-weight-progress-layout';
import B_BiomWeightProgressWithoutTeamLayoutCha from '../(all-challenges)/biometric_weight-progress-withoutteam-layout';
import H_BingoLayoutChallenge from '../(all-challenges)/bingo-layout';
import H_HealthyHabitActivityLayoutCha from '../(all-challenges)/healthy-habit-activity-layout';
import H_HealthyHabitWeekDaysChallenge from '../(all-challenges)/healthy-habit-week-days';
import R_RecipeChallenge from '../(all-challenges)/recipe-challenge';
import { useParams, useRouter } from 'next/navigation';
import UserContainer from '@/components/Container/userContainer';
import { NoDataFoundSvg } from '@/images/common/comminSvgFile';
import _isEmpty from 'lodash/isEmpty';
import { NULL } from '@common/constants/defaults';
import IconButtonStyled from '@/components/IconButton';
import { BackSvg } from '@/images/module';
import { useTranslation } from '@/contexts/LangContext';

const ChallengeInDetail = () => {
  const { getListQuery } = useApiQueries();
  useLangTranslation({
    menu: ['Challenge', 'Trackers'],
    sub_menu: {
      Challenge: ['MyChallenges', 'Activity'],
      Trackers: ['Exercise'],
    },
  });

  const params = useParams<{
    id: string;
  }>();
  const Challengeid = params?.id ? parseInt(params?.id) : NULL;
  const { t } = useTranslation();
  const [teamidchat, setteamidchat] = useState<any>(0);
  const [checkapiLoading, setCheckapiLoading] = useState(true);
  const [companyidchat, setcompanyidchat] = useState(0);
  const [loading, setLoading] = useState(false);
  const serverErrorToast = useServerToast();
  const { user } = useAuth();
  const router = useRouter();
  const [myChallengeList, setMyChallengeList] = useState<any>([]);
  const [mainPageLoading, setMainPageLoading] = useState(false);
  const [NotJoinChallenge, setNotJoinChallenge] = useState(false);
  const [nodata, setNodata] = useState(false);

  const MyAllChallengeList = async (challenge_id: any = Challengeid) => {
    setLoading(true);
    setCheckapiLoading(true);
    try {
      const response = await getListQuery(
        '/challenge/schedule-challenge/my-challenge',
        {
          user_id: user?.id,
          org_id: user?.org_id,
          challenge_id: Challengeid,
        }
      );
      if (response?.data?.success === 1) {
        if (
          response?.data?.message == 'Sorry! you are not join this challenge' ||
          response?.data?.data?.[0]?.error ==
            'Sorry! you are not join this challenge'
        ) {
          setCheckapiLoading(false);
          setLoading(false);
          setMainPageLoading(false);
          setNotJoinChallenge(true);
          return null;
        }
        setMyChallengeList(response?.data?.data);
        setCheckapiLoading(false);
        setLoading(false);
        setMainPageLoading(false);
      } else {
        setNodata(true);
      }
    } catch (error) {
      setLoading(false);
      setNodata(true);
      setCheckapiLoading(false);
      setMainPageLoading(false);
      return serverErrorToast(error);
    }
  };

  useEffect(() => {
    setMainPageLoading(true);
    MyAllChallengeList(Challengeid);
  }, [Challengeid]);

  const data: any = _find(
    myChallengeList,
    (item: any) => item?.challengeDetails?.challenge_id == Challengeid
  );

  useEffect(() => {
    checkapiLoading
      ? null
      : myChallengeList?.[0]?.challengeDetails?.challenge_id === Challengeid
      ? ''
      : router.push(`/join-challenges`);
  }, []);

  const rank_type = data?.sc?.rank_type;

  useEffect(() => {
    if (data?.sc?.team === 1) {
      setteamidchat(1);
    } else {
      return setcompanyidchat(1);
    }
  }, [data?.teamidchat, setteamidchat]);

  const ChallengeType =
    data?.ch?.challenge_type === 'A' ? (
      data?.ch?.bio_challenge_type === 'Olympics' ? (
        <A_OlympicsChallenge
          data={data}
          refreshList={MyAllChallengeList}
          type={''}
        />
      ) : data?.ch?.bio_challenge_type == 'Fitness' ? (
        <A_FitnessChallenge
          data={data}
          refreshList={MyAllChallengeList}
          type={''}
        />
      ) : data?.ch?.bio_challenge_type == 'Hydrate' ? ( // penidng
        <A_HydrateChallenge
          data={data}
          teamidchat={teamidchat}
          refreshList={MyAllChallengeList}
          type={'Oz'}
        />
      ) : data?.ch?.bio_challenge_type == 'Sleep_Tracking' ? ( // penidng
        <A_SleepChallenge
          data={data}
          teamidchat={teamidchat}
          refreshList={MyAllChallengeList}
          type={'hr'}
        />
      ) : data?.ch?.bio_challenge_type == 'Trek_step' ? ( // penidng
        <A_TrekStepChallenge
          data={data}
          teamidchat={teamidchat}
          companyidchat={companyidchat}
          refreshList={MyAllChallengeList}
          type={'steps'}
        />
      ) : data?.ch?.bio_challenge_type == 'Relay_race' ? ( // penidng
        <A_RelayRaceChallenge
          data={data}
          teamidchat={teamidchat}
          companyidchat={companyidchat}
          type={''}
          refreshChallenge={MyAllChallengeList}
          refreshList={MyAllChallengeList}
        />
      ) : data?.ch?.bio_challenge_type == 'Football_step' ? ( // penidng
        <A_FootballStepChallenge
          data={data}
          type={'step'}
          refreshList={MyAllChallengeList}
        />
      ) : data?.ch?.bio_challenge_type == 'Move_more' ? ( // penidng
        <A_MoveMoreChallenge
          data={data}
          teamidchat={teamidchat}
          refreshList={() => MyAllChallengeList(Challengeid)}
          type={''}
        />
      ) : data?.ch?.bio_challenge_type == 'Mile_layout' ? ( // penidng
        <A_MileChallenge
          data={data}
          refreshList={MyAllChallengeList}
          type={rank_type === 'average_steps' ? 'Avg. Miles' : 'Miles'}
        />
      ) : data?.ch?.bio_challenge_type == '' ? ( // penidng
        <A_StepChallenge
          data={data}
          teamidchat={teamidchat}
          type={rank_type === 'average_steps' ? 'Avg. Steps' : 'Steps'}
          refreshList={MyAllChallengeList}
        />
      ) : (
        data?.ch?.bio_challenge_type == 'Random_Acts_of_Kindness' && ( // penidng
          <A_RandomActOfKindnessChallenge
            data={data}
            refreshList={MyAllChallengeList}
            type={''}
          />
        )
      )
    ) : data?.ch?.challenge_type === 'B' ? (
      data?.ch?.bio_challenge_type == 'Football' ? ( // penidng
        <B_BiomFootballLayoutCha
          data={data}
          type={'step'}
          refreshChallengeData={MyAllChallengeList}
        />
      ) : data?.ch?.bio_challenge_type == 'Weight_progress' ? ( // penidng
        <B_BiomWeightProgressLayoutCha
          data={data}
          type={''}
          refreshChallenge={MyAllChallengeList}
        />
      ) : (
        data?.ch?.bio_challenge_type == 'Weight_progress_withoutTeam' && ( // penidng
          <B_BiomWeightProgressWithoutTeamLayoutCha
            data={data}
            type={''}
            refreshChallengeData={MyAllChallengeList}
          />
        )
      )
    ) : data?.ch?.challenge_type === 'H' ? (
      data?.ch?.bio_challenge_type === 'Bingo_layout' ? ( // penidng
        <H_BingoLayoutChallenge data={data} refreshList={MyAllChallengeList} />
      ) : data?.ch?.bio_challenge_type == 'Healthy_habit_activity_layout' ? ( // penidng
        <H_HealthyHabitActivityLayoutCha
          data={data}
          refreshActList={MyAllChallengeList}
        />
      ) : (
        data?.ch?.bio_challenge_type == '' && ( // penidng
          <H_HealthyHabitWeekDaysChallenge
            data={data}
            type={''}
            refreshList={MyAllChallengeList}
          />
        )
      )
    ) : (
      data?.ch?.challenge_type == 'R' && (
        <R_RecipeChallenge
          data={data}
          type={''}
          refreshList={MyAllChallengeList}
        />
      )
    );

  return (
    <UserContainer pageTitle={'My Challenge'} plugin={'Challenge'}>
      {mainPageLoading ? (
        <div>
          <CardStyled ModelTitle={'Challenge'}>
            <Grid container spacing={2} alignItems='center'>
              <Grid size={{ xs: 1 }}>
                <Skeleton
                  variant='circular'
                  width={100}
                  height={100}
                  sx={{ bgcolor: 'var(--skeletan-color)' }}
                />
              </Grid>
              <Grid size={{ xs: 9 }}>
                <Skeleton
                  variant='rounded'
                  width={'100%'}
                  height={50}
                  sx={{ bgcolor: 'var(--skeletan-color)' }}
                />
              </Grid>
              <Grid size={{ xs: 2 }}>
                <Skeleton
                  variant='rounded'
                  width={'100%'}
                  height={50}
                  sx={{ bgcolor: 'var(--skeletan-color)' }}
                />
              </Grid>
            </Grid>
          </CardStyled>
          <CardStyled>
            <Grid container spacing={2}>
              <Grid size={{ xs: 12 }}>
                <Skeleton
                  variant='rounded'
                  width='100%'
                  height={500}
                  sx={{ bgcolor: 'var(--skeletan-color)' }}
                />
              </Grid>
            </Grid>
          </CardStyled>
        </div>
      ) : myChallengeList?.length === 0 ||
        Challengeid === undefined ||
        !Challengeid ? (
        <div>
          <CardStyled
            // ModelTitle='Challenge'
            ModelTitle={
              <Grid container spacing={2} justifyContent={'space-between'}>
                <Grid>
                  <IconButtonStyled
                    onClick={() => {
                      router.back();
                    }}
                  >
                    <BackSvg fillColor='var(--icon-opacity)' />
                  </IconButtonStyled>{' '}
                  {t('Challenge')}
                </Grid>
              </Grid>
            }
          >
            <Grid container spacing={2} marginTop={1}>
              <Grid size={{ xs: 12 }}>
                <Grid
                  container
                  flexDirection='column'
                  alignContent='center'
                  mt={10}
                >
                  {NotJoinChallenge ? (
                    <NoDataFoundSvg line1='No Challenges' line2='Joined' />
                  ) : (_isEmpty(myChallengeList) && nodata) || !Challengeid ? (
                    <NoDataFoundSvg line1='Something' line2='Went Wrong' />
                  ) : (
                    ''
                  )}
                </Grid>
              </Grid>
            </Grid>
          </CardStyled>
        </div>
      ) : (
        <div>{ChallengeType}</div>
      )}
    </UserContainer>
  );
};

export default ChallengeInDetail;
