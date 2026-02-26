// Libraries
import Box from '@mui/material/Box';
import Typography from '@mui/material/Typography';
import Grid from '@mui/material/Grid';
import styled from '@emotion/styled';

// Common Components
import Input from '@/components/Input';

const Wrapper = styled(Box)`
  border-radius: 10px;
  border: 1px solid var(--color-common-border);
  margin-bottom: 20px;
`;

const Recommendations = ({ formik }: any) => {
  return (
    <Wrapper>
      <Typography
        variant='body1'
        fontSize={16}
        color='var(--color-button-background-alt)'
        borderBottom='1px solid var(--color-common-border)'
        padding={2}
      >
        Recommendations
      </Typography>
      <Box padding={2}>
        <Grid container columnSpacing={2.5}>
          <Grid size={{ xs: 12, sm: 6, md: 4 }}>
            <Input
              formik={formik}
              type='text'
              name='recommendations.physicianFollowVisit'
              value={formik?.values?.recommendations?.physicianFollowVisit}
              label='Physician Follow-up Visit'
              marginBottom={15}
            />
          </Grid>
          <Grid size={{ xs: 12, sm: 6, md: 4 }}>
            <Input
              formik={formik}
              type='text'
              name='recommendations.talkToCoach'
              value={formik?.values?.recommendations?.talkToCoach}
              label='Talk to a Coach'
              marginBottom={15}
            />
          </Grid>
          <Grid size={{ xs: 12, sm: 6, md: 4 }}>
            <Input
              formik={formik}
              type='text'
              name='recommendations.joinAChallenge'
              value={formik?.values?.recommendations?.joinAChallenge}
              label='Join a Challenge'
              marginBottom={15}
            />
          </Grid>
          <Grid size={{ xs: 12, sm: 6, md: 4 }}>
            <Input
              formik={formik}
              type='text'
              name='recommendations.learnMore'
              value={formik?.values?.recommendations?.learnMore}
              label='Learn More'
              marginBottom={15}
            />
          </Grid>
        </Grid>
      </Box>
    </Wrapper>
  );
};

export default Recommendations;
