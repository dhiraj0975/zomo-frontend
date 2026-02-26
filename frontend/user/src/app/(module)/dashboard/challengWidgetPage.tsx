'use client';

import useAuth from '@/contexts/useAuth';
import { fetchMyChallengeWidgetsList } from '@/redux/slices/userSlices/myChallengeSlice';
import { dispatch, RootState, useSelector } from '@/redux/store';
import { Fragment, useEffect, useState } from 'react';
import _isEmpty from 'lodash/isEmpty';
import _map from 'lodash/map';
import Skeleton from '@mui/material/Skeleton';
import Grid from '@mui/material/Grid';
import useMediaQuery from '@mui/material/useMediaQuery';
import _find from 'lodash/find';
import _forEach from 'lodash/forEach';
import FitnessChallenge from './widgets/Challenge/FitnessChallenge/FitnessChallenge';
import FootballStep from './widgets/Challenge/Football Step Normal/FootballStep';
import HealthyHabitActivityCh from './widgets/Challenge/HealthyHabitActivityCh/HealthyHabitActivityCh';
import HealthyHabitWeekLayoutCh from './widgets/Challenge/HealthyHabitWeekLayoutCh/HealthyHabitWeekLayoutCh';
import HydrateChallenge from './widgets/Challenge/HydrateChallenge/HydrateChallenge';
import MoveMoreChWeekly from './widgets/Challenge/MoveMoreChWeekly.tsx/MoveMoreChWeekly';
import OlympicChallenge from './widgets/Challenge/OlympicChallenge/OlympicChallenge';
import RandomActofKindness from './widgets/Challenge/RandomActofKindness/RandomActofKindness';
import StepChallenge from './widgets/Challenge/StepChallenge/StepChallenge';
import TrekLayoutNormal from './widgets/Challenge/TrekLayoutNormal/TrekLayoutNormal';
import VirtualRelayRace from './widgets/Challenge/VirtualRelayRace/VirtualRelayRace';
import WeightChallenge from './widgets/Challenge/Weight Challenge/WeightChallenge';
import SleepChallenge from './widgets/Challenge/SleepChallenge/SleepChallenge';
import MilesChallenge from './widgets/Challenge/MilesChallenge/MilesChallenge';
import BingoChallenge from './widgets/Challenge/BingoChallenge/BingoChallenge';
import RecipeChallenge from './widgets/Challenge/RecipeChallenge/RecipeChallenge';
import { useServerToast } from '@/utils/serverError';
import BiometricFootballStep from './widgets/Challenge/BiometricFootballStep/BiometricFootballStep';
import { useApiQueries } from '@/api';
import useLangTranslation from '@/contexts/useLangTranslation';

const ChallengWidgetPage = ({ myChallengeIds }: any) => {
  const { getListQuery } = useApiQueries();
  const { user } = useAuth();
  const [loading, setLoading] = useState(false);
  const serverErrorToast = useServerToast();
  const {
    myChallengeWidgetsData,
    myChallengeWidgetsLoading,
    myChallengeLoading,
  } = useSelector((state: RootState) => state.myChallenge);
  useLangTranslation({
    menu: ['Challenge'],
    sub_menu: {
      Challenge: ['MyChallenges', 'Activity'],
    },
  });
  const isMobile = useMediaQuery((theme) => theme.breakpoints.down('md'));

  const fetchData = async () => {
    const results: any = [];
    for (const item of myChallengeIds) {
      try {
        setLoading(true);
        const response = await dispatch(
          fetchMyChallengeWidgetsList(getListQuery, {
            challenge_id: item,
            user_id: user?.id,
            org_id: user?.org_id,
            show_type: 2,
          })
        );
        results.push(response?.challengeDetails);
        setLoading(false);
      } catch (error) {
        setLoading(false);
        return serverErrorToast(error);
      }
    }
  };

  useEffect(() => {
    if (_isEmpty(myChallengeWidgetsData)) {
      fetchData();
    }
  }, [myChallengeWidgetsData]);

  const ChallengeComponents: any = {
    A: {
      Olympics: { Component: OlympicChallenge, grid: 4 }, // done
      Fitness: { Component: FitnessChallenge, grid: 6 }, // done
      Hydrate: { Component: HydrateChallenge, grid: 4 }, // done
      Sleep_Tracking: { Component: SleepChallenge, grid: 4 }, // done
      Trek_step: { Component: TrekLayoutNormal, grid: 4 }, // done
      Relay_race: { Component: VirtualRelayRace, grid: 6 }, // figma Design pending
      Football_step: { Component: FootballStep, grid: 4 }, // done
      Move_more: { Component: MoveMoreChWeekly, grid: 4 }, // done
      Mile_layout: { Component: MilesChallenge, grid: 6 }, // done
      Random_Acts_of_Kindness: { Component: RandomActofKindness, grid: 6 }, // done
      '': { Component: StepChallenge, grid: 6 }, // done
    },
    B: {
      Football: { Component: BiometricFootballStep, grid: 6 }, // done
      Weight_progress: { Component: WeightChallenge, grid: 6 }, // done ( need design modification )
      Weight_progress_withoutTeam: { Component: WeightChallenge, grid: 6 }, // done ( need design modification )
    },
    H: {
      Bingo_layout: { Component: BingoChallenge, grid: 6 }, // done
      Healthy_habit_activity_layout: {
        Component: HealthyHabitActivityCh, // done
        grid: 4,
      },
      '': { Component: HealthyHabitWeekLayoutCh, grid: 4 }, // done
    },
    R: {
      '': { Component: RecipeChallenge, grid: 4 }, // done
    },
  };

  const adjustGrid = (items: any[]) => {
    const leftGrid: any = [];
    const rightGrid: any = [];

    _forEach(items, (item, index) => {
      if (index % 2 === 0) {
        leftGrid.push(item);
      } else {
        rightGrid.push(item);
      }
    });

    const renderCards = (grids: any[]) => {
      return _map(grids, (item: any, index: number) => {
        const { challenge_type, bio_challenge_type } =
          item?.challengeDetails[0]?.ch || {};
        const challengeData =
          ChallengeComponents[challenge_type]?.[bio_challenge_type];
        if (!challengeData) return null;

        const { Component, grid } = challengeData;

        return Component ? (
          <Component
            gridHave={grid}
            data={item?.challengeDetails[0]}
            key={index}
          />
        ) : null;
      });
    };

    return (
      <Fragment>
        {isMobile ? (
          <Grid size={{ xs: 12, sm: 12, md: 6 }}>{renderCards(items)}</Grid>
        ) : (
          <Fragment>
            <Grid size={{ xs: 12, sm: 12, md: 6 }}>
              {renderCards(leftGrid)}
            </Grid>
            <Grid size={{ xs: 12, sm: 12, md: 6 }}>
              {renderCards(rightGrid)}
            </Grid>
          </Fragment>
        )}
      </Fragment>
    );
  };

  return loading || myChallengeWidgetsLoading || myChallengeLoading ? (
    <Grid container spacing={3} mb={3}>
      {_map(new Array(4), (item: any, index: number) => (
        <Grid key={index} size={{ xs: 12, sm: 12, md: 6 }}>
          <Skeleton
            variant='rectangular'
            height={360}
            sx={{ borderRadius: '20px ' }}
          />
        </Grid>
      ))}
    </Grid>
  ) : (
    <Grid container spacing={{ xs: 0, md: 3 }}>
      {adjustGrid(myChallengeWidgetsData)}
    </Grid>
  );
};

export default ChallengWidgetPage;
