import CardStyled from '@/components/Card';
import ToolBar from '@/components/ToolBar/ToolBar';
import Stack from '@mui/material/Stack';
import Typography from '@mui/material/Typography';
import Grid from '@mui/material/Grid';
import CircularChart from '@/components/CircularChart';
import { useTranslation } from '@/contexts/LangContext';
import _map from 'lodash/map';

const mockData = [
  { name: 'Endurance', value: 66 },
  { name: 'Strength Training', value: 31 },
  { name: 'Endurance', value: 17 },
];

const OlympicChallenge = ({ data }: any) => {
  const { t } = useTranslation();
  const maxPercentage = 100;

  const strokeDasharrayValues = _map(mockData, (item) => {
    const strokePercentage = item?.value > 0 ? Math.abs(item?.value) : 0;
    return `${strokePercentage}, ${maxPercentage}`;
  });

  const colorThresholds = {
    high: 50,
    medium: 30,
    low: 10,
  };

  const getColor = (percentage: number) => {
    if (percentage >= colorThresholds.high) {
      return '#066CFF';
    } else if (percentage >= colorThresholds.medium) {
      return '#FF8B26';
    } else if (percentage >= colorThresholds.low) {
      return '#B745FF';
    } else {
      return '#D9214E';
    }
  };

  return (
    <CardStyled width='100%'>
      <ToolBar
        id='olympic-challenge'
        currentTitle={data?.challengeDetails?.customname}
        href={`my-challenges/${data?.challengeDetails?.challenge_id}?${data?.ch?.bio_challenge_type}`}
        customName='View Challenge'
      />
      <Grid container spacing={{ xs: 2, md: 3 }}>
        {_map(data?.data?.acweeks, (item, index) => (
          <Grid size={{ xs: 6, lg: 4 }} key={index}>
            <Stack
              justifyContent='space-around'
              textAlign='center'
              className='single-chart'
              key={index}
              gap={{ xs: '14px', md: '24px' }}
            >
              <CircularChart
                value={item?.progress}
                strokeColor={getColor(item?.progress)}
                width={'150px'}
                height={'150px'}
                margin='auto'
              />
              <Typography
                fontWeight={500}
                noWrap
                color='var(--body-text-color)'
              >
                {t(item?.activity_name)}
              </Typography>
            </Stack>
          </Grid>
        ))}
      </Grid>
    </CardStyled>
  );
};

export default OlympicChallenge;
