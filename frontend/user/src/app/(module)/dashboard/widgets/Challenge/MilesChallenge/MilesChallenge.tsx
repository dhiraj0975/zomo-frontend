import CardStyled from '@/components/Card';
import ActiveShapePieChart from '@/components/Charts/ActiveShapePieChart';
import ToolBar from '@/components/ToolBar/ToolBar';
import Grid from '@mui/material/Grid';
import Stack from '@mui/material/Stack';
import Typography from '@mui/material/Typography';
import ListItem from '@mui/material/ListItem';
import ListItemAvatar from '@mui/material/ListItemAvatar';
import ListItemText from '@mui/material/ListItemText';
import Avatar from '@mui/material/Avatar';
import Box from '@mui/material/Box';
import styled from '@emotion/styled';
import useDynamicHeight from '../useDynamicHeight';
import { useTranslation } from '@/contexts/LangContext';
import ProgressBar from '@/components/ProgressBar';
import { getSingularPluralLabel } from '@common/helpers/defaults';

const StyledDiv = styled(Box)`
  background-color: var(--module-card-back-color);
  padding: 14px;
  border-radius: 12px;
  width: 100%;
`;

const MilesChallenge: any = ({ data }: any) => {
  const { t } = useTranslation();

  return (
    <CardStyled width='100%'>
      <ToolBar
        id='mile-challenge'
        currentTitle={data?.challengeDetails?.customname}
        href={`my-challenges/${data?.challengeDetails?.challenge_id}?${data?.ch?.bio_challenge_type}`}
        customName='View Challenge'
      />
      <Grid container spacing={2}>
        <Grid size={{ xs: 12, sm: 6, md: 6, lg: 5 }}>
          {data?.data?.totalstepscompleted !== 0 ? (
            <ActiveShapePieChart
              Completedvale={data?.data?.totalstepscompleted}
              totalvalue={data?.data?.totalstepscompleted}
              goalValue={
                data?.data?.totalsteps - data?.data?.totalstepscompleted || 1
              }
              goalText='Goal Steps'
              centerText={getSingularPluralLabel(
                data?.data?.totalstepscompleted,
                t('Miles Completed'),
                t('Mile Completed')
              )}
              innerR={75}
              outerR={90}
              hideOuterText={true}
            />
          ) : (
            <ActiveShapePieChart
              Completedvale={data?.data?.completedsteps || 1}
              goalValue={data?.data?.remainsteps || 0}
              totalvalue={data?.data?.totalsteps || 0}
              innerR={75}
              outerR={90}
              centerText={getSingularPluralLabel(
                data?.data?.totalsteps,
                t('Total Miles Required'),
                t('Total Mile Required')
              )}
              hideOuterText={true}
            />
          )}
        </Grid>
        <Grid
          size={{ xs: 12, sm: 6, md: 6, lg: 7 }}
          sx={{ alignItems: 'center', display: 'flex' }}
        >
          <Stack direction={'row'} width={'100%'} gap={{ xs: 1.75, md: 2 }}>
            <StyledDiv>
              <Typography
                variant='h1'
                fontWeight={500}
                color='var(--primary-button-background-color)'
                noWrap
              >
                {(
                  data?.data?.totalsteps - data?.data?.totalstepscompleted
                )?.toLocaleString('en-US') || 0}
              </Typography>
              <Typography
                mt={1}
                fontSize={{ xs: '12px', md: '1rem' }}
                color='var(--module-card-light-text-color)'
              >
                {getSingularPluralLabel(
                  data?.data?.totalsteps - data?.data?.totalstepscompleted,
                  t('More Miles To Goal'),
                  t('More Mile To Goal')
                )}
              </Typography>
            </StyledDiv>

            <StyledDiv>
              <Typography
                variant='h1'
                fontWeight={500}
                color='var(--primary-button-background-color)'
                noWrap
              >
                {data?.data?.dailysteps || 0}
              </Typography>
              <Typography
                mt={1}
                fontSize={{ xs: '12px', md: '1rem' }}
                color='var(--module-card-light-text-color)'
              >
                {getSingularPluralLabel(
                  data?.data?.dailysteps,
                  `${
                    data?.sc?.rank_type === 'average_steps' ? t('Avg.') : ''
                  } ${t('Daily Miles Required')}`,
                  `${
                    data?.sc?.rank_type === 'average_steps' ? t('Avg.') : ''
                  } ${t('Daily Mile Required')}`
                )}
              </Typography>
            </StyledDiv>
          </Stack>
        </Grid>
        {data?.data?.myTeamDetails && data?.data?.myTeamDetails?.tname && (
          <Grid size={{ xs: 12, sm: 12, md: 12 }}>
            <ListItem
              disableGutters
              disablePadding
              sx={{ gap: { xs: 1, md: 1.75 }, mb: 2, mt: 1 }}
            >
              <ListItemAvatar sx={{ minWidth: 0 }}>
                <Avatar
                  sx={{
                    width: { xs: 40, md: 60 },
                    height: { xs: 40, md: 60 },
                  }}
                  alt={data?.data?.myTeamDetails?.tname}
                  src={data?.data?.myTeamDetails?.logo}
                />
              </ListItemAvatar>
              <ListItemText
                slotProps={{
                  primary: {
                    sx: {
                      fontSize: '1.125rem',
                      fontWeight: 500,
                    },
                  },
                }}
                primary={data?.data?.myTeamDetails?.tname}
              />
            </ListItem>
            <ProgressBar
              progress={data?.data?.myTeamDetails?.progress || 0}
              height={8}
              leftText={data?.data?.myTeamDetails?.leftText}
              rightText={data?.data?.myTeamDetails?.bottomRightText}
            />
          </Grid>
        )}
        {data?.data?.myGroupDetails && data?.data?.myGroupDetails?.name && (
          <Grid size={{ xs: 12, sm: 12, md: 12 }}>
            <ListItem
              disableGutters
              disablePadding
              sx={{ gap: { xs: 1, md: 1.75 }, mb: 2, mt: 1 }}
            >
              <ListItemAvatar sx={{ minWidth: 0 }}>
                <Avatar
                  sx={{
                    width: { xs: 40, md: 60 },
                    height: { xs: 40, md: 60 },
                  }}
                  alt={data?.data?.myGroupDetails?.name}
                  src={data?.data?.myGroupDetails?.logo}
                />
              </ListItemAvatar>
              <ListItemText
                slotProps={{
                  primary: {
                    sx: {
                      fontSize: '1.125rem',
                      fontWeight: 500,
                    },
                  },
                }}
                primary={data?.data?.myGroupDetails?.name}
              />
            </ListItem>
            <ProgressBar
              progress={data?.data?.myGroupDetails?.progress || 0}
              height={8}
              leftText={data?.data?.myGroupDetails?.leftText}
              rightText={data?.data?.myGroupDetails?.bottomRightText}
            />
          </Grid>
        )}
      </Grid>
    </CardStyled>
  );
};

export default MilesChallenge;
