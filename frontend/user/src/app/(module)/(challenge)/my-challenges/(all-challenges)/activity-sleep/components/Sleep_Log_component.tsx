'use client';

// Libraries
import React, { useState } from 'react';
import _map from 'lodash/map';

// Material-UI Components
import Grid from '@mui/material/Grid';

// Common Components
import TeamDesign from '../../../components/TeamDesign';
import GroupDesign from '../../../components/GroupDesign';
import LeaderBoard from '../../../components/LeaderBoard';

// Utils

const Sleep_Log_component = ({ data, type, refreshList }: any) => {
  const Leaderboard = data?.sc?.leaderboard_setting > 0;
  const Team = data?.sc?.team === 1;
  const Group = data?.sc?.group_status === 1;
  const gridSize = (() => {
    if (Leaderboard && Team && Group) return { xs: 12, sm: 6, md: 4 };
    if (Leaderboard && (Team || Group)) return { xs: 12, sm: 6, md: 6 };
    if (!Leaderboard && Team && Group) return { xs: 12, sm: 6, md: 6 };
    return { xs: 12, sm: 12, md: 12 };
  })();

  return (
    <Grid container spacing={{ xs: 2, md: 3, lg: 3 }} mt={2} mb={2}>
      {Leaderboard && (
        <Grid size={gridSize}>
          <LeaderBoard data={data} type={type} />
        </Grid>
      )}

      {Team && (
        <Grid size={gridSize}>
          <TeamDesign data={data} refreshList={refreshList} />
        </Grid>
      )}

      {Group && (
        <Grid size={gridSize}>
          <GroupDesign data={data} />
        </Grid>
      )}
    </Grid>
  );
};

export default Sleep_Log_component;
