import Box from '@mui/material/Box';
import ListItem from '@mui/material/ListItem';
import Avatar from '@mui/material/Avatar';
import Grid from '@mui/material/Grid';
import ListItemAvatar from '@mui/material/ListItemAvatar';
import Typography from '@mui/material/Typography';
import CardStyled from '@/components/Card';
import ToolBar from '@/components/ToolBar/ToolBar';
import ListItemText from '@mui/material/ListItemText';
import { useTranslation } from '@/contexts/LangContext';
import _map from 'lodash/map';
import FallbackImage from '@/components/FallBackImage';
import ProgressBar from '@/components/ProgressBar';
import CheckpointWiseCh from '../CheckpointWiseCh/CheckpointWiseCh';

const StepChallenge = ({ data }: any) => {
  const { t } = useTranslation();

  const getCardData = (activityName: string, steps: number) => {
    const defaultData = {
      activity: '',
      calorie: '',
      icon: '',
      height: 60,
      textColor: '',
      backColor: '',
    };

    switch (activityName) {
      case 'Swimming':
        return {
          activity: 'Swimming',
          calorie: steps,
          icon: `/images/icons/blood.gif`,

          textColor: '#1E81FF',
          backColor: '#CDE2FF',
        };
      case 'Walking':
        return {
          activity: 'Walking',
          calorie: steps,
          icon: `/images/icons/walking.gif`,
          textColor: '#da8f16',
          backColor: '#F7EFE3',
        };
      case 'Cycling':
        return {
          activity: 'Cycling',
          calorie: steps,
          icon: 'images/icons/fast_bike.gif',
          textColor: '#007DB4',
          backColor: '#DDE9EF',
        };
      case 'Running':
        return {
          activity: 'Running',
          calorie: steps,
          icon: `/images/icons/running.gif`,
          textColor: '#F27935',
          backColor: '#F9EAEB',
        };
      default:
        return defaultData;
    }
  };
  return (
    <CardStyled width='100%'>
      <ToolBar
        id={
          data?.sc?.ft_average_per_week !== 2
            ? 'step-challenge'
            : 'checkpoint-step-challenge'
        }
        currentTitle={data?.challengeDetails?.customname}
        href={`my-challenges/${data?.challengeDetails?.challenge_id}?${data?.ch?.bio_challenge_type}`}
        customName='View Challenge'
        mb={data?.sc?.ft_average_per_week !== 2 ? '18px' : '0px'}
      />

      {data?.sc?.ft_average_per_week !== 2 ? (
        <Grid container rowSpacing={1.75} spacing={{ xs: 1.75, sm: 3 }}>
          <Grid size={{ xs: 12, sm: 12, md: 12 }}>
            <ProgressBar
              progress={data?.data?.progress || 0}
              height={8}
              leftText={`${data?.data?.progress || 0}% ${t('Completed')}`}
              bottomLeftText={`${(
                data?.data?.completedsteps || 0
              ).toLocaleString()} ${t('Steps Completed')}`}
              bottomRightText={`${(
                data?.data?.totalsteps || 0
              ).toLocaleString()} ${t('Total Steps Required')}`}
            />
          </Grid>
          {_map(data?.data?.dashboardData, (item, index) => {
            const cardData: any = getCardData(item?.activityName, item?.steps);
            return (
              <Grid
                sx={{
                  boxShadow: 'none',
                  p: { xs: 2, sm: 3 },
                  borderRadius: '10px',
                  backgroundColor: 'var(--module-card-back-color)',
                }}
                key={index}
                size={{ xs: 6, sm: 3, md: 6, lg: 3 }}
              >
                <Box
                  sx={{
                    display: 'flex',
                    justifyContent: 'center',
                    alignItems: 'center',
                    width: { xs: '42px', sm: '4rem' },
                    height: { xs: '42px', sm: '4rem' },
                    backgroundColor: `${cardData?.backColor}!important`,
                    maxHeight: '100%',
                    borderRadius: '50%',
                    marginBottom: { xs: 1.25, sm: 3 },
                    img: {
                      width: { xs: '40px', sm: '40px' },
                      height: { xs: '40px', sm: '40px' },
                    },
                  }}
                >
                  <FallbackImage
                    height={60}
                    width={60}
                    src={cardData?.icon}
                    alt={cardData?.activity}
                    unoptimized
                  />
                </Box>
                <Typography mb={{ xs: 0.5, sm: 1 }}>
                  {t(cardData?.activity)}
                </Typography>
                <Typography
                  variant='body2'
                  fontSize={'1rem'}
                  color={cardData?.textColor}
                >
                  {cardData?.calorie || 0} {t('Steps')}
                </Typography>
              </Grid>
            );
          })}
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
                leftText={data?.data?.myTeamDetails?.completedsteps_str}
                rightText={data?.data?.myTeamDetails?.dailysteps_str}
                bottomLeftText={data?.data?.myTeamDetails?.bottomLeftText}
                bottomRightText={data?.data?.myTeamDetails?.bottomRightText}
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
                leftText={data?.data?.myGroupDetails?.completedsteps_str}
                rightText={data?.data?.myGroupDetails?.dailysteps_str}
                bottomLeftText={data?.data?.myGroupDetails?.bottomLeftText}
                bottomRightText={data?.data?.myGroupDetails?.bottomRightText}
              />
            </Grid>
          )}
        </Grid>
      ) : (
        <CheckpointWiseCh data={data} />
      )}
    </CardStyled>
  );
};

export default StepChallenge;
