import CardStyled from '@/components/Card';
import ToolBar from '@/components/ToolBar/ToolBar';
import ChipStyled from '@/components/Chip';
import Stack from '@mui/material/Stack';
import Typography from '@mui/material/Typography';
import CircularChart from '@/components/CircularChart';
import _map from 'lodash/map';
import _round from 'lodash/round';
import _slice from 'lodash/slice';

const HealthyHabitActivityCh = ({ data }: any) => {
  return (
    <CardStyled width='100%'>
      <ToolBar
        currentTitle={data?.challengeDetails?.customname}
        href={`my-challenges/${data?.challengeDetails?.challenge_id}?${data?.ch?.bio_challenge_type}`}
        customName='View Challenge'
        id='healthy-habit-activity-challenge'
      />
      <Stack gap={{ xs: 1.75, sm: 3 }}>
        {_map(data?.data?.Challengehealthactivities, (item: any, index) => (
          <CardStyled
            key={index}
            width='100%'
            height='auto'
            boxShadow='none'
            mb={'0'}
            backgroundColor='var(--module-card-back-color)'
          >
            <Stack
              direction='row'
              alignItems='center'
              justifyContent='space-between'
            >
              <Stack gap={1}>
                <ChipStyled
                  label={
                    item?.complete && item?.complete === 1
                      ? 'complete'
                      : 'Incomplete'
                  }
                  width='fit-content'
                />

                <Typography
                  variant='body2'
                  fontWeight={500}
                  color='var(--card-text-color)'
                >
                  {item?.name}
                </Typography>
              </Stack>
              <Stack>
                <CircularChart
                  value={
                    item?.complete === 1
                      ? 100
                      : _round(item?.acprogress, 1) || 0
                  }
                  strokeColor={'var(--progress-bar-color)'}
                  width='60px'
                  height='60px'
                  PercentageSize='0.875rem'
                  margin='0'
                />
              </Stack>
            </Stack>
          </CardStyled>
        ))}
      </Stack>
    </CardStyled>
  );
};

export default HealthyHabitActivityCh;
