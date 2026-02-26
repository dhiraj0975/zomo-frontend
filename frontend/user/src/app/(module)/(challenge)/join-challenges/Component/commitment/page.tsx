'use client';
// React and State Management
import React, { useEffect, useState } from 'react';
import { Fragment } from 'react';

// Components
import CardStyled from '@/components/Card';
import Under_dev from '@/components/under_dev';
import Button from '@/components/Button';

// Material-UI
import Box from '@mui/material/Box';
import Typography from '@mui/material/Typography';
import Grid from '@mui/material/Grid';

// Next.js
import { useRouter, useSearchParams } from 'next/navigation';

// Contexts
import useAuth from '@/contexts/useAuth';

// Utils
import _map from 'lodash/map';
import _size from 'lodash/size';
import { useErrorToast, useServerToast } from '@/utils/serverError';
import { BUTTON_VARIANT_TYPE, EMPTY_ARRAY } from '@common/constants/defaults';
import _filter from 'lodash/filter';

// Styles
import styled from '@emotion/styled';
import { css } from '@emotion/react';
import { ChallengeNotFound } from '@/images/module/challenges';
import { useTranslation } from '@/contexts/LangContext';
import { NoDataFoundSvg } from '@/images/common/comminSvgFile';
import { dispatch, RootState, useSelector } from '@/redux/store';
import {
  fetchCommitesJoinChallengeList,
  fetchJoinChallengeList,
} from '@/redux/slices/userSlices/joinChallengeSlice';
import _isEmpty from 'lodash/isEmpty';
import { ChallengeLoader } from '../../ChallengeLoader';
import { useApiQueries } from '@/api';
import { shouldShowLeaderboard } from '../challengesHelper';

const StyledBox = styled(Box, {
  shouldForwardProp: (prop) => prop !== 'isSelected', // Prevent isSelected from being passed to the DOM
})<{ isSelected: boolean }>`
  padding: 10px;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  height: 228px;
  position: relative;
  border-radius: 8px;
  box-shadow: 0px 0px 4px 1px var(--skeletan-color);
  background-color: var(--theme-opacity-4);
  transition: background-color 0.3s, box-shadow 0.3s, transform 0.3s;
  border: 1px solid var(--skeletan-color);
  & > p {
    color: var(--theme-color);
    letter-spacing: 2px;
  }
  font-family: fantasy;

  ${({ isSelected }) =>
    isSelected &&
    css`
      background: var(--theme-color);
      box-shadow: 11px 11px 10px -2px #00000036;
      transform: translateY(-10px); /* Slide up effect when selected */
      && > p {
        color: #fff !important;
      }
      img {
        background-color: #fff;
        box-shadow: 0px 0px 4px 1px #fff;
      }
      .MuiBox-root {
        svg > path {
          fill: #fff;
        }
        p {
          color: #fff !important;
        }
      }
    `}

  &:hover {
    background: var(--theme-color);
    cursor: pointer;
    box-shadow: 11px 11px 10px -2px #00000036;
    transform: translateY(-10px);
    & > p {
      color: #fff !important;
    }
    img {
      background-color: #fff;
      box-shadow: 0px 0px 4px 1px #fff;
    }
    .MuiBox-root {
      svg > path {
        fill: #fff;
      }
      p {
        color: #fff !important;
      }
    }
  }
`;

