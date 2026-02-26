'use client';
// React and State Management
import React, { useEffect, useRef, useState } from 'react';
import { Fragment } from 'react';

// Components
import IconButtonStyled from '@/components/IconButton';
import ViewMore from '@/components/ViewMore';
import ButtonStyled from '@/components/Button';
import CustomTooltip from '@/components/Tooltip';

// Material-UI
import styled from '@emotion/styled';
import Box from '@mui/material/Box';
import Typography from '@mui/material/Typography';
import Grid from '@mui/material/Grid';
import TimerIcon from '@mui/icons-material/Timer';

// Next.js
import moment from 'moment';

// Contexts
import { BUTTON_VARIANT_TYPE } from '@common/constants/defaults';

// Utils
import _map from 'lodash/map';
import _isEmpty from 'lodash/isEmpty';

// Images
import { CalendarSvg } from '@/images/module';
import { ChallengeLoader } from '../../ChallengeLoader';
import { NoDataFoundSvg } from '@/images/common/comminSvgFile';
import { useTranslation } from '@/contexts/LangContext';
import FallbackImage from '@/components/FallBackImage/FallBackImg';
import useAuth from '@/contexts/useAuth';
import { useApiQueries } from '@/api';
import { useErrorToast, useServerToast } from '@/utils/serverError';
import { useRouter, useSearchParams } from 'next/navigation';
import GlobalModel from '@/components/Modal/GlobalModel';
import CompanyWideRankingpopup from '../../../my-challenges/components/CompanyWideRankingpopup';
import { shouldShowLeaderboard } from '../challengesHelper';

const StyledTimerIcon = styled(TimerIcon)`
  color: var(--primary-button-text-color);
  width: 20px;
  height: 20px;
`;

// for flex glow
const CustomGrid = styled(Grid)`
  flex: 0 1 auto;
`;
const CustomBox = styled(Box)`
  flex: 0 1 auto;
`;

const StyledViewMore = styled(ViewMore)`
  & li {
    white-space: normal !important;
    word-break: break-word;
  }
`;

