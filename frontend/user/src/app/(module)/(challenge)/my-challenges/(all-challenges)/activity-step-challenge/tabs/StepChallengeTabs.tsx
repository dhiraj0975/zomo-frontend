'use client';

// Libraries
import { Fragment, useEffect, useState } from 'react';
import { useRouter, useSearchParams } from 'next/navigation';
// Material-UI Components
import Stack from '@mui/material/Stack';
import Grid from '@mui/material/Grid';

// Common Components
import CardStyled from '@/components/Card';
import ActionButton from '@/components/Table/actionButton';
import Button from '@/components/Button';
import { useSelector, RootState, dispatch } from '@/redux/store';
import { setChatDrawerToggle } from '@/redux/slices/commonSlice';
import TeamDesign from '../../../components/TeamDesign';
import GroupDesign from '../../../components/GroupDesign';
import LeaderBoard from '../../../components/LeaderBoard';
import ChatIcon from '@mui/icons-material/Chat';
import PersonAddAlt1Icon from '@mui/icons-material/PersonAddAlt1';

// Utils
import { BUTTON_TYPE, SCREEN_SOLUTION } from '@common/constants/defaults';
import StyledToggleButton from '@/components/Button/ToggleButton';
import {
  challengeButtonStatus,
  challengeNoTodayButtonStatus,
} from '@common/mocks/challenges';
import _map from 'lodash/map';
import useAuth from '@/contexts/useAuth';
import useMediaQuery from '@mui/material/useMediaQuery';
import _find from 'lodash/find';
import _size from 'lodash/size';
import ModalStyled from '@/components/Modal';
import AddInviteMemberPopup from '../../activity-trek-step/component/AddInviteMemberPopup';
import { getDateFormat } from '@common/helpers/date';
import moment from 'moment';

const StepChallengeTabs = ({ data, onTabChange, type, refreshList }: any) => {
  const [selectedValue, setSelectedValue] = useState<any>(2);
  const { user } = useAuth();
  const searchParams = useSearchParams();
  const router = useRouter();
  const tab: any = searchParams.get('tab');
  const tabId = tab === '1' ? 1 : 2;
  const isDESKTOP = useMediaQuery(SCREEN_SOLUTION.DESKTOP);
  const isLargDESKTOP = useMediaQuery(SCREEN_SOLUTION.LARGE_DESKTOP);
  const myTeamMember = data?.data?.myTeamDetails?.teamMember;
  const captainId = _find(myTeamMember, { is_captain: 0 })?.userdetail?.id;
  const myTeamData = data?.data?.myTeamDetails;
  const [inviteMemberPopup, setInviteMemberPopup] = useState(false);
  const hasEnded =
    getDateFormat(data?.sc?.end_date, 'YYYY-MM-DD') >
    moment().format('YYYY-MM-DD');

  const { chatDrawerToggle } = useSelector(
    (state: RootState) => state.commonSlice
  );
  const { pluginData: activePlugins } = useSelector(
    (state: RootState) => state.UserPlugin
  );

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
      `/my-challenges/${data?.challengeDetails?.challenge_id}?tab=${
        newValue === null ? 1 : newValue
      }`
    );
  };
  const Leaderboard =
    data?.in_ranking === 0 && data?.sc?.leaderboard_setting > 0;
  const Team = data?.sc?.team === 1;
  const Group = data?.sc?.group_status === 1;
  const gridSize = (() => {
    if (Leaderboard && Team && Group) return { xs: 12, sm: 6, md: 4 };
    if (Leaderboard && (Team || Group)) return { xs: 12, sm: 6, md: 6 };
    if (!Leaderboard && Team && Group) return { xs: 12, sm: 6, md: 6 };
    return { xs: 12, sm: 12, md: 12 };
  })();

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
    <CardStyled
      ChallengeFilterMD={6}
      IncardTitlemd={6}
      IncardTitle={'Leaderboard'}
      ChallengeFilter={
        <Fragment>
          <Stack
            direction='row'
            spacing={{ xs: 1, sm: 1, md: 2, lg: 2 }}
            width={'100%'}
            justifyContent={'flex-end'}
            alignItems={{ xs: 'center', md: 'right' }}
          >
            {data?.sc?.team === 1 && // fix https://linear.app/zomo-health/issue/ZOMO-578/1-step-challenge-normal-team-chat-option
              activePlugins?.includes('Chat') &&
              (isDESKTOP || isLargDESKTOP ? (
                <Button
                  type={BUTTON_TYPE.SUBMIT}
                  className='outline-primary'
                  text={'Team Chat'}
                  width={119}
                  radius={8}
                  onClick={() => ChatDrawerToggle(data)}
                  height={48}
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
                  title={data?.sc?.team === 1 ? 'Team Chat' : 'Company Chat'}
                  mr='0'
                  onClick={() => ChatDrawerToggle(data)}
                />
              ))}
            {showInviteMember === true &&
              (isDESKTOP || isLargDESKTOP ? (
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
                  title='Invite Member in Your Team'
                  mr='0'
                  onClick={() => handleInvitePopup()}
                />
              ))}

            <StyledToggleButton
              value={selectedValue}
              onChange={handleToggleChange}
              height={48}
              options={_map(
                hasEnded ? challengeButtonStatus : challengeNoTodayButtonStatus,
                ({ id, name }) => ({
                  value: id, // use number directly
                  label: name,
                })
              )}
            />
          </Stack>
        </Fragment>
      }
    >
      <ModalStyled
        open={inviteMemberPopup}
        onClose={() => setInviteMemberPopup(false)}
        width={800}
        closeButton={true}
        title={`Add Member in Your Team (${myTeamData?.tname})`}
        stickyHeader={true}
        refreshList={refreshList}
      >
        <AddInviteMemberPopup data={data} refreshList={refreshList} />
      </ModalStyled>
      <Grid container spacing={{ xs: 2, md: 3, lg: 3 }} mt={2} mb={2}>
        {Leaderboard && (
          <Grid size={gridSize}>
            <LeaderBoard data={data} type={type} />
          </Grid>
        )}

        {Team && (
          <Grid size={gridSize}>
            <TeamDesign
              data={data}
              type={type}
              refreshList={refreshList}
              showLeaderBoardProgress={data?.in_ranking !== 1}
            />
          </Grid>
        )}

        {Group && (
          <Grid size={gridSize}>
            <GroupDesign data={data} type={type} />
          </Grid>
        )}
      </Grid>
    </CardStyled>
  );
};

export default StepChallengeTabs;
