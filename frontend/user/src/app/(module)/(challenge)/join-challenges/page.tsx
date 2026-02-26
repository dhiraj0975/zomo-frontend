'use client';
// React and State Management
import React, { Fragment, useEffect, useState } from 'react';

// Components
import CardStyled from '@/components/Card';
import Button from '@/components/Button';
import Challenge_Agreement from '@/app/(module)/(challenge)/join-challenges/challengeAgreement';
import ConfirmationModal from '@/components/Modal/ConfirmtionModal';
import CommitmentChoose from './Component/commitment/page';
import Team_Step_Mile_Cards from './Component/teamAndStepsChoose/page';
import CreateTeam from './Component/createTeam/page';
import ChallengeCard from './Component/challengeCard/page';

// Material-UI
import Box from '@mui/material/Box';
import Grid from '@mui/material/Grid';

// API and Data Fetching
import { useApiQueries } from '@/api';

// Contexts
import useAuth from '@/contexts/useAuth';
import useLangTranslation from '@/contexts/useLangTranslation';
import {
  BUTTON_VARIANT_TYPE,
  EMPTY_STRING,
  NULL,
} from '@common/constants/defaults';
import GlobalModel from '@/components/Modal/GlobalModel';

import NavbarMenuFilter from '@/components/Header/NavbarMenuFilter';

// Utils
import { useErrorToast, useServerToast } from '@/utils/serverError';
import _map from 'lodash/map';
import _isEmpty from 'lodash/isEmpty';
import _find from 'lodash/find';

// Styles
import styled from '@emotion/styled';

// Images
import { TeamInvitationJoinChIcon } from '@/images/module/challengeIcons';
import { useRouter, useSearchParams } from 'next/navigation';
import UserContainer from '@/components/Container/userContainer';
import { dispatch, RootState, useSelector } from '@/redux/store';
import { fetchJoinChallengeList } from '@/redux/slices/userSlices/joinChallengeSlice';
import { NoDataFoundSvg } from '@/images/common/comminSvgFile';
import { useTranslation } from '@/contexts/LangContext';
import Typography from '@mui/material/Typography';
import {
  fetchMyChallengeList,
  myAllChallengesList,
} from '@/redux/slices/userSlices/myChallengeSlice';
import { ChallengeLoader } from './ChallengeLoader';
import CompanyWideRankingpopup from '../my-challenges/components/CompanyWideRankingpopup';
import {
  shouldShowLeaderboard,
  updateLeaderboardFlag,
} from './Component/challengesHelper';

const ButtonStyled: any = styled(Button)<{ setHover: boolean }>`
  ${({ setHover }) =>
    setHover === true &&
    `
  &&.MuiButtonBase-root {
    &:hover {
      background: var(--primary-button-background-color) !important;
      color: var(--primary-button-text-color) !important;
      border: 1px solid var(--primary-button-background-color) !important;
    }
  }
`}
`;

