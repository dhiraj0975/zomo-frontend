'use client';

//component
import { Fragment, useEffect, useState } from 'react';
import CardStyled from '@/components/Card';

//library
import Grid from '@mui/material/Grid';
import Box from '@mui/material/Box';
import Button from '@/components/Button';
import ChatIcon from '@mui/icons-material/Chat';
import styled from '@emotion/styled';
import Stack from '@mui/material/Stack';
import Typography from '@mui/material/Typography';
import useMediaQuery from '@mui/material/useMediaQuery';
import ChallengesHeader from './ChallengesHeader';
import PersonAddAlt1Icon from '@mui/icons-material/PersonAddAlt1';
import { dispatch, RootState, useSelector } from '@/redux/store';
import ActionButton from '@/components/Table/actionButton';
import { setChatDrawerToggle } from '@/redux/slices/commonSlice';
import StyledToggleButton from '@/components/Button/ToggleButton';
import { useRouter, useSearchParams } from 'next/navigation';
import { BUTTON_TYPE, SCREEN_SOLUTION } from '@common/constants/defaults';
import { challengeButtonStatus } from '@common/mocks/challenges';
import _map from 'lodash/map';
import _find from 'lodash/find';
import useAuth from '@/contexts/useAuth';
import _size from 'lodash/size';
import ModalStyled from '@/components/Modal';
import AddInviteMemberPopup from '../(all-challenges)/activity-trek-step/component/AddInviteMemberPopup';
import { useTranslation } from '@/contexts/LangContext';

const StyledBox = styled(Box)`
  padding: 20px;
  margin-top: 20px;
  overflow-y: auto;
  border-radius: 12px;
  background-color: var(--module-card-back-color);
  max-height: 90%;
  height: 100%;
`;

