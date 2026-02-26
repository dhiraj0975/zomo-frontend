'use client';

// Libraries
import { Fragment, useEffect, useState } from 'react';
import { useRouter, useSearchParams } from 'next/navigation';

// Material-UI Components
import Grid from '@mui/material/Grid';

// Common Components
import TeamDesign from '../../../components/TeamDesign';
import GroupDesign from '../../../components/GroupDesign';
import LeaderBoard from '../../../components/LeaderBoard';
import TrekChallengeWeekLayout from './TrekChallengeWeekLayout';
import _map from 'lodash/map';
import _size from 'lodash/size';
import _find from 'lodash/find';

// Utils
import AddInviteMemberPopup from './AddInviteMemberPopup';
import ModalStyled from '@/components/Modal';

const TrekChallengeTabs = ({ data, onTabChange, type, refreshList }: any) => {
  const searchParams = useSearchParams();
  const tab: any = searchParams.get('tab');
  const tabId = tab === '1' ? 1 : 2;
  const myTeamMember = data?.data?.myTeamDetails?.teamMember;
  const myTeamData = data?.data?.myTeamDetails;
  const [inviteMemberPopup, setInviteMemberPopup] = useState(false);

  const Leaderboard =
    data?.sc?.leaderboard_setting === 1 || data?.sc?.leaderboard_setting === 3;
  const Team = data?.sc?.team === 1;
  const Group = data?.sc?.group_status === 1;
  const weekGridSize = (() => {
    if (!Team && !Group) {
      if (Leaderboard) return { xs: 12, sm: 12, md: 8 };
      return { xs: 12, sm: 12, md: 12 };
    }
    return null;
  })();

  const gridSize = (() => {
    if (weekGridSize) return { xs: 12, sm: 12, md: 4 };
    if (Leaderboard && Team && Group) return { xs: 12, sm: 6, md: 4 };
    if (Leaderboard && (Team || Group)) return { xs: 12, sm: 6, md: 6 };
    if (!Leaderboard && Team && Group) return { xs: 12, sm: 6, md: 6 };
    return { xs: 12, sm: 12, md: 12 };
  })();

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
        title={`Invite Member in Your Team (${myTeamData?.tname})`}
        stickyHeader={true}
      >
        <AddInviteMemberPopup
          data={data}
          refreshList={refreshList}
          isTrackLayout={true}
        />
      </ModalStyled>

      <Grid container spacing={{ xs: 2, md: 3, lg: 3 }} mt={2} mb={2}>
        {Leaderboard && (
          <Grid size={gridSize}>
            <LeaderBoard data={data} type={type} height={'100%'} />
          </Grid>
        )}

        {Team ? (
          <Grid size={gridSize}>
            <TeamDesign
              data={data}
              type={type}
              refreshList={refreshList}
              isTrackLayout
              isTrekCh
              showLeaderBoardProgress={false}
            />
          </Grid>
        ) : (
          <Grid size={weekGridSize || gridSize}>
            <TrekChallengeWeekLayout data={data} tabId={tabId} />
          </Grid>
        )}

        {Group && (
          <Grid size={gridSize}>
            <GroupDesign data={data} type={type} isTrekCh />
          </Grid>
        )}
      </Grid>
    </Fragment>
  );
};

export default TrekChallengeTabs;
