import CardStyled from '@/components/Card';
import ToolBar from '@/components/ToolBar/ToolBar';
import Box from '@mui/material/Box';
import useMediaQuery from '@mui/material/useMediaQuery';
import Typography from '@mui/material/Typography';
import _map from 'lodash/map';
import _isEmpty from 'lodash/isEmpty';
import { tooltipProps } from '@/components/Charts/TooltipConfig';
import {
  BarChart,
  Bar,
  XAxis,
  Tooltip,
  ResponsiveContainer,
  YAxis,
} from 'recharts';
import { SCREEN_SOLUTION } from '@common/constants/defaults';
import { useTranslation } from '@/contexts/LangContext';

interface CustomTooltipProps {
  active?: boolean;
  payload?: any;
  label?: string;
}

const CustomGraphTooltip: React.FC<CustomTooltipProps> = ({
  active,
  payload,
  label = '',
}) => {
  const { t } = useTranslation();
  if (active && payload && payload.length) {
    const progressPayload = payload[0];

    if (progressPayload) {
      return (
        <Box className='custom-tooltip' sx={tooltipProps?.custom}>
          <Typography variant='caption' className='label'>
            {t(label)}
          </Typography>
          <Typography
            className='progress'
            fontSize={'0.75rem'}
            color={'var(--theme-color)'}
          >{`${t('Progress')}: ${
            progressPayload?.payload?.fullname
          }`}</Typography>
        </Box>
      );
    }
  }

  return null;
};

const SleepChallenge = ({ data }: any) => {
  const isMobile = useMediaQuery(SCREEN_SOLUTION.MOBILE);

  const dataset = _map(data?.data?.Allentries, (item: any) => {
    return {
      name: item?.collectionDate_Trans,
      value: parseInt(item?.water.split(' ')[0]),
      fullname: item?.water,
    };
  });

  const placeholderData = [
    { date: '', key: 0 },
    { date: '', key: 0 },
    { date: '', key: 0 },
    { date: '', key: 0 },
    { date: '', key: 0 },
    { date: '', key: 0 },
    { date: '', key: 0 },
  ];

  return (
    <CardStyled width='100%'>
      <ToolBar
        id='sleep-challenge'
        currentTitle={data?.challengeDetails?.customname}
        href={`my-challenges/${data?.challengeDetails?.challenge_id}?${data?.ch?.bio_challenge_type}`}
        customName='View Challenge'
      />

      <Box height={{ xs: 200, md: 346 }}>
        <ResponsiveContainer width={'100%'} height={'100%'}>
          <BarChart
            data={_isEmpty(dataset) ? placeholderData : dataset}
            barSize={isMobile ? 6 : 10}
            margin={{
              top: 0,
              left: -15,
              right: 0,
              bottom: 0,
            }}
          >
            <XAxis
              tick={{ fontSize: '12px', fill: 'var(--body-text-color)' }}
              dataKey='name'
              fontSize={14}
              fontWeight={400}
              fill='var(--body-text-color)'
            />
            <YAxis
              tick={{ fontSize: '12px', fill: 'var(--body-text-color)' }}
              fontSize={14}
              fontWeight={400}
              fill='var(--body-text-color)'
              tickFormatter={(value) => `${value}`}
              {...(_isEmpty(dataset) && { ticks: [0, 1, 2, 3, 4, 5] })}
              domain={_isEmpty(dataset) ? [0, 5] : [0, 'auto']}
            />
            <Tooltip content={<CustomGraphTooltip />} {...tooltipProps} />
            <Bar
              dataKey='value'
              fill='var(--theme-color)'
              minPointSize={2}
              width={8}
              radius={[4, 4, 0, 0]}
              background={{ fill: 'var(--theme-opacity-20)' }}
            />
          </BarChart>
        </ResponsiveContainer>
      </Box>
    </CardStyled>
  );
};

export default SleepChallenge;
