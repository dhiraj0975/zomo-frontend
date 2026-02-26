import { PieChart } from '@mui/x-charts';
import Box from '@mui/material/Box';
import Stack from '@mui/material/Stack';
import Typography from '@mui/material/Typography';
import FallBackImg from '../FallBackImage/FallBackImg';
import { Fragment, useMemo } from 'react';
import _map from 'lodash/map';
import _size from 'lodash/size';
import { darkenHexColor } from '@common/helpers/colors';
import { EMPTY_ARRAY } from '@common/constants/defaults';
import { useTranslation } from '@/contexts/LangContext';

// --- Constants ---
const START_ANGLE = -90;
const END_ANGLE = 90;
const NUM_LABELS = 6;
const NUM_SEGMENTS = 5;

// --- Responsive Dimensions ---
const SIZES = {
  desktop: {
    chart: 400,
    innerRadius: 100,
    outerRadius: 180,
    labelRadius: 200,
    labelWidth: 35,
    labelFontSize: '0.875rem',
    needleBaseWidth: 14,
  },
  mobile: {
    chart: 260,
    innerRadius: 60,
    outerRadius: 100,
    labelRadius: 130,
    labelWidth: 26,
    labelFontSize: '0.875rem',
    needleBaseWidth: 10,
  },
};

// --- Helper Functions ---
const degreesToRadians = (degrees: any) => degrees * (Math.PI / 180);

const generateArcLabels = (
  minValue: number,
  maxValue: number,
  count: number
) => {
  if (!maxValue) return EMPTY_ARRAY;
  const labels = [];
  const step = (maxValue - minValue) / (count - 1);
  for (let i = 0; i < count; i++) {
    const rawValue = minValue + i * step;
    const displayValue = i === count - 1 ? maxValue : Math.round(rawValue);
    const text =
      displayValue >= 1000
        ? `${Math.round(displayValue / 100) / 10}k`
        : String(displayValue);
    labels.push({ value: displayValue, text });
  }
  return labels;
};

const generatePieSegments = (count: any) => {
  const segments = [];
  const colors = [
    darkenHexColor('--theme-color', 50) ?? '#cccccc',
    darkenHexColor('--theme-color', 40) ?? '#cccccc',
    darkenHexColor('--theme-color', 30) ?? '#cccccc',
    darkenHexColor('--theme-color', 20) ?? '#cccccc',
    darkenHexColor('--theme-color', 10) ?? '#cccccc',
  ];
  for (let i = 0; i < count; i++) {
    // Ensure color is always a string
    segments.push({ value: 1, color: colors[i % colors.length] || '#cccccc' });
  }
  return segments;
};

const valueToAngle = (minValue: number, maxValue: number, value: number) => {
  const angleRange = END_ANGLE - START_ANGLE;
  const valueRange = maxValue - minValue;
  const clampedValue = Math.max(minValue, Math.min(value, maxValue));
  if (valueRange === 0) return START_ANGLE;
  return START_ANGLE + ((clampedValue - minValue) / valueRange) * angleRange;
};

const WalkingIconPointer = ({
  minValue,
  maxValue,
  value,
}: {
  minValue: number;
  maxValue: number;
  value: number;
}) => {
  const angle = valueToAngle(minValue, maxValue, value);
  const angleInRad = degreesToRadians(angle - 90);

  const getRadius = (isMobile: boolean) =>
    ((isMobile ? SIZES.mobile.innerRadius : SIZES.desktop.innerRadius) +
      (isMobile ? SIZES.mobile.outerRadius : SIZES.desktop.outerRadius)) /
    2;

  const x = (isMobile: boolean) => Math.cos(angleInRad) * getRadius(isMobile);
  const y = (isMobile: boolean) => Math.sin(angleInRad) * getRadius(isMobile);

  return (
    <Box
      sx={{
        position: 'absolute',
        top: '100%',
        left: '50%',
        transition: 'transform 0.3s ease-in-out',
        transform: {
          xs: `translate(-50%, -50%) translate(${x(true)}px, ${y(true)}px)`,
          sm: `translate(-50%, -50%) translate(${x(false)}px, ${y(false)}px)`,
        },
      }}
    >
      <FallBackImg
        src='/images/icons/walking_person.gif'
        alt='walker'
        width={24}
        height={32}
        sx={{
          width: 'auto',
          height: 32,
          display: 'block',
        }}
      />
    </Box>
  );
};

