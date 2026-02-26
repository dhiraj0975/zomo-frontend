'use client';

// Libraries
import { Fragment, useEffect, useState } from 'react';

// Material-UI Components
import Grid from '@mui/material/Grid';

// Common Components
import LeaderBoard from '../../../components/LeaderBoard';
import TeamDesign from '../../../components/TeamDesign';
import GroupDesign from '../../../components/GroupDesign';
import _find from 'lodash/find';
import _size from 'lodash/size';

const Weight_progress_TeamAndGroup = ({ data, type, refreshList }: any) => {
  const myTeamMember = data?.data?.myTeamDetails?.teamMember;
  const [inviteMemberPopup, setInviteMemberPopup] = useState(false);

  const Leaderboard =
    data?.sc?.leaderboard_setting > 0 && data?.sc?.display_ranking === 'Yes';
  const Team = data?.sc?.team === 1;
  const Group =
    data?.sc?.group_status === 1 && data?.sc?.display_ranking === 'Yes';
  const gridSize = (() => {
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
      <Grid container spacing={{ xs: 2, md: 3, lg: 3 }} mt={2} mb={2}>
        {Leaderboard && (
          <Grid size={gridSize}>
            <LeaderBoard data={data} type={type} isWeightCh={true} />
          </Grid>
        )}

        {Team && (
          <Grid size={gridSize}>
            <TeamDesign
              data={data}
              type={type}
              refreshList={refreshList}
              isWeightCh={true}
            />
          </Grid>
        )}

        {Group && (
          <Grid size={gridSize}>
            <GroupDesign data={data} type={type} isWeightCh={true} />
          </Grid>
        )}
      </Grid>
    </Fragment>
  );
};

export default Weight_progress_TeamAndGroup;
