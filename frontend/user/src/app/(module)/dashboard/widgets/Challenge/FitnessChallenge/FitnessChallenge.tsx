import CardStyled from '@/components/Card';
import ToolBar from '@/components/ToolBar/ToolBar';
import Box from '@mui/material/Box';
import Stack from '@mui/material/Stack';
import Typography from '@mui/material/Typography';
import Grid from '@mui/material/Grid';
import { useTranslation } from '@/contexts/LangContext';
import _map from 'lodash/map';
import { NoDataFoundSvg } from '@/images/common/comminSvgFile';

const FitnessChallenge = ({ data }: any) => {
  const { t } = useTranslation();

  return (
    <CardStyled width='100%'>
      <ToolBar
        id='fitness-challenge'
        currentTitle={data?.challengeDetails?.customname}
        href={`my-challenges/${data?.challengeDetails?.challenge_id}?${data?.ch?.bio_challenge_type}`}
        customName='View Challenge'
      />
      <Grid container spacing={{ xs: 1.75, md: 3 }}>
        {data?.data?.ftactivity?.length === 0 ? (
          <Grid size={{ xs: 12 }}>
            <Box
              sx={{
                display: 'flex',
                justifyContent: 'center',
                alignItems: 'center',
                height: '235px',
                flexDirection: 'column',
              }}
            >
              <NoDataFoundSvg line1='No Activity' line2='Available' />
            </Box>
          </Grid>
        ) : (
          _map(data?.data?.ftactivity, ({ alphabet, status }, index) => (
            <Grid size={{ xs: 3, sm: 1.5, md: 2, lg: 1.5 }} key={index}>
              <Stack justifyContent='center' alignItems='center'>
                <Box
                  sx={{
                    width: '4.688rem',
                    height: '4.688rem',
                    borderRadius: '50%',
                    padding: '1.5rem',
                    textAlign: 'center',
                    backgroundColor:
                      status === 1
                        ? 'var(--primary-button-background-color)'
                        : 'var( --fitness-cards-background-color)',
                  }}
                >
                  <Typography
                    variant='h2'
                    fontWeight={400}
                    color={
                      status === 1
                        ? 'var(--card-background-color)'
                        : 'var(--module-card-light-text-color)'
                    }
                    margin='auto'
                  >
                    {t(alphabet)}
                  </Typography>
                </Box>
              </Stack>
            </Grid>
          ))
        )}
      </Grid>
    </CardStyled>
  );
};

export default FitnessChallenge;