const ArcLabels = ({
  minValue,
  maxValue,
  arcLabels,
  showGoal,
}: {
  minValue: number;
  maxValue: number;
  arcLabels: any[];
  showGoal?: boolean | undefined;
}) => {
  return (
    <Fragment>
      {_map(arcLabels, (label, index) => {
        const angle = valueToAngle(minValue, maxValue, label.value);
        const angleInRad = degreesToRadians(angle - 90);

        const x = (isMobile: boolean) =>
          Math.cos(angleInRad) *
          (isMobile ? SIZES.mobile.labelRadius : SIZES.desktop.labelRadius);
        const y = (isMobile: boolean) =>
          Math.sin(angleInRad) *
          (isMobile ? SIZES.mobile.labelRadius : SIZES.desktop.labelRadius);

        return (
          <Typography
            variant='caption'
            key={label.text}
            sx={{
              width: {
                xs: SIZES.mobile.labelWidth,
                sm: SIZES.desktop.labelWidth,
              },
              textAlign: 'center',
              position: 'absolute',
              top: '100%',
              left: '50%',
              color: 'var(--placeholder-text-color)',
              whiteSpace: 'nowrap',
              fontSize: {
                xs: SIZES.mobile.labelFontSize,
                sm: SIZES.desktop.labelFontSize,
              },
              transform: {
                xs: `translate(-50%, -50%) translate(${x(true)}px, ${y(
                  true
                )}px)`,
                sm: `translate(-50%, -50%) translate(${x(false)}px, ${y(
                  false
                )}px)`,
              },
            }}
          >
            {`${label.text} ${
              _size(arcLabels) - 1 === index && showGoal ? 'My Goal' : ''
            }`}
          </Typography>
        );
      })}
    </Fragment>
  );
};

const NeedlePointer = ({
  minValue,
  maxValue,
  value,
}: {
  minValue: number;
  maxValue: number;
  value: number;
}) => {
  const angle = valueToAngle(minValue, maxValue, value);

  return (
    <>
      <Box
        sx={{
          position: 'absolute',
          bottom: 0,
          left: '50%',
          transform: 'translate(-50%, 50%)',
          width: {
            xs: SIZES.mobile.needleBaseWidth,
            sm: SIZES.desktop.needleBaseWidth,
          },
          height: {
            xs: SIZES.mobile.needleBaseWidth,
            sm: SIZES.desktop.needleBaseWidth,
          },
          borderRadius: '50%',
          bgcolor: 'var(--body-text-color)',
          zIndex: 10,
        }}
      />
      <Box
        sx={{
          position: 'absolute',
          left: '50%',
          bottom: '0',
          width: {
            xs: SIZES.mobile.needleBaseWidth,
            sm: SIZES.desktop.needleBaseWidth,
          },
          height: {
            xs: SIZES.mobile.innerRadius + 10,
            sm: SIZES.desktop.innerRadius + 10,
          },
          transformOrigin: 'bottom center',
          transform: `translateX(-50%) rotate(${angle}deg)`,
          transition: 'transform 0.3s ease-in-out',
        }}
      >
        <svg
          width='100%'
          height='100%'
          viewBox={`0 0 ${SIZES.desktop.needleBaseWidth} ${
            SIZES.desktop.innerRadius - 10
          }`}
          preserveAspectRatio='none'
          style={{ position: 'absolute', bottom: 0, left: 0 }}
        >
          <path
            d={`M ${SIZES.desktop.needleBaseWidth / 2},0 L ${
              SIZES.desktop.needleBaseWidth
            },${SIZES.desktop.innerRadius - 10} L 0,${
              SIZES.desktop.innerRadius - 10
            } Z`}
            fill='var(--body-text-color)'
          />
        </svg>
      </Box>
    </>
  );
};

