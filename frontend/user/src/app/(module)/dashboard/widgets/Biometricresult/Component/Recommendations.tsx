import Grid from '@mui/material/Grid';
import Box from '@mui/material/Box';
import Typography from '@mui/material/Typography';
import ArrowForwardIosIcon from '@mui/icons-material/ArrowForwardIos';
import LocalHospitalIcon from '@mui/icons-material/LocalHospital';
import PersonIcon from '@mui/icons-material/Person';
import EmojiEventsIcon from '@mui/icons-material/EmojiEvents';
import MenuBookIcon from '@mui/icons-material/MenuBook';
import ArrowRightAltIcon from '@mui/icons-material/ArrowRightAlt';
import _map from 'lodash/map';
import { useTranslation } from '@/contexts/LangContext';

export const Recommendations = ({ widgetbiosetting }: any) => {
  const { t } = useTranslation();
  if (!widgetbiosetting) return null;
  const recommendations = [
    {
      label: 'Physician follow-up visit',
      icon: (
        <LocalHospitalIcon
          fontSize='large'
          sx={{ color: 'var(--theme-color)' }}
        />
      ),
      linkKey: 'is_physician_follow',
    },
    {
      label: 'Talk to a coach',
      icon: (
        <PersonIcon fontSize='large' sx={{ color: 'var(--theme-color)' }} />
      ),
      linkKey: 'is_talk_to_coach',
    },
    {
      label: 'Join a challenge',
      icon: (
        <EmojiEventsIcon
          fontSize='large'
          sx={{ color: 'var(--theme-color)' }}
        />
      ),
      linkKey: 'is_join_challenge',
    },
    {
      label: 'Learn More',
      icon: (
        <MenuBookIcon fontSize='large' sx={{ color: 'var(--theme-color)' }} />
      ),
      linkKey: 'is_learn_more',
    },
  ];

  return (
    <Box mt={2}>
      {/* Header */}

      <Typography fontSize='1rem' fontWeight={700} mb={1}>
        {t('Recommendations')}
      </Typography>

      {/* Cards */}
      <Grid container spacing={2}>
        {_map(recommendations, (rec, index) => {
          const link = widgetbiosetting?.[rec.linkKey] || '#';
          const disabled = !widgetbiosetting?.[rec.linkKey];

          return (
            <Grid size={{ xs: 12, sm: 6, md: 3 }} key={index}>
              <Box
                display='flex'
                flexDirection={'column'}
                gap={1.5}
                p={1.5}
                border='1px solid #959CA9'
                borderRadius={1}
                bgcolor='var(--card-background-color)'
                sx={{
                  cursor: disabled ? 'default' : 'pointer',
                  '&:hover': {
                    borderColor: 'var(--theme-color)',
                    backgroundColor: 'var(--theme-opacity-20)',
                  },
                }}
                component='a'
                href={link}
                // target='_blank'
                rel='noopener noreferrer'
              >
                {/* Left */}
                {rec.icon}
                <Box
                  display='flex'
                  alignItems='center'
                  justifyContent='space-between'
                  gap={1.5}
                >
                  <Typography
                    fontSize='0.875rem'
                    sx={{ color: 'var(--theme-color)' }}
                  >
                    {t(rec?.label)}
                  </Typography>
                  <ArrowRightAltIcon
                    fontSize='small'
                    sx={{ color: 'var(--theme-color)' }}
                  />
                </Box>
              </Box>
            </Grid>
          );
        })}
      </Grid>
    </Box>
  );
};