const JoinChallengeModule = () => {
  const { getListQuery } = useApiQueries();
  useLangTranslation({
    menu: ['Challenge'],
    sub_menu: {
      Challenge: ['MyChallenges', 'Activity'],
    },
  });
  const { t } = useTranslation();
  const { user } = useAuth();
  const { matchedTitlesMap } = NavbarMenuFilter();
  const router = useRouter();
  const serverErrorToast = useServerToast();
  const successToast = useErrorToast('success');
  const errorToast = useErrorToast('error');
  const [loading, setLoading] = useState<boolean>(false);
  const [closeModal, setCloseModal] = useState<boolean>(false);
  const [selectedChallenge, setSelectedChallenge] = useState<any>(null);
  const [listingError, setListingError] = useState<boolean>(false);
  const [joinButtonData, setJoinButtonData] = useState<any>(null);
  const [letopenModal, setLetOpenModal] = useState(false);
  const [invitationPopup, setInvitationPopup] = useState(false);
  const [inviteTeam, setInviteTeam] = useState(null);
  const [allData, setAllData] = useState<any>(null);
  const [buttonNameStatus, setButtonNameStatus] = useState<any>(null);
  const [selectedTeamId, setSelectedTeamId] = useState<any>(null);
  const [selectedCommitmentId, setSelectedCommitmentId] = useState<any>(null);
  const [agreementdata, setAgreementdata] = useState<any>(null);
  const [agreementSigned, setAgreementSigned] = useState<any>(null);
  const [stepFillNumber, setstepFillNumber] = useState<any>(0);
  const [popupButtonName, setPopupButtonName] = useState<any>('');
  const params = useSearchParams();
  const stepNumber = params.get('stepFillNumber');
  const challengeId = params.get('ChId');
  const [inviteLoading, setInviteLoading] = useState(false);
  const [leaderBoardAskPopup, setLeaderBoardAskPopup] = useState(false);
  const [askLeaderBoardData, setAskLeaderBoardData] = useState<any>({});

  useEffect(() => {
    if (stepNumber) {
      setstepFillNumber(parseInt(stepNumber));
    } else if (stepNumber === null) {
      setstepFillNumber(0);
    }
  }, [stepNumber]);

  const props = {
    user_id: user?.id,
    org_id: user?.org_id,
    status: 1,
  };

  const {
    joinChallengeData,
    joinChallengeLoading,
    joinChallengeError,
    joinCommitesChallengeLoading,
  } = useSelector((state: RootState) => state.joinChallenge);

  useEffect(() => {
    _isEmpty(joinChallengeData) &&
      !joinChallengeLoading &&
      dispatch(fetchJoinChallengeList(getListQuery, props));
    if (stepNumber && challengeId) return; // why are you adding this condition after the fetch what is the usage of this code.?
  }, []);

  useEffect(() => {
    if (_isEmpty(selectedChallenge)) {
      if (challengeId) {
        const challengeData = _find(joinChallengeData, (data: any) => {
          return data?.id === Number(challengeId) ? data : NULL;
        });
        setSelectedChallenge(challengeData);
      }
    }
  }, [joinChallengeData]);

  const ExternalLinkClick = async (schedule_id: any) => {
    try {
      const response = await getListQuery(
        '/challenge/schedule-challenge/external-links-user/create',
        {
          schedule_id: schedule_id,
          user_id: user?.id,
        }
      );
    } catch (error) {
      serverErrorToast(error);
    }
  };

  const handleJoinButtonClick: any = (data: any) => {
    setPopupButtonName('Join');
    setJoinButtonData(data);
    setSelectedChallenge(data);
    setCloseModal(true);
    setInvitationPopup(false);
  };

  //for external link
  const handleExternalLink = (data: any) => {
    setSelectedChallenge(data);
    setJoinButtonData(data);
    setCloseModal(true);
  };

  const handleSelectedTeamId = (selectedId: any) => {
    setSelectedTeamId(selectedId);
  };

  const handleSelectedCommitment = (selectedId: any) => {
    setSelectedCommitmentId(selectedId);
  };

  const handleCreateButtonClick: any = (data: any) => {
    setPopupButtonName('Create');
    setJoinButtonData(data);
    setSelectedChallenge(data);
    setCloseModal(true);
    setInvitationPopup(false);
  };

  const handleInvitationPopup: any = (data: any, teamId: any) => {
    setPopupButtonName('Join');
    setInvitationPopup(true);
    setInviteTeam(teamId);
    setJoinButtonData(data);
  };

  const handleTeamInvitationRemove = async (teamData: any) => {
    setInviteLoading(true);
    const payload = {
      invite_id: teamData?.invitechallengeUsers?.id,
      team_id: teamData?.invitechallengeUsers?.team_id,
    };
    try {
      const response = await getListQuery(
        'challenge/schedule-challenge/remove-invite',
        payload
      );
      if (response?.data?.success === 1) {
        successToast(response?.data?.message);
        setInvitationPopup(false);
        dispatch(fetchJoinChallengeList(getListQuery, props));
        setInviteLoading(false);
      } else {
        errorToast(response?.data?.message);
        setInviteLoading(false);
      }
    } catch (error) {
      serverErrorToast(error);
      setInviteLoading(false);
    } finally {
      setInviteLoading(false);
    }
  };

  const confirmChallenge: any = async (value?: any) => {
    setLoading(true);
    const payload: any = {
      id: selectedChallenge?.id,
      buttonClick: buttonNameStatus,
    };
    if (agreementdata?.data?.Agreement?.id && stepFillNumber === 1) {
      payload.agreement_id = agreementdata?.data?.Agreement?.id;
    }
    if (value?.agreement_signed || agreementSigned?.agreement_signed) {
      payload.agreement_signed =
        value?.agreement_signed || agreementSigned?.agreement_signed;
    }
    if (value?.signature_image || agreementSigned?.signature_image) {
      payload.signature_image =
        value?.signature_image || agreementSigned?.signature_image;
    }
    if (value?.signature_type || agreementSigned?.signature_type) {
      payload.signature_type =
        value?.signature_type || agreementSigned?.signature_type;
    }
    if (selectedTeamId) {
      payload.team_id = selectedTeamId;
    }
    if (selectedCommitmentId) {
      payload.trek_level_id = selectedCommitmentId;
      payload.is_invited_challenge = true;
    }
    if (inviteTeam) {
      payload.team_id = inviteTeam;
    }

    try {
      const response = await getListQuery(
        '/challenge/schedule-challenge/join-challenge',
        payload
      );
      if (response?.data?.success === 1) {
        // dispatch(
        //   fetchMyChallengeList(getListQuery, {
        //     user_id: user?.id,
        //     org_id: user?.org_id,
        //   })
        // );
        setAllData(response.data);
        if (response?.data?.stepFillNumber === 1) {
          setAgreementdata(response?.data);
        }
        successToast(response?.data?.message);
        setCloseModal(false);
        setSelectedCommitmentId(null);
        setSelectedTeamId(null);
        setInvitationPopup(false);
        if (
          response?.data?.stepFillNumber == 3 ||
          response?.data?.stepFillNumber == 4
        ) {
          setButtonNameStatus(null);
        }
        setInviteTeam(null);
        setPopupButtonName('');
        setLetOpenModal(false);
        setstepFillNumber(0);

        // dispatch(fetchJoinChallengeList(getListQuery, props));
        // dispatch(
        //   myAllChallengesList(getListQuery, {
        //     user_id: user?.id,
        //     org_id: user?.org_id,
        //   })
        // );

        setstepFillNumber(response?.data?.stepFillNumber);
      }
      if (
        response?.data?.stepFillNumber === 0 &&
        selectedChallenge?.ch?.challenge_type !== 'E'
      ) {
        dispatch(fetchJoinChallengeList(getListQuery, props));
        updateLeaderboardFlag(selectedChallenge);
        // fresh parse after update
        const parsedisLeaderBoardAskData = JSON.parse(
          localStorage.getItem('is_leaderboard_Data') || '{}'
        );

        if (
          shouldShowLeaderboard(
            selectedChallenge?.id,
            selectedChallenge,
            parsedisLeaderBoardAskData
          )
        ) {
          setLeaderBoardAskPopup(true);
          setAskLeaderBoardData({
            challengeDetails: selectedChallenge,
          });
          return;
        }
        // router.push(`/join-challenges`);
        router.push(
          `/my-challenges/${selectedChallenge?.id}/?${selectedChallenge?.ch?.bio_challenge_type}`
        );
      }

      if (response?.data?.stepFillNumber === 1) {
        //ChallengeCard Page or agreement popup
        setLetOpenModal(true);
        setCloseModal(false);
      } else if (response?.data?.stepFillNumber === 2) {
        // CommitmentChoose
        setLoading(false);
        setCloseModal(false);
        setSelectedCommitmentId(null);
        router.push(
          `/join-challenges?stepFillNumber=2&ChId=${selectedChallenge?.id}`
        );
      } else if (response?.data?.stepFillNumber === 3) {
        //Team_Step_Mile_Cards
        setLoading(false);
        setCloseModal(false);
        setSelectedTeamId(null);
        if (response?.data?.data?.commitmentData) {
          setSelectedCommitmentId(
            response?.data?.data?.commitmentData?.trek_level_id
          );
        }
        router.push(
          `/join-challenges?stepFillNumber=3&ChId=${selectedChallenge?.id}`
        );
      } else if (response?.data?.stepFillNumber === 4) {
        //CreateTeam
        setLoading(false);
        setCloseModal(false);
        if (response?.data?.data?.commitmentData) {
          setSelectedCommitmentId(
            response?.data?.data?.commitmentData?.trek_level_id
          );
        }
        router.push(
          `/join-challenges?stepFillNumber=4&ChId=${selectedChallenge?.id}`
        );
      } else if (selectedChallenge?.ch?.challenge_type === 'E') {
        setLoading(false);
        window.open(joinButtonData?.external_link, '_blank');
        ExternalLinkClick(selectedChallenge?.id);
        setCloseModal(false);
        dispatch(fetchJoinChallengeList(getListQuery, props));
      } else {
        errorToast(response?.data?.message);
      }
    } catch (error) {
      serverErrorToast(error);
      setListingError(true);
      setLoading(false);
      errorToast('Failed to join challenge');
      serverErrorToast(error);
    } finally {
      setLoading(false);
      setCloseModal(false);
    }
  };

  const getIncardTitle = () => {
    if (stepFillNumber !== null) {
      switch (stepFillNumber) {
        case 2:
          return `- ${t('Commit to your Daily Goal')}`;
        case 3:
          return `- ${t('Select Team')}`;
        case 4:
          return `- ${t('Create a Team')}`;
        default:
          return EMPTY_STRING;
      }
    }

    return t(
      `Join Challenges_${user?.org_id}`,
      matchedTitlesMap['Join Challenges'] || 'Join Challenges'
    );
  };

  return (
    <UserContainer pageTitle={'Join Challenges'} plugin={'Challenge'}>
      <GlobalModel
        openModal={leaderBoardAskPopup}
        toggle={() => setLeaderBoardAskPopup(!leaderBoardAskPopup)}
        title={askLeaderBoardData?.challengeDetails?.customname}
      >
        <CompanyWideRankingpopup
          data={askLeaderBoardData}
          close={() => setLeaderBoardAskPopup(!leaderBoardAskPopup)}
          refreshList={() => {}}
          mainData={selectedChallenge}
          joinUserId={allData?.data?.joinUserId}
        />
      </GlobalModel>
      <GlobalModel
        width={547}
        openModal={invitationPopup}
        toggle={() => setInvitationPopup(false)}
        closeButton={true}
      >
        <Box textAlign='center' alignItems='center'>
          <TeamInvitationJoinChIcon />
          <Typography variant='h2' fontWeight={500} mt={1} textAlign='center'>
            {t('Team Join Invitation from')}{' '}
            <Box
              component={'span'}
              color='var(--primary-button-background-color)'
              width={600}
            >
              {' '}
              {joinButtonData?.invitechallengeUsers?.tname}{' '}
            </Box>
          </Typography>
          <Grid container spacing={2} mt={2} justifyContent='center'>
            <ButtonStyled
              variant={BUTTON_VARIANT_TYPE.OUTLINED}
              className='outline-primary'
              borderColor='var(--disable-button-color)'
              textColor='var(--disable-button-color)'
              type='button'
              text='Remove Invited Team'
              width={79}
              onClick={() => handleTeamInvitationRemove(joinButtonData)}
              setHover={false}
              height={42}
              loading={inviteLoading}
            />
            <ButtonStyled
              variant={BUTTON_VARIANT_TYPE.CONTAINED}
              type='button'
              text='Join Invited Team'
              width={79}
              onClick={() => {
                handleJoinButtonClick(joinButtonData);
                setButtonNameStatus('join_team');
              }}
              height={42}
            />
          </Grid>
        </Box>
      </GlobalModel>
      <GlobalModel
        openModal={letopenModal}
        toggle={() => setLetOpenModal(!letopenModal)}
      >
        <Challenge_Agreement
          close={() => {
            setLetOpenModal(false);
            setstepFillNumber(0);
          }}
          popupDetails={allData?.data}
          userData={user}
          joinTrue={(vlaue: any) => {
            setAgreementSigned(vlaue);
            confirmChallenge(vlaue);
            setLetOpenModal(false);
          }}
        />
      </GlobalModel>
      <ConfirmationModal
        title={selectedChallenge?.custom_cname || ''}
        description={
          buttonNameStatus === 'join_team'
            ? 'Do you want to join the team?'
            : 'Do you want to join this challenge?'
        }
        openModal={closeModal}
        toggle={() => setCloseModal(!closeModal)}
        action={confirmChallenge}
        loading={loading || joinChallengeLoading}
        buttonName={popupButtonName || 'Join'}
        titleStyle={true}
      />
      <CardStyled
        ModelTitle={
          <Grid container spacing={2} justifyContent={'space-between'}>
            <Grid>
              {t(
                `Challenges_${user?.org_id}`,
                matchedTitlesMap['Challenges'] || 'Challenges'
              )}{' '}
              {getIncardTitle()}
            </Grid>
          </Grid>
        }
        minHeight={stepFillNumber !== 4 ? '' : '750px'}
        boxShadow='none'
      >
        {joinChallengeLoading ? (
          <Grid container spacing={{ xs: 2, sm: 2, md: 2, lg: 3 }}>
            <ChallengeLoader />
          </Grid>
        ) : stepFillNumber == 2 ? (
          <CommitmentChoose
            data={allData?.data}
            onTeamSelect={handleSelectedCommitment}
            confirmChallenge={confirmChallenge}
            stepFillNumber={stepFillNumber}
            setstepFillNumber={setstepFillNumber}
            selectedChallenge={selectedChallenge}
          />
        ) : stepFillNumber == 3 ? (
          <Team_Step_Mile_Cards
            data={allData?.data}
            onTeamSelect={handleSelectedTeamId}
            confirmChallenge={confirmChallenge}
            stepFillNumber={stepFillNumber}
            setstepFillNumber={setstepFillNumber}
            setButtonNameStatus={setButtonNameStatus}
            selectedChallenge={selectedChallenge}
            setSelectedTeamId={setSelectedTeamId}
          />
        ) : stepFillNumber == 4 ? (
          <CreateTeam
            data={allData?.data}
            scheduleId={selectedChallenge?.id}
            onTeamSelect={handleSelectedTeamId}
            confirmChallenge={confirmChallenge}
            buttonClick={buttonNameStatus}
            stepFillNumber={stepFillNumber}
            setstepFillNumber={setstepFillNumber}
            selectedChallenge={selectedChallenge}
            selectedCommitmentId={selectedCommitmentId}
            setButtonNameStatus={setButtonNameStatus}
          />
        ) : joinChallengeError?.error === 1 ||
          joinChallengeData?.length === 0 ? (
          <Grid size={{ xs: 12 }} textAlign={'center'} mt={2}>
            <NoDataFoundSvg line1={t('No Challenges')} line2={t('Available')} />
          </Grid>
        ) : (
          (stepFillNumber == 0 || stepFillNumber === 1) && (
            <ChallengeCard
              challengeList={joinChallengeData}
              handleJoinButtonClick={handleJoinButtonClick}
              handleCreateButtonClick={handleCreateButtonClick}
              handleInvitationPopup={handleInvitationPopup}
              handleExternalLink={handleExternalLink}
              setButtonNameStatus={setButtonNameStatus}
              loading={loading || joinChallengeLoading}
              listingError={listingError}
              ExternalLinkClick={ExternalLinkClick}
            />
          )
        )}
      </CardStyled>
    </UserContainer>
  );
};

export default JoinChallengeModule;