// --- Main Gauge Chart ---
export const GaugeChart = ({
  value,
  total,
  remaining = 0,
  showGoal,
}: {
  value: number;
  total: number;
  remaining?: number;
  showGoal?: boolean;
}) => {
  const { t } = useTranslation();
  const VALUE_MIN = 0;
  const VALUE_MAX = total;

  const arcLabels = useMemo(
    () => generateArcLabels(VALUE_MIN, VALUE_MAX, NUM_LABELS),
    [VALUE_MAX]
  );
  const pieChartData = useMemo(() => generatePieSegments(NUM_SEGMENTS), []);

  return (
    <Stack alignItems='center'>
      {showGoal && (
        <Typography
          variant='body2'
          fontWeight={500}
          mb={1.5}
          color='var(--module-card-light-text-color)'
        >
          {`${t('My Required Steps To Reach Goal')} : ${
            remaining?.toLocaleString() || 0
          } ${t('Steps')}`}
        </Typography>
      )}

      <Box
        sx={{
          position: 'relative',
          width: { xs: SIZES.mobile.chart, sm: SIZES.desktop.chart },
          height: {
            xs: SIZES.mobile.chart / 2 + 10,
            sm: SIZES.desktop.chart / 2 + 10,
          },
          mx: 'auto', // Center the chart
        }}
      >
        <Box
          sx={{
            position: 'absolute',
            top: 0,
            left: 0,
            width: '100%',
            height: { xs: SIZES.mobile.chart / 2, sm: SIZES.desktop.chart / 2 },
            overflow: 'hidden',
          }}
        >
          <PieChart
            series={[
              {
                data: pieChartData,
                innerRadius: SIZES.desktop.innerRadius, // Radii will scale with the container
                outerRadius: SIZES.desktop.outerRadius,
                startAngle: START_ANGLE,
                endAngle: END_ANGLE,
              },
            ]}
            width={SIZES.desktop.chart}
            height={SIZES.desktop.chart}
            sx={{
              width: { xs: SIZES.mobile.chart, sm: SIZES.desktop.chart },
              height: {
                xs: SIZES.mobile.chart,
                sm: SIZES.desktop.chart,
              },
              [`.MuiChartsSurface-root`]: {
                width: { xs: SIZES.mobile.chart, sm: SIZES.desktop.chart },
                height: {
                  xs: SIZES.mobile.chart,
                  sm: SIZES.desktop.chart,
                },
              },
            }}
            hideLegend
          />
        </Box>
        <Box
          sx={{
            position: 'absolute',
            top: 0,
            left: 0,
            width: '100%',
            height: { xs: SIZES.mobile.chart / 2, sm: SIZES.desktop.chart / 2 },
          }}
        >
          <ArcLabels
            minValue={VALUE_MIN}
            maxValue={VALUE_MAX}
            arcLabels={arcLabels}
            showGoal={showGoal}
          />
          <NeedlePointer
            minValue={VALUE_MIN}
            maxValue={VALUE_MAX}
            value={value}
          />
          <WalkingIconPointer
            minValue={VALUE_MIN}
            maxValue={VALUE_MAX}
            value={value}
          />
        </Box>
      </Box>
      <Typography
        variant='h2'
        fontWeight={600}
        mt={1.5}
        color='var(--module-card-light-text-color)'
      >
        {value?.toLocaleString() || 0}
      </Typography>
      <Typography
        fontWeight={400}
        mt={0.5}
        color='var(--module-card-light-text-color)'
      >
        {showGoal ? t('My Completed Steps') : t('Total Steps')}
      </Typography>
    </Stack>
  );
};

export default GaugeChart;
