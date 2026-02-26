'use client';

import React, { useEffect, useState, Fragment } from 'react';
import { useRouter, useSearchParams } from 'next/navigation';

// Material UI
import Box from '@mui/material/Box';
import Typography from '@mui/material/Typography';
import Grid from '@mui/material/Grid';

// Third-Party Utilities
import _map from 'lodash/map';
import _find from 'lodash/find';
import _size from 'lodash/size';
import _isEmpty from 'lodash/isEmpty';
import _includes from 'lodash/includes';
import _filter from 'lodash/filter';

// Custom Components
import CardStyled from '@/components/Card';
import Button from '@/components/Button';

// Styles
import { Form } from '@/styles/common';

// API & Redux
import { useApiQueries } from '@/api';
import { dispatch, RootState, useSelector } from '@/redux/store';
import {
  fetchJoinChallengeTeamList,
  fetchJoinChallengeList,
} from '@/redux/slices/userSlices/joinChallengeSlice';

// Utils & Constants
import useAuth from '@/contexts/useAuth';
import { useTranslation } from '@/contexts/LangContext';
import { useErrorToast, useServerToast } from '@/utils/serverError';
import { BUTTON_VARIANT_TYPE, NULL } from '@common/constants/defaults';

// images
import { TeamsChallengeSvg } from '@/images/module/challenges';
import { NoDataFoundSvg } from '@/images/common/comminSvgFile';
import SelectTeamCard, {
  TeamMembersModal,
} from '@/components/Card/SelectTeamCard';
import { ChallengeLoader } from '../../ChallengeLoader';

const Team_Step_Mile_Cards = ({
  data,
  onTeamSelect,
  confirmChallenge,
  setstepFillNumber,
  setButtonNameStatus,
  setSelectedTeamId,
}: any) => {
  const { getListQuery } = useApiQueries();
  const router = useRouter();
  const errorToast = useErrorToast('error');
  const { t } = useTranslation();
  const { user } = useAuth();
  const params = useSearchParams();
  const challengeId: any = params.get('ChId');

  const [selectedBox, setSelectedBox] = useState<any>(NULL);
  const [myChallengeTeamList, setMyChallengeTeamList] = useState<any[]>([]);
  const [selectedTeamDetails, setSelectedTeamDetails] = useState<any>(NULL);
  const [letopenModal, setLetOpenModal] = useState(false);
  const [teamMembers, setTeamMembers] = useState<any>();

  const {
    joinChallengeTeamListData,
    joinChallengeTeamListLoading,
    joinChallengeTeamListError,
  } = useSelector((state: RootState) => state.joinChallenge);

  const previouslyJoinedTeams = _filter(myChallengeTeamList, (team) =>
    _includes(selectedTeamDetails, team?.id)
  );
  const otherTeams = _filter(
    myChallengeTeamList,
    (team) => !_includes(selectedTeamDetails, team?.id)
  );

  useEffect(() => {
    const teams = data?.teams || joinChallengeTeamListData?.teams || [];
    const joinedTeamId =
      data?.alredayJoinTeamId || joinChallengeTeamListData?.alredayJoinTeamId;

    setMyChallengeTeamList(teams);
    setSelectedTeamDetails(joinedTeamId);

    if (
      !data &&
      _isEmpty(joinChallengeTeamListData) &&
      !joinChallengeTeamListLoading &&
      _isEmpty(joinChallengeTeamListError)
    ) {
      dispatch(
        fetchJoinChallengeTeamList(getListQuery, {
          id: challengeId,
          buttonClick: 'join_team',
        })
      );
    }
  }, [data, joinChallengeTeamListData]);

  const handleBoxClick = (team: any) => {
    setSelectedBox(team);
    setButtonNameStatus('join_team');
    onTeamSelect(team?.id);
  };

  const handleNext = () => {
    if (!selectedBox) {
      errorToast('Please select a team');
      return;
    }

    onTeamSelect(selectedBox?.id);
    confirmChallenge();
    setstepFillNumber(0);
  };

  const handleCancel = () => {
    router.push('/join-challenges');
    // dispatch(
    // fetchJoinChallengeList(getListQuery, {
    //   user_id: user?.id,
    //   org_id: user?.org_id,
    //   status: 1,
    // })
    // );
    setSelectedTeamId(NULL);
    setstepFillNumber(0);
  };

  const renderTeams = (teams: any[], title: string) => (
    <CardStyled
      backgroundColor='var(--module-card-back-color)'
      IncardTitle={title}
    >
      <Grid container spacing={3} mt={3}>
        {_map(teams, (team: any, index: number) => (
          <Grid size={{ xs: 12, sm: 6, md: 4, lg: 3 }} key={index}>
            <SelectTeamCard
              team={team}
              selectedBox={selectedBox}
              onClick={() => handleBoxClick(team)}
              openModal={() => {
                setLetOpenModal(true);
                setTeamMembers(team);
              }}
            />
          </Grid>
        ))}
      </Grid>
    </CardStyled>
  );

  return (
    <Fragment>
      {joinChallengeTeamListLoading ? (
        <Box textAlign='center'>
          <Grid container spacing={{ xs: 2, sm: 2, md: 2, lg: 3 }}>
            <ChallengeLoader />
          </Grid>
        </Box>
      ) : _isEmpty(data?.teams || joinChallengeTeamListData?.teams) ? (
        <Grid container spacing={{ lg: 3, md: 2, sm: 2, xs: 2 }}>
          <Grid size={{ xs: 12 }} textAlign={'center'} mt={10}>
            <NoDataFoundSvg line1='Team Not' line2='Available' />
          </Grid>
        </Grid>
      ) : (
        <Box p={0} minHeight='auto' position='relative'>
          <Form>
            {!_isEmpty(previouslyJoinedTeams) &&
              renderTeams(previouslyJoinedTeams, 'Previously Joined Team')}
            {!_isEmpty(otherTeams) && renderTeams(otherTeams, 'Team')}

            <Box mt={3}>
              {_size(myChallengeTeamList) > 0 && (
                <Button
                  type='button'
                  variant={BUTTON_VARIANT_TYPE.CONTAINED}
                  text='Next'
                  onClick={handleNext}
                  width={64}
                  mr={10}
                />
              )}
              <Button
                className='outline-primary'
                text='Cancel'
                width={79}
                onClick={handleCancel}
              />
            </Box>
          </Form>
        </Box>
      )}
      <TeamMembersModal
        openModal={letopenModal}
        tname={teamMembers?.tname}
        selectedBoxData={selectedBox?.teammemberDetails || []}
        onClose={() => setLetOpenModal(false)}
      />
    </Fragment>
  );
};

export default Team_Step_Mile_Cards;
