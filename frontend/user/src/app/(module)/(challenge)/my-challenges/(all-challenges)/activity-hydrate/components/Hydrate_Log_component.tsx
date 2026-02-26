'use client';

// Libraries
import Grid from '@mui/material/Grid';

// Common Components
import TeamDesign from '../../../components/TeamDesign';
import GroupDesign from '../../../components/GroupDesign';
import LeaderBoard from '../../../components/LeaderBoard';
import Box from '@mui/material/Box';

const Hydrate_Log_component = ({
  data,
  onTabChange,
  type,
  refreshList,
  Leaderboard,
  gridSize,
  Team,
  Group,
}: any) => {
  return (
    <Box>
      <Grid container spacing={{ xs: 2, md: 3, lg: 3 }} mt={2} mb={2}>
        {Leaderboard && (
          <Grid size={gridSize}>
            <LeaderBoard data={data} type={type} />
          </Grid>
        )}

        {Team && (
          <Grid size={gridSize}>
            <TeamDesign data={data} type={type} refreshList={refreshList} />
          </Grid>
        )}

        {Group && (
          <Grid size={gridSize}>
            <GroupDesign data={data} type={type} />
          </Grid>
        )}
      </Grid>
    </Box>
  );
};

export default Hydrate_Log_component;