const ChallengeCard = ({
  challengeList,
  handleJoinButtonClick,
  handleCreateButtonClick,
  handleExternalLink,
  handleInvitationPopup,
  setButtonNameStatus,
  loading,
  listingError,
  ExternalLinkClick,
}: any) => {
  const { getListQuery } = useApiQueries();
  const { user } = useAuth();
  const { t } = useTranslation();
  const serverErrorToast = useServerToast();
  const router = useRouter();
  const [selectedChallengeData, setSelectedChallengeData] = useState<any>(null);
  const [leaderBoardAskPopup, setLeaderBoardAskPopup] = useState(false);
  const [askLeaderBoardData, setAskLeaderBoardData] = useState<any>({});
  const [checkapiLoading, setCheckapiLoading] = useState<any>(false);
  const isLeaderBoardAskData = localStorage.getItem('is_leaderboard_Data');
  const errorToast = useErrorToast('error');
  const params = useSearchParams();
  const challengeId = params.get('challengeId');
  const parsedisLeaderBoardAskData = isLeaderBoardAskData
    ? JSON.parse(isLeaderBoardAskData)
    : {};
  const challengeRefs = useRef<any>({});

  useEffect(() => {
    if (challengeId && challengeRefs.current[challengeId]) {
      challengeRefs.current[challengeId]?.scrollIntoView({
        behavior: 'smooth',
        block: 'center',
      });
    }
  }, [challengeId]);

  const challengeInDetail = ({ id, data }: any) => {
    if (shouldShowLeaderboard(id, data, parsedisLeaderBoardAskData, true)) {
      setLeaderBoardAskPopup(true);
      setAskLeaderBoardData({ challengeDetails: data?.challengeDetails });
      return;
    }
    router.push(`/my-challenges/${id}/?${data?.ch?.bio_challenge_type}`);
  };

  const handleMyChallengeRediraction = async (item: any) => {
    setCheckapiLoading((prev: any) => ({
      ...prev,
      [item?.id]: true,
    }));
    try {
      const response = await getListQuery(
        '/challenge/schedule-challenge/my-challenge',
        {
          user_id: user?.id,
          org_id: user?.org_id,
          challenge_id: item?.id,
        }
      );
      if (response?.data?.success === 1) {
        setCheckapiLoading(false);
        setSelectedChallengeData(response?.data?.data[0]);
        if (
          response?.data?.message == 'Sorry! you are not join this challenge'
        ) {
          return errorToast(response?.data?.message);
        }
        // const chStartinDays =
        //   response?.data?.data[0]?.challengeDetails?.xdayremain;
        // chStartinDays > 0
        //   ? errorToast(
        //       response?.data?.data[0]?.challengeDetails?.xdayremain_message
        //     )
        //   :
        challengeInDetail({
          id: response?.data?.data[0]?.challengeDetails?.challenge_id,
          data: response?.data?.data[0],
        });
      }
    } catch (error) {
      setCheckapiLoading(false);
      return serverErrorToast(error);
    }
  };

  return (
    <Fragment>
      <GlobalModel
        openModal={leaderBoardAskPopup}
        toggle={() => setLeaderBoardAskPopup(!leaderBoardAskPopup)}
        title={askLeaderBoardData?.challengeDetails?.customname}
      >
        <CompanyWideRankingpopup
          data={askLeaderBoardData}
          close={() => setLeaderBoardAskPopup(!leaderBoardAskPopup)}
          refreshList={() => {}}
          mainData={selectedChallengeData}
          joinUserId={selectedChallengeData?.id}
        />
      </GlobalModel>
      <Grid container spacing={{ xs: 2, sm: 2, md: 2, lg: 3 }}>
        {loading ? (
          <ChallengeLoader />
        ) : listingError ? (
          <Grid size={{ xs: 12 }} textAlign={'center'} mt={2}>
            <NoDataFoundSvg line1={t('No Challenges')} line2={t('Available')} />
          </Grid>
        ) : (
          _map(challengeList, (item: any) => {
            const chStartinDays = item?.challengeDetails?.xdayremain;

            const challengeStatusLabel =
              item?.challengeStatus === 3
                ? t('Challenge Ended')
                : item?.registerStatus === 1 && item?.challengeStatus !== 1
                ? t('Registration Started')
                : item?.challengeStatus === 2
                ? t('Challenge Not Started')
                : item?.registerStatus === 3
                ? t('Registration Closed')
                : item?.registerStatus === 2
                ? t('Registration Not Started')
                : t('Challenge Joined');

            const shouldShowStatusBox =
              item?.challengeStatus === 3 ||
              item?.challengeStatus === 2 ||
              item?.registerStatus === 2 ||
              item?.registerStatus === 3 ||
              (item?.registerStatus === 1 && item?.challengeStatus !== 1) ||
              (item?.AlreadyjoinId !== 0 &&
                item?.ch?.challenge_type !== 'E' &&
                item?.challengeStatus === 1);

            const BoxStyle = {
              display: 'flex',
              flexDirection: 'column',
              justifyContent: 'space-between',
              height: '100%',
              flex: 1,
              boxShadow:
                item?.id == challengeId
                  ? '0px 0px 10px 1px var(--primary-button-background-color)'
                  : 'none',
            };

            return (
              <Grid size={{ xs: 12, sm: 6, md: 6, lg: 4 }} key={item?.id}>
                <Box
                  id={item?.id}
                  ref={(el: any) => (challengeRefs.current[item?.id] = el)}
                  bgcolor={'var(--module-card-back-color)'}
                  borderRadius='10px'
                  height={'100%'}
                  sx={BoxStyle}
                >
                  <CustomBox>
                    {item?.challengeDetails?.xdayremain > 0 ? (
                      <Box
                        borderRadius='10px 0'
                        padding='0.5rem 0.5rem'
                        width={'fit-content'}
                        bgcolor={'var(--theme-color)'}
                        display='flex'
                        alignItems='stretch'
                        gap='0.3rem'
                      >
                        <StyledTimerIcon />

                        <Typography
                          fontWeight={500}
                          textAlign={'center'}
                          color='var(--primary-button-text-color)'
                        >
                          {`${t('Starts In')} ${chStartinDays} ${
                            chStartinDays > 1 ? t('Days') : t('Day')
                          }`}
                        </Typography>
                      </Box>
                    ) : (
                      shouldShowStatusBox && (
                        <Box
                          borderRadius='10px 0'
                          padding='0.2rem .875rem'
                          width={'fit-content'}
                          bgcolor={'var(--theme-opacity-20)'}
                        >
                          <Typography
                            fontWeight={500}
                            textAlign={'center'}
                            color='var(--theme-color)'
                          >
                            {challengeStatusLabel}
                          </Typography>
                        </Box>
                      )
                    )}
                  </CustomBox>
                  <CustomGrid
                    p={'1.5rem'}
                    paddingTop={shouldShowStatusBox ? '0.5rem' : '1rem'}
                    pb={0}
                    container
                    spacing={{ xs: 1, md: 2 }}
                    flexDirection={{ xs: 'row-reverse', sm: 'row' }}
                  >
                    <Grid size={{ xs: 8 }}>
                      <CustomTooltip
                        title={item?.custom_cname || ''}
                        bgColor='var(--body-background-color)'
                        placement='top'
                      >
                        <Typography
                          fontWeight={500}
                          mt={1}
                          whiteSpace={'nowrap'}
                          className='cursor-pointer'
                          noWrap
                        >
                          {item?.custom_cname}
                        </Typography>
                      </CustomTooltip>
                      <StyledViewMore
                        description={item?.custom_desc}
                        title={item?.custom_cname}
                        maxChar={50}
                        marginTop={1}
                        marginBottom={1}
                      />
                      <Typography
                        variant='caption'
                        fontWeight={400}
                        mt={1}
                        className='word-break'
                        color='var(--light-color)'
                      >
                        <IconButtonStyled ml='-6px'>
                          <CalendarSvg fillColor='var(--light-color)' />
                        </IconButtonStyled>{' '}
                        {item?.start_date_str} - {item?.end_date_str}
                      </Typography>
                    </Grid>
                    <Grid
                      size={{ xs: 4 }}
                      justifyContent={'center'}
                      display={'flex'}
                    >
                      <Box
                        width={{
                          xs: '80px',
                          md: '100px',
                          xl: '136px',
                        }}
                        height={{
                          xs: '80px',
                          md: '100px',
                          xl: '136px',
                        }}
                      >
                        <FallbackImage
                          src={item?.custom_logo}
                          alt='Challenge Logo'
                          height={136}
                          width={136}
                          className='image-border-radius-50 image-width-auto-max-block'
                        />
                      </Box>
                    </Grid>
                  </CustomGrid>
                  <CustomGrid
                    container
                    spacing={2}
                    mt={{ xs: 2, sm: 2, md: 2, lg: 2, xl: 0 }}
                    p={'1.5rem'}
                    pt={0}
                  >
                    {item?.buttonsData?.notStartedStatus === 1 &&
                      item?.buttonsData?.notStartedButtonText && (
                        <ButtonStyled
                          text={item?.buttonsData?.notStartedButtonText}
                          width={117}
                          height={42}
                          disabled
                          className='outline-primary'
                        />
                      )}

                    {item?.buttonsData?.createTeamStatus === 1 && (
                      <ButtonStyled
                        className='outline-primary'
                        text={item?.buttonsData?.createTeamButtonText}
                        width={117}
                        height={42}
                        onClick={() => {
                          handleCreateButtonClick(item);
                          setButtonNameStatus('create_team');
                        }}
                      />
                    )}

                    {item?.buttonsData?.joinTeamStatus === 1 && (
                      <ButtonStyled
                        className='outline-primary'
                        text={item?.buttonsData?.joinTeamButtonText}
                        width={117}
                        height={42}
                        disabled={
                          item?.buttonsData?.joinTeamButtonDisabled === 1
                        }
                        onClick={() => {
                          handleJoinButtonClick(item);
                          setButtonNameStatus('join_team');
                        }}
                      />
                    )}

                    {item?.buttonsData?.startChallengeStatus === 1 && (
                      <ButtonStyled
                        className='outline-primary'
                        text={item?.buttonsData?.startChallengeButtonText}
                        width={117}
                        height={42}
                        onClick={() => {
                          handleJoinButtonClick(item);
                          setButtonNameStatus('start');
                        }}
                      />
                    )}

                    {item?.buttonsData?.goToChallengeStatus === 1 && (
                      <ButtonStyled
                        className='outline-primary'
                        text={item?.buttonsData?.goToChallengeButtonText}
                        width={117}
                        height={42}
                        onClick={() => {
                          handleExternalLink(item);
                          setButtonNameStatus('start');
                        }}
                      />
                    )}

                    {item?.buttonsData?.RegistrationCloseStatus === 1 && (
                      <ButtonStyled
                        className='outline-primary'
                        text={item?.buttonsData?.RegistrationCloseText}
                        width={117}
                        height={42}
                        disabled
                      />
                    )}

                    {item?.buttonsData?.joinInviteTeamStatus === 1 &&
                      item?.ch?.bio_challenge_type === 'Trek_step' && (
                        <ButtonStyled
                          variant={BUTTON_VARIANT_TYPE.CONTAINED}
                          text={item?.buttonsData?.joinInviteTeamButtonText}
                          width={117}
                          height={42}
                          onClick={() =>
                            handleInvitationPopup(
                              item,
                              item?.buttonsData?.invitechallengeUsers?.team_id
                            )
                          }
                        />
                      )}

                    {item?.buttonsData?.joinChallengeStatus === 1 && (
                      <ButtonStyled
                        className='outline-primary'
                        text={item?.buttonsData?.joinChallengeButtonText}
                        width={117}
                        height={42}
                        onClick={() => {
                          handleJoinButtonClick(item);
                          setButtonNameStatus('join_team');
                        }}
                      />
                    )}
                    {item?.buttonsData?.viewChallengeStatus === 1 && (
                      <ButtonStyled
                        type='button'
                        text={item?.buttonsData?.viewChallengeButtonText}
                        width={117}
                        height={42}
                        onClick={() => {
                          if (item?.ch?.challenge_type === 'E') {
                            window.open(item?.external_link, '_blank');
                            ExternalLinkClick(item?.id);
                          } else {
                            handleMyChallengeRediraction(item);
                          }
                        }}
                      />
                    )}

                    {item?.buttonsData?.deactiveStatus === 1 && (
                      <ButtonStyled
                        className='outline-primary'
                        text={item?.buttonsData?.deactiveStatusText}
                        whiteSpace='normal'
                        width={'fit-content'}
                        disabled
                      />
                    )}

                    {/* {_isEmpty(item?.buttonsDataitem) &&
                      item?.AlreadyjoinId !== 0 && (
                        <ButtonStyled
                          type='button'
                          text='View Challenge'
                          width={117}
                          height={42}
                          onClick={() => {
                            handleMyChallengeRediraction(item);
                          }}
                        />
                      )} */}
                  </CustomGrid>
                </Box>
              </Grid>
            );
          })
        )}
      </Grid>
    </Fragment>
  );
};

export default ChallengeCard;
