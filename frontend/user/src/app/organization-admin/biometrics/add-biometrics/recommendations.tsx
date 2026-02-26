// Libraries
import Box from '@mui/material/Box';
import Typography from '@mui/material/Typography';
import Grid from '@mui/material/Grid';

// Common Components
import Input from '@/components/Input';
import PageContainer from '@/components/Container/pageContainer';

// Utils
import { useTranslation } from '@/contexts/LangContext';

const Recommendations = ({ formik }: any) => {
  const { t } = useTranslation();

  return (
    <PageContainer moduleTitle='' pageTitle='' plugin='' padding='0'>
      <Typography
        variant='body2'
        fontWeight={500}
        color='var(--color-button-background-alt)'
        borderBottom='1px solid var(--input-border-color)'
        padding={2}
      >
        {t('Recommendations')}
      </Typography>
      <Box padding={2} paddingTop={0}>
        <Grid container columnSpacing={2.5}>
          <Grid size={{ xs: 12, sm: 6, md: 4 }}>
            <Input
              formik={formik}
              type='text'
              name='recommendations.physicianFollowVisit'
              value={formik?.values?.recommendations?.physicianFollowVisit}
              label='Physician Follow-up Visit'
              mb={16}
            />
          </Grid>
          <Grid size={{ xs: 12, sm: 6, md: 4 }}>
            <Input
              formik={formik}
              type='text'
              name='recommendations.talkToCoach'
              value={formik?.values?.recommendations?.talkToCoach}
              label='Talk to a Coach'
              mb={16}
            />
          </Grid>
          <Grid size={{ xs: 12, sm: 6, md: 4 }}>
            <Input
              formik={formik}
              type='text'
              name='recommendations.joinAChallenge'
              value={formik?.values?.recommendations?.joinAChallenge}
              label='Join a Challenge'
              mb={16}
            />
          </Grid>
          <Grid size={{ xs: 12, sm: 6, md: 4 }}>
            <Input
              formik={formik}
              type='text'
              name='recommendations.learnMore'
              value={formik?.values?.recommendations?.learnMore}
              label='Learn More'
              mb={16}
            />
          </Grid>
        </Grid>
      </Box>
    </PageContainer>
  );
};

export default Recommendations;
