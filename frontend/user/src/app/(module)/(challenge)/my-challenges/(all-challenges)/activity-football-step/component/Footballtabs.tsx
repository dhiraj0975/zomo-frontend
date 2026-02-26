'use client';

// Material-UI Components
import Grid from '@mui/material/Grid';

// Common Components
import CardStyled from '@/components/Card';
import TeamDesign from '../../../components/TeamDesign';
import GroupDesign from '../../../components/GroupDesign';
import LeaderBoard from '../../../components/LeaderBoard';

const FootballTeamCard: any = ({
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
    <div>
      <Grid container spacing={{ xs: 2, md: 3, lg: 3 }} mt={2} mb={2}>
        {Team && (
          <Grid size={gridSize}>
            <TeamDesign
              data={data}
              type={type}
              refreshList={refreshList}
              ranking={true}
              isTrackLayout={true}
            />
          </Grid>
        )}

        {Group && (
          <Grid size={gridSize}>
            <GroupDesign
              data={data}
              type={type}
              ranking={true}
              isTrackLayout={true}
            />
          </Grid>
        )}
      </Grid>
    </div>
  );
};

export default FootballTeamCard;