const Challenge4X8Grid = ({
  formContainer,
  formContainerTitle,
  LogHistoryTitle,
  LogHistoryFilter,
  LogHistoryContainer,
  LogContainer,
  LogContainerTitle,
  OtherContainer,
  TeamLeaderContainerTitle,
  TeamLeaderContainer,
  data,
  onTabChange,
  showTeamsTopButtons = false,
  customSizemd,
  maxHeight,
  refreshList,
  ChallengesHeaderDisplay = true,
  displayTabs = true,
}: any) => {
  const [selectedValue, setSelectedValue] = useState<any>(2);
  const router = useRouter();
  const { user } = useAuth();
  const { t } = useTranslation();
  const searchParams = useSearchParams();
  const tab: any = searchParams.get('tab');
  const tabId = tab === '1' ? 1 : 2;
  const isDESKTOP = useMediaQuery(SCREEN_SOLUTION.DESKTOP);
  const isLARGE_DESKTOP = useMediaQuery(SCREEN_SOLUTION.LARGE_DESKTOP);
  const myTeamMember = data?.data?.myTeamDetails?.teamMember;
  const captainId = _find(myTeamMember, { is_captain: 0 })?.userdetail?.id;
  const myTeamData = data?.data?.myTeamDetails;
  const [inviteMemberPopup, setInviteMemberPopup] = useState(false);
  const { chatDrawerToggle } = useSelector(
    (state: RootState) => state.commonSlice
  );

  const { pluginData: activePlugins } = useSelector(
    (state: RootState) => state.UserPlugin
  );
  const isTrackLayout = data?.ch?.bio_challenge_type == 'Trek_step';

  const isTeamChallenge = data?.sc?.team === 1;
  const isChatEnabled = activePlugins?.includes('Chat');
  const isDesktopView = isDESKTOP || isLARGE_DESKTOP;
  const isTeamChatAllowed =
    isTrackLayout ||
    data?.ch?.bio_challenge_type == '' ||
    data?.ch?.bio_challenge_type === 'Hydrate' ||
    data?.ch?.bio_challenge_type === 'Mile_layout' ||
    data?.ch?.bio_challenge_type === 'Sleep';
  const shouldShowChat = isChatEnabled && isTeamChallenge && isTeamChatAllowed;
  const chatTitle =
    isTeamChallenge && !isTrackLayout ? 'Team Chat' : 'Company Chat';

  const ChatDrawerToggle = (data: any) => {
    if (!chatDrawerToggle?.stauts) {
      dispatch(
        setChatDrawerToggle({
          chatData: data,
          status: !chatDrawerToggle?.stauts,
          chatType: data?.sc?.team === 1 ? 'team' : 'organization',
        })
      );
    }
  };

  const handleToggleChange = (
    event: React.MouseEvent<HTMLElement>,
    newValue: number | null
  ) => {
    if (newValue === null) {
      return;
    }

    setSelectedValue(newValue);
    onTabChange(newValue);
    router.push(
      `/my-challenges/${data?.challengeDetails?.challenge_id}?${
        data?.ch?.bio_challenge_type
      }&tab=${newValue === null ? 1 : newValue}`
    );
  };

  const showInviteMember =
    tabId !== 1 &&
    data?.sc?.team_created_from === 1 &&
    data?.sc?.team == 1 &&
    _size(myTeamMember) < data?.sc?.teamsize &&
    captainId !== user?.id;

  const handleInvitePopup = () => {
    setInviteMemberPopup(true);
  };

  useEffect(() => {
    if (_size(myTeamMember) >= data?.sc?.teamsize) {
      setInviteMemberPopup(false);
    }
  }, [myTeamMember]);

  return (
    <Fragment>
      <ModalStyled
        open={inviteMemberPopup}
        onClose={() => setInviteMemberPopup(false)}
        width={800}
        closeButton={true}
        title={`${t(
          isTrackLayout
            ? 'Invite Member in Your Team'
            : 'Add Member in Your Team'
        )} ${myTeamData?.tname ? `(${myTeamData.tname})` : ''}`}
        stickyHeader={true}
        refreshList={refreshList}
      >
        <AddInviteMemberPopup
          data={data}
          refreshList={refreshList}
          isTrackLayout={isTrackLayout}
        />
      </ModalStyled>
      {ChallengesHeaderDisplay && <ChallengesHeader data={data} />}
      <Grid container spacing={3}>
        {formContainer && (
          <Grid size={{ xs: 12, sm: 12, md: 12, lg: 12, xl: 4 }}>
            <CardStyled
              IncardTitle={t('Activity Log')}
              height='100%'
              maxHeight={'494px'}
              mb='0px'
            >
              <StyledBox>{formContainer}</StyledBox>
            </CardStyled>
          </Grid>
        )}
        {LogHistoryContainer && (
          // <Grid size={{ xs: 12, md: customSizemd || 8 }}>
          <Grid
            size={{
              xs: 12,
              sm: 12,
              md: 12,
              lg: 12,
              xl: customSizemd || 8,
            }}
          >
            <CardStyled
              height='100%'
              mb='0px'
              maxHeight={isLARGE_DESKTOP ? '494px' : '100%'}
              overflow={'auto'}
            >
              <Fragment>
                <Stack
                  direction={{ xs: 'column', md: 'row' }}
                  justifyContent={'space-between'}
                  width={'100%'}
                  gap={{ xs: '10px', md: '0px' }}
                >
                  <Typography
                    variant='h3'
                    fontWeight={500}
                    color='var(--theme-color)'
                  >
                    {t('Activity History')}
                  </Typography>
                  {LogHistoryFilter}
                </Stack>
                {LogHistoryContainer}
              </Fragment>
            </CardStyled>
          </Grid>
        )}
        {LogContainer && (
          <Grid size={{ xs: 12 }}>
            <CardStyled height='100%' mb='0' IncardTitle={LogContainerTitle}>
              {LogContainer}
            </CardStyled>
          </Grid>
        )}
        {TeamLeaderContainer && (
          <Grid size={{ xs: 12 }}>
            <CardStyled
              height='100%'
              mb='0'
              IncardTitle={'Leaderboard'}
              IncardTitleXS={4}
              ChallengeFilter={
                showTeamsTopButtons ? (
                  <Fragment>
                    <Stack
                      direction='row'
                      spacing={{ xs: 1, sm: 1, md: 2, lg: 2 }}
                      width={'100%'}
                      justifyContent={'flex-end'}
                      alignItems={{ xs: 'center', md: 'right' }}
                    >
                      {shouldShowChat && // fix https://linear.app/zomo-health/issue/ZOMO-578/1-step-challenge-normal-team-chat-option
                        (isDesktopView ? (
                          <Button
                            type={BUTTON_TYPE.SUBMIT}
                            className='outline-primary'
                            text={chatTitle}
                            width={119}
                            radius={8}
                            height={48}
                            onClick={() => ChatDrawerToggle(data)}
                          />
                        ) : (
                          <ActionButton
                            icon={
                              <ChatIcon
                                sx={{
                                  fontSize: '1.2rem',
                                }}
                              />
                            }
                            title={chatTitle}
                            mr='0'
                            onClick={() => ChatDrawerToggle(data)}
                          />
                        ))}

                      {showInviteMember === true &&
                        (isDESKTOP || isLARGE_DESKTOP ? (
                          <Button
                            type={BUTTON_TYPE.BUTTON}
                            className='outline-primary'
                            text={'In Your Team'}
                            width={119}
                            radius={8}
                            onClick={() => handleInvitePopup()}
                            startIcon={<PersonAddAlt1Icon />}
                            height={48}
                            ml={15}
                          />
                        ) : (
                          <ActionButton
                            icon={
                              <PersonAddAlt1Icon
                                sx={{
                                  fontSize: '1.2rem',
                                }}
                              />
                            }
                            title={`${t(
                              isTrackLayout
                                ? 'Invite Member in Your Team'
                                : 'Add Member in Your Team'
                            )}`}
                            mr='0'
                            onClick={() => handleInvitePopup()}
                          />
                        ))}
                      {displayTabs && (
                        <StyledToggleButton
                          value={selectedValue}
                          onChange={handleToggleChange}
                          height={48}
                          options={_map(
                            challengeButtonStatus,
                            ({ id, name }) => ({
                              value: id, // use number directly
                              label: name,
                            })
                          )}
                        />
                      )}
                    </Stack>
                  </Fragment>
                ) : null
              }
            >
              {TeamLeaderContainer}
            </CardStyled>
          </Grid>
        )}
      </Grid>
    </Fragment>
  );
};

export default Challenge4X8Grid;
