'use client';
// Libraries
import React, { Fragment, useState } from 'react';
import _map from 'lodash/map';

// Material-UI Components
import Grid from '@mui/material/Grid';

// Local Components
import ChallengesHeader from '../../components/ChallengesHeader';
import RandomActTeamProgress from './RandomActTeamProgress';
import RandomActUserProgress from './RandomActUserProgress';
import RandomActleaderboard from './RandomActleaderboard';
import RandomProgressAndForm from './RandomProgressAndForm';
import TokenHistory from './TokenHistory';
import { useApiQueries } from '@/api';
import { UNDEFINED } from '@common/constants/defaults';
import { useErrorToast, useServerToast } from '@/utils/serverError';
import useAuth from '@/contexts/useAuth';
import { Form } from 'formik';

const A_RandomActOfKindnessChallenge = ({ data, refreshList }: any) => {
  const { getListQuery } = useApiQueries();
  const { user } = useAuth();
  const serverErrorToast = useServerToast();
  const successToast = useErrorToast('success');
  const [loading, setLoading] = useState(false);
  const [givenTokenData, setGivenTokenData] = useState<any[]>([]);
  const [earnTokenData, setEarnTokenData] = useState<any[]>([]);
  const [TokenData, setTokenData] = useState<any[]>([]);
  const [limit, setLimit] = useState(6);
  const [page, setPage] = useState(1);
  const [commentsData, setCommentsData] = useState<any[]>([]);
  const getHistoryData = async (
    pageNo: number,
    load_type: 'given' | 'earn',
    limitData?: number
  ) => {
    try {
      setLoading(true);
      const response = await getListQuery(
        'challenge/schedule-challenge/get-comments',
        {
          schedule_id: data?.sc?.id,
          user_id: user.id,
          team_id:
            data?.sc?.team === 1 ? data?.data?.myTeamDetails?.id : UNDEFINED,
          load_type: load_type,
          page: page,
          limit: limitData || limit,
          order_by: 'DESC',
        }
      );

      if (response?.data?.success === 1) {
        if (load_type === 'given') {
          setGivenTokenData(response?.data?.data?.list);
          setEarnTokenData([]);
        } else if (load_type === 'earn') {
          setEarnTokenData(response?.data?.data?.list);
          setGivenTokenData([]);
        }
        setTokenData(response?.data?.data?.list);
        setCommentsData(response?.data?.data);
        setPage(response?.data?.data?.page);
        setLimit(response?.data?.data?.limit);
        setLoading(false);
      }
    } catch (error) {
      setLoading(false);
      serverErrorToast(error);
    }
  };

  const History = data?.sc?.hide_history === 0;
  const TeamProgress = data?.sc?.team === 1;
  const Leaderboard = data?.sc?.hide_leaderboard === 0;

  const gridSize = {
    Form: { xs: 12, sm: 12, md: 6 },
    team: { xs: 12, sm: 12, md: 6 },
    History: (() => {
      if (TeamProgress && History && Leaderboard)
        return { xs: 12, sm: 12, md: 6 };
      if (TeamProgress && History && !Leaderboard)
        return { xs: 12, sm: 12, md: 12 };
      if (!TeamProgress && History && Leaderboard)
        return { xs: 12, sm: 12, md: 6 };
      if (!TeamProgress && History && !Leaderboard)
        return { xs: 12, sm: 12, md: 6 };
      return { xs: 12, sm: 12, md: 12 };
    })(),
    leaderboard: (() => {
      if (TeamProgress && History && Leaderboard)
        return { xs: 12, sm: 12, md: 6 };
      if (TeamProgress && !History && Leaderboard)
        return { xs: 12, sm: 12, md: 12 };
      if (!TeamProgress && History && Leaderboard)
        return { xs: 12, sm: 12, md: 12 };
      if (!TeamProgress && !History && Leaderboard)
        return { xs: 12, sm: 12, md: 6 };
      return { xs: 12, sm: 12, md: 12 };
    })(),
  };

  return (
    <Fragment>
      <ChallengesHeader data={data} />
      <Grid container spacing={3}>
        <Grid size={gridSize?.Form}>
          <RandomProgressAndForm
            data={data}
            refreshList={refreshList}
            getHistoryData={getHistoryData}
            limit={limit}
            page={page}
          />
        </Grid>
        {TeamProgress && (
          <Grid size={gridSize?.team}>
            <RandomActTeamProgress
              data={data}
              Leaderboard={Leaderboard}
              History={History}
              refreshList={refreshList}
            />
          </Grid>
        )}
        {History && (
          <Grid size={gridSize?.History}>
            <TokenHistory
              data={data}
              getHistoryData={getHistoryData}
              TokenData={TokenData}
              givenTokenData={givenTokenData}
              earnTokenData={earnTokenData}
              loading={loading}
              limit={limit}
              page={page}
              commentsData={commentsData}
            />
          </Grid>
        )}
        {Leaderboard && (
          <Grid size={gridSize?.leaderboard}>
            <RandomActleaderboard
              data={data}
              History={History}
              TeamProgress={TeamProgress}
            />
          </Grid>
        )}
      </Grid>
    </Fragment>
  );
};

export default A_RandomActOfKindnessChallenge;
