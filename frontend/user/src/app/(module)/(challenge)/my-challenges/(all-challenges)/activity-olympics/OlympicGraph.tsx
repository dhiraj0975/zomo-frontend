import { Fragment, useMemo } from 'react';
import { useTranslation } from '@/contexts/LangContext';
import Box from '@mui/material/Box';
import _map from 'lodash/map';
import {
  getLast7DaysGraphData,
  resolveCssVariable,
} from '@common/helpers/defaults';
import { getDateFormat } from '@common/helpers/date';
import Typography from '@mui/material/Typography';
import Grid from '@mui/material/Grid';
import styled from '@emotion/styled';
import _forEach from 'lodash/forEach';
import _groupBy from 'lodash/groupBy';
import _sumBy from 'lodash/sumBy';
import { LineChart } from '@mui/x-charts/LineChart';
import { ChartsTooltipContainer, useItemTooltip } from '@mui/x-charts';
import Paper from '@mui/material/Paper';
import useMediaQuery from '@mui/material/useMediaQuery';
import { SCREEN_SOLUTION } from '@common/constants/defaults';

const slideInFromBottom = `
  @keyframes slideInFromBottom {
    from {
      transform: translateY(100%);
      opacity: 0;
    }
    to {
      transform: translateY(0);
      opacity: 1;
    }
  }
`;

const slideOutToBottom = `
  @keyframes slideOutToBottom {
    from {
      transform: translateY(0);
      opacity: 1;
    }
    to {
      transform: translateY(100%);
      opacity: 0;
    }
  }
`;

const StyledDiv = styled.div`
  ${slideInFromBottom}
  ${slideOutToBottom}

  background-color: var(--card-background-color);
  padding: 16px;
  border-radius: 12px;
  height: 100%;
  animation: slideInFromBottom 0.3s ease forwards;

  &.hidden {
    animation: slideOutToBottom 0.3s ease forwards;
  }
`;

interface CustomTooltipProps {
  active?: boolean;
  payload?: { value: number }[];
  label?: string;
}
const CustomItemTooltip = ({ graphList }: { graphList: any[] }) => {
  const { t } = useTranslation();
  const tooltipData = useItemTooltip();
  if (!tooltipData) {
    return null;
  }
  const dataIndex = tooltipData.identifier?.dataIndex;
  const fullDate =
    dataIndex !== undefined ? graphList?.[dataIndex]?.fulldate : '';

  return (
    <>
      <Paper
        elevation={0}
        sx={{
          m: 1,
          p: 1.5,
          border: '1px solid #D9D9D9',
          backgroundColor: 'rgba(255, 255, 255, 0.4)',
          backdropFilter: 'blur(5px)',
          borderRadius: '5px',
          padding: '7px',
        }}
      >
        <Typography variant='caption' fontWeight={500} className='label'>
          {getDateFormat(fullDate, 'MMM D, YYYY')}
        </Typography>
        <Typography
          className='progress'
          variant='caption1'
          fontWeight={500}
          color={'var(--theme-color)'}
        >
          {`${t('Time')}:  ${tooltipData.formattedValue}  ${t('Min')}`}
        </Typography>
      </Paper>
    </>
  );
};

const OlympicGraph = ({ data }: any) => {
  const { t } = useTranslation();
  const isTablet = useMediaQuery(SCREEN_SOLUTION.TABLET);
  const containerWidth = isTablet ? 740 : '100%';
  const graphList = useMemo(() => {
    const latestByDate = getLast7DaysGraphData(
      t,
      data?.data?.acactivity,
      'minutes'
    );
    return _map(_groupBy(latestByDate, 'date'), (items, date) => ({
      date,
      key: _sumBy(items, 'key'),
    }));
  }, [data]);

  const uData = useMemo(
    () => _map(graphList, (item) => item?.key),
    [graphList]
  );
  const xLabels = useMemo(
    () => _map(graphList, (item) => item?.date),
    [graphList]
  );

  let TodaytotalMins = 0;
  let TotalMins = 0;

  _forEach(data?.data?.acactivity, (element: any) => {
    const TodayDate = getDateFormat(new Date(), 'DD MMM');
    if (element?.date === TodayDate) {
      TodaytotalMins += element?.minutes;
    }
    TotalMins += element?.minutes || 0;
  });
  const themeColor = resolveCssVariable('var(--theme-color)');

  return (
    <Fragment>
      <Box>
        <LineChart
          height={380}
          margin={{
            left: 0,
            bottom: -5,
          }}
          slots={{
            legend: () => null,
          }}
          slotProps={{
            loadingOverlay: { message: t('Data should be available soon.') },
            noDataOverlay: { message: ' ' },
          }}
          grid={{
            vertical: false,
            horizontal: true,
          }}
          series={[
            {
              data: uData,
              label: t('Weight'),
              area: false,
              color: themeColor,
              showMark: true,
              baseline: 'min',
              curve: 'monotoneX',
            },
          ]}
          xAxis={[
            {
              scaleType: 'point',
              data: graphList.length ? xLabels : [''],
              tickNumber: graphList.length || 3,
            },
          ]}
          yAxis={
            graphList.length
              ? [
                  {
                    valueFormatter: (value: any) => `${value} ${t('min')}`,
                    width: 70,
                  },
                ]
              : [
                  {
                    min: 0,
                    max: 5,
                    valueFormatter: (value: any) => `${value} ${t('min')}`,
                    width: 50,
                  },
                ]
          }
          axisHighlight={{ x: 'none', y: 'none' }}
          sx={{
            '& .MuiMarkElement-root:hover': {
              fill: 'var(--theme-color)',
              stroke: 'var(--theme-color)',
            },
            '& .MuiMarkElement-root': {
              transition: 'all 0.2s ease-in-out',
            },
          }}
        >
          <ChartsTooltipContainer
            trigger='item'
            sx={{
              '& .MuiChartsTooltipContainer-paper': {
                backgroundColor: 'transparent',
                boxShadow: 'none',
                border: 'none',
                padding: 0,
              },
              '& .MuiTooltip-arrow': {
                color: 'transparent',
              },
            }}
          >
            <CustomItemTooltip graphList={graphList} />
          </ChartsTooltipContainer>
          <svg width='0' height='0'>
            <defs>
              <linearGradient id='myGradient' x1='0' x2='0' y1='0' y2='1'>
                <stop offset='5%' stopColor='var(--theme-color)' />
                <stop offset='95%' stopColor='var(--theme-opacity-20)' />
              </linearGradient>
            </defs>
          </svg>
        </LineChart>

        <Grid container spacing={3} columns={{ xs: 12 }} mt={3}>
          <Grid size={{ xs: 6 }}>
            <StyledDiv>
              <Typography
                fontWeight={500}
                color='var(--module-card-light-text-color)'
              >
                {t('Today’s Data')}
              </Typography>
              <Typography
                variant='h1'
                fontWeight={600}
                color='var(--primary-button-background-color)'
                mt={1}
              >
                {TodaytotalMins} {t('min')}
              </Typography>
            </StyledDiv>
          </Grid>
          <Grid size={{ xs: 6 }}>
            <StyledDiv>
              <Typography
                fontWeight={500}
                color='var(--module-card-light-text-color)'
              >
                {t('Total Data')}
              </Typography>
              <Typography
                variant='h1'
                fontWeight={600}
                color='var(--primary-button-background-color)'
                mt={1}
              >
                {TotalMins} {t('min')}
              </Typography>
            </StyledDiv>
          </Grid>
        </Grid>
      </Box>
    </Fragment>
  );
};

export default OlympicGraph;
