// Libraries
import Box from '@mui/material/Box';
import Grid from '@mui/material/Grid';
import Skeleton from '@mui/material/Skeleton';
import Typography from '@mui/material/Typography';
import _map from 'lodash/map';
import _size from 'lodash/size';
import _find from 'lodash/find';
import _round from 'lodash/round';
import _every from 'lodash/every';
import _some from 'lodash/some';

// Common Components
import HTMLText from '@/components/HTMLText';
import ReadMoreText from '@/components/ReadMoreText';
import { useTruncatedHTML } from '@/components/ReadMoreText/useTruncatedHTML';

// Utils
import { EMPTY_STRING, NULL } from '@common/constants/defaults';
import { isInvalidNumber } from '@common/helpers/defaults';
import {
  BoyHappy,
  BoyNormalSvg,
  BoySadSvg,
  GirlHappy,
  GirlNormalSvg,
  GirlSadSvg,
} from '@/images/org/ehaResult';

const EHRResult = ({
  isAssessment,
  userDetails,
  assessmentSettingDetails,
  listingLoading,
  item,
  key,
}: any) => {
  const { displayText } = useTruncatedHTML(item?.label_value, 200);

  const renderCircularChart = (item: any) => (
    <Box className='circlerChart'>
      {item?.label_name && (
        <Typography fontSize={24} color={item?.label_color} whiteSpace='nowrap'>
          {item?.label_name}
        </Typography>
      )}
    </Box>
  );

  const emotionComponents = {
    male: {
      happy: BoyHappy,
      normal: BoyNormalSvg,
      sad: BoySadSvg,
    },
    female: {
      happy: GirlHappy,
      normal: GirlNormalSvg,
      sad: GirlSadSvg,
    },
    other: {
      happy: GirlHappy,
      normal: GirlNormalSvg,
      sad: GirlSadSvg,
    },
  };

  const getSvgByEmotion = (
    emotion: 'happy' | 'normal' | 'sad',
    gender: 'male' | 'female' | 'other'
  ) => {
    const SvgComponent = emotionComponents[gender]?.[emotion];
    if (!SvgComponent) return NULL;
    return (
      <SvgComponent
        skinColor={userDetails?.settings?.avatar_skin_tone || '#FDAD82'}
        hairColor={userDetails?.settings?.avatar_hair_color || '#A25524'}
        shirtColor={
          userDetails?.settings?.avatar_tshirt_color ||
          (emotion === 'happy'
            ? '#3F9868'
            : emotion === 'normal'
            ? '#FED42B'
            : emotion === 'sad'
            ? '#D8224F'
            : 'var(--theme-color)')
        }
      />
    );
  };

  const RiskBar = ({ item }: any) => {
    const parsedScore = _round(item?.label_status, 0);
    const validScore = !isInvalidNumber(parsedScore);
    const markerLeft: number = validScore
      ? Math.max(0, Math.min(100, item?.label_status))
      : 0;
    const emotionSegment = _find(
      item?.label,
      (seg: any) => seg?.svg_status > 0
    );
    const svgStatusToEmotionMap: Record<number, 'happy' | 'normal' | 'sad'> = {
      1: 'happy',
      2: 'normal',
      3: 'sad',
      4: 'sad',
    };
    const emotion = svgStatusToEmotionMap[emotionSegment?.svg_status];
    const allZero = _every(item?.label, (opt) => !opt?.percent);
    const hasActiveSegment = _some(item?.label, (opt) => opt?.svg_status > 0);

    return (
      <Box width='100%' className='riskBar'>
        {item?.label && (
          <Box
            display='flex'
            width='100%'
            className='riskBar'
            pt={hasActiveSegment ? 10 : 0}
            position='relative'
          >
            {_map(item?.label, (opt, index) => {
              const isActive = opt?.svg_status > 0;
              const percent = allZero
                ? 100 / _size(item?.label)
                : opt?.percent || 0;
              const labelColor =
                opt?.color === '#F0F0F0' ? '#c7c7c7' : opt?.color;
              const segmentBox = {
                flexBasis: `${percent}%`,
                position: 'relative',
                textAlign: 'center',
              };
              const svgStyle = {
                position: 'absolute',
                bottom: '100%',
                left: `calc(50% - 17px)`,
                zIndex: 2,
                display: 'flex',
                alignItems: 'flex-end',
                justifyContent: 'center',
              };
              const colorSegment = {
                height: 6,
                backgroundImage:
                  '-webkit-linear-gradient(top, rgba(0, 0, 0, 0), rgba(0, 0, 0, 0.2))',
                backgroundColor: opt?.color || 'transparent',
              };
              const labelDot = {
                width: '1px',
                height: '0.4em',
                borderRadius: '50%',
                backgroundColor: labelColor || 'transparent',
                display: 'block',
                margin: '0 auto',
              };
              return (
                <Box key={index} sx={segmentBox}>
                  {isActive && (
                    <Box data-progress={markerLeft} sx={svgStyle}>
                      {getSvgByEmotion(
                        emotion ?? 'normal',
                        userDetails?.gender
                      )}
                    </Box>
                  )}
                  <Box height={6} sx={colorSegment} />
                  {opt?.label && opt?.percent !== 0 && (
                    <Box textAlign='center'>
                      <span style={labelDot} />
                      <Typography
                        fontSize={12}
                        fontWeight={400}
                        whiteSpace={
                          assessmentSettingDetails?.status !== 1
                            ? 'nowrap'
                            : 'normal'
                        }
                        color={labelColor || 'inherit'}
                      >
                        {opt?.label}
                      </Typography>
                    </Box>
                  )}
                </Box>
              );
            })}
          </Box>
        )}
      </Box>
    );
  };

  if (
    !isAssessment &&
    ((item?.screening_name === 'H D L Cholesterol Men' &&
      userDetails?.gender === 'female') ||
      (item?.screening_name === 'H D L Cholesterol Women' &&
        userDetails?.gender === 'male'))
  )
    return NULL;
  const showRiskBar = isAssessment
    ? assessmentSettingDetails?.status === 0 ||
      !assessmentSettingDetails?.status ||
      (assessmentSettingDetails?.status === 1 && item?.label_block === 1)
    : true;
  const titleText = isAssessment
    ? assessmentSettingDetails?.status === 1
      ? item?.title
      : item?.name
    : item?.name;
  const chart = isAssessment
    ? showRiskBar && renderCircularChart(item)
    : renderCircularChart(item);

  return listingLoading === 'report-loading' ? (
    <Skeleton
      key={key}
      variant='rounded'
      width='100%'
      height='120px'
      sx={{ marginTop: 3 }}
    />
  ) : (
    <Box
      key={key}
      sx={{
        backgroundColor: 'var(--color-white)',
        padding: 2,
        borderRadius: 2.5,
        marginTop: 3,
        borderTop: `4px solid ${item?.label_color}`,
      }}
    >
      <Grid container spacing={2} className='flexClass'>
        <Grid
          className='custom-grid-print1'
          size={{
            xs: 12,
            sm: showRiskBar ? 6 : 12,
          }}
        >
          <Typography fontSize={18} fontWeight={500} marginBottom={1.25}>
            {titleText}
          </Typography>
          {item?.learn_more && (
            <Box className='displaythispart' sx={{ color: '#000' }}>
              <HTMLText text={item?.learn_more} />
            </Box>
          )}
          <Box
            // className='displaythispart'
            mt={1}
            sx={{ color: '#000' }}
          >
            <ReadMoreText
              modelTitle={titleText}
              content={displayText}
              fullContent={`${item?.learn_more || EMPTY_STRING}${
                item?.learn_more ? '<br />' : EMPTY_STRING
              }${item?.label_value || EMPTY_STRING}`}
              htmlContent
            />
          </Box>
        </Grid>
        <Grid
          size={{ xs: 12, sm: 6 }}
          display='flex'
          alignItems='flex-end'
          className='custom-grid-print2'
        >
          <RiskBar item={item} />
          {chart}
        </Grid>
      </Grid>
    </Box>
  );
};

export default EHRResult;