const CommitmentChoose = ({
  data,
  onTeamSelect,
  confirmChallenge,
  setstepFillNumber,
}: any) => {
  const {
    addUpdateQuery,
    deleteQuery,
    getListQuery,
    getOneQuery,
    getPaginationQuery,
  } = useApiQueries();
  const router = useRouter();
  const errorToast = useErrorToast('error');
  const { user } = useAuth();
  const [selectedBox, setSelectedBox] = useState<any>(null);
  const [loading, setLoading] = useState<boolean>(false);
  const searchParams = useSearchParams();
  const challengeId: any = searchParams.get('ChId');
  const isLeaderBoardAskData = localStorage.getItem('is_leaderboard_Data');
  const parsedisLeaderBoardAskData = isLeaderBoardAskData
    ? JSON.parse(isLeaderBoardAskData)
    : {};
  const [commitmentMilesList, setCommitmentMilesList] =
    useState<any>(EMPTY_ARRAY);
  const { t } = useTranslation();
  const {
    joinChallengeData,
    joinCommitesChallengeData,
    joinCommitesChallengeLoading,
  } = useSelector((state: RootState) => state.joinChallenge);

  const props = {
    user_id: user?.id,
    org_id: user?.org_id,
    status: 1,
  };

  useEffect(() => {
    if (data?.commitmentlevel) {
      setCommitmentMilesList(data?.commitmentlevel);
    }
  }, [data, data?.commitmentlevel]);

  const handleSelectedBox = (item: any) => {
    setSelectedBox(item);
    onTeamSelect(item?.id);
  };

  useEffect(() => {
    if (_isEmpty(joinChallengeData) || !commitsData) {
      dispatch(
        fetchCommitesJoinChallengeList(getListQuery, {
          user_id: user?.id,
          org_id: user?.org_id,
          status: 1,
          buttonClick: 'start',
          id: challengeId,
        })
      );
    }
  }, [challengeId, user?.id, user?.org_id]);

  const finalSelectedOption = async (selectedBox: any) => {
    if (!selectedBox) {
      errorToast('Please select any goal');
      return;
    }
    onTeamSelect(selectedBox?.id);
    await confirmChallenge();
    if (shouldShowLeaderboard(challengeId, data, parsedisLeaderBoardAskData)) {
      router.push(`/join-challenges`);
      return;
    }
    // removing this condition to solve https://linear.app/zomo-health/issue/ZOMO-413/15trek-layout-challenge-create-a-team
    // else {
    //   router.push(
    //     `/my-challenges/${challengeId}/?${data?.ch?.bio_challenge_type}`
    //   );
    // }
  };
  const commitsData =
    _size(commitmentMilesList) === 0
      ? joinCommitesChallengeData?.commitmentlevel
      : commitmentMilesList;

  if (joinCommitesChallengeLoading) {
    return (
      <Grid container size={{ xs: 12, md: 4 }} spacing={3}>
        <ChallengeLoader />
      </Grid>
    );
  }

  return (
    <Box position='relative'>
      <Box p={0} minHeight='600px'>
        <div>
          <Grid container spacing={3} my={2}>
            {_size(commitsData) === 0 ? (
              <Fragment>
                <Grid size={{ xs: 12 }} textAlign={'center'} mt={10}>
                  <NoDataFoundSvg
                    line1={t('Commitment Is')}
                    line2={t('Unavailable')}
                    line4={t('Contact Admin')}
                  />
                </Grid>
              </Fragment>
            ) : (
              _map(commitsData, (item: any, index: number) => (
                <Grid size={{ xs: 3 }} key={index}>
                  <StyledBox
                    onClick={() => handleSelectedBox(item)}
                    isSelected={selectedBox?.id === item.id}
                  >
                    <Typography fontSize={'3.5rem'} fontWeight={300}>
                      {item?.level_value.toLocaleString()}
                    </Typography>
                    <Typography fontSize={'1.75rem'} fontWeight={500}>
                      {item?.level_type}
                    </Typography>
                  </StyledBox>
                </Grid>
              ))
            )}
            <Box position='absolute' bottom='24px' right='24px' mt={3}>
              {_size(commitsData) === 0 ? null : (
                <Button
                  type={'button'}
                  loading={loading}
                  variant={BUTTON_VARIANT_TYPE.CONTAINED}
                  text='Next'
                  onClick={() => finalSelectedOption(selectedBox)}
                  width={64}
                  mr={10}
                />
              )}
              <Button
                className='outline-primary'
                width={79}
                onClick={() => {
                  router.push(`/join-challenges`);
                  setstepFillNumber(0);
                  dispatch(fetchJoinChallengeList(getListQuery, props));
                }}
                text={'Cancel'}
              />
            </Box>
          </Grid>
        </div>
      </Box>
    </Box>
  );
};

export default CommitmentChoose;
