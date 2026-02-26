import Grid from '@mui/material/Grid';
import useMediaQuery from '@mui/material/useMediaQuery';
import Typography from '@mui/material/Typography';
import _map from 'lodash/map';
import CardStyled from '@/components/Card';
import CircularChart from '@/components/CircularChart';
import { useTranslation } from '@/contexts/LangContext';
import { SCREEN_SOLUTION } from '@common/constants/defaults';
import CountDown from '@/components/CountDown';

const ActivityCharts = ({ chartList }: { chartList: any }) => {
  const xs = useMediaQuery(SCREEN_SOLUTION.MOBILE);
  const md = useMediaQuery(SCREEN_SOLUTION.LAPTOP);

  const { t } = useTranslation();
  return (
    <Grid container spacing={{ xs: 2, md: 3 }} paddingX={'1.5rem'}>
      {_map(chartList || [1, 2, 3, 4], (data, index) => (
        <Grid size={{ xs: 12, sm: 6, lg: 3 }} key={index}>
          <CardStyled
            height={'100%'}
            mb={'0'}
            className={'flex-column-align-center flex-justify-space-between'}
            backgroundColor={'var(--table-background-color)'}
            boxShadow={'none'}
            display='flex'
          >
            {typeof data?.value === 'string' ? (
              <CountDown date={data?.value} />
            ) : (
              <CircularChart
                value={data?.value || 0}
                strokeColor={'var(--progress-bar-color)'}
                width={xs ? '65px' : md ? '75px' : '95px'}
                height={xs ? '65px' : md ? '75px' : '95px'}
                PercentageSize={xs ? '0.825rem' : md ? '1rem' : '1.25rem'}
                margin='0'
              />
            )}

            <Typography
              fontWeight={400}
              mt={'24px'}
              textTransform={'uppercase'}
            >
              {t(data?.name)}
            </Typography>
          </CardStyled>
        </Grid>
      ))}
    </Grid>
  );
};

export default ActivityCharts;
