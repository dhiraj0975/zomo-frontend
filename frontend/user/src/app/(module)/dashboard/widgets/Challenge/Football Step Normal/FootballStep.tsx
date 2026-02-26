import CardStyled from '@/components/Card';
import Box from '@mui/material/Box';
import Typography from '@mui/material/Typography';
import Grid from '@mui/material/Grid';
import ToolBar from '@/components/ToolBar/ToolBar';
import { useTranslation } from '@/contexts/LangContext';
import _map from 'lodash/map';
import FallbackImage from '@/components/FallBackImage';

const FootballStep = ({ data }: any) => {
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

  const { t } = useTranslation();

  return (
    <CardStyled width='100%'>
      <ToolBar
        id='football-challenge'
        currentTitle={data?.challengeDetails?.customname}
        href={`my-challenges/${data?.challengeDetails?.challenge_id}?${data?.ch?.bio_challenge_type}`}
        customName='View Challenge'
      />
      <Grid container rowSpacing={1.75} spacing={{ xs: 1.75, sm: 3 }}>
        {_map(data?.data?.dashboardData, (item, index) => {
          const activity = item?.activityName;

          const isEnabled =
            (activity === 'Walking' && data?.sc?.s_walking === 1) ||
            (activity === 'Running' && data?.sc?.s_running === 1) ||
            (activity === 'Cycling' && data?.sc?.s_cycling === 1) ||
            (activity === 'Swimming' && data?.sc?.s_swimming === 1);

          if (!isEnabled) return null;

          const cardData: any = getCardData(activity, item?.steps);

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
                {t(cardData?.calorie)} {t('Steps')}
              </Typography>
            </Grid>
          );
        })}
      </Grid>
    </CardStyled>
  );
};

export default FootballStep;
