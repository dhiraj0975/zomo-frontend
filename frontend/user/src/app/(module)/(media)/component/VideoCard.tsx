import Box from '@mui/material/Box';
import Stack from '@mui/material/Stack';
import useMediaQuery from '@mui/material/useMediaQuery';
import Rating from '@mui/material/Rating';
import CircularProgress from '@mui/material/CircularProgress';
import Typography from '@mui/material/Typography';
import Grid from '@mui/material/Grid';
import _map from 'lodash/map';
import StarIcon from '@mui/icons-material/Star';
import PlayArrowIcon from '@mui/icons-material/PlayArrow';
import AccessTimeIcon from '@mui/icons-material/AccessTime';
import DurationInMin from '@/components/VideoDuration';
import _find from 'lodash/find';
import _filter from 'lodash/filter';
import _split from 'lodash/split';
import _includes from 'lodash/includes';
import CustomTooltip from '@/components/Tooltip';
import BookmarkIcon from '@mui/icons-material/Bookmark';
import BookmarkBorderIcon from '@mui/icons-material/BookmarkBorder';
import { useRouter } from 'next/navigation';
import { EMPTY_FIELD, SCREEN_SOLUTION } from '@common/constants/defaults';
import Image from 'next/image';
import { useTranslation } from '@/contexts/LangContext';

const VideoCard = ({
  item,
  handleRatingChange,
  navigateRoute,
  bookMarkClick,
  loading,
  settings,
  callFrom,
  size = { xs: 12, sm: 6, md: 4, lg: 3 },
  showBgColor = true,
  hideBookmark = false,
  onClick,
}: {
  item: any;
  handleRatingChange?: any;
  loading: boolean;
  settings: boolean;
  callFrom: 'emo_wellbeing' | 'fitness';
  size?: any;
  navigateRoute?: string;
  bookMarkClick?: any;
  showBgColor?: boolean;
  hideBookmark?: boolean;
  onClick?: () => void;
}) => {
  const router = useRouter();
  const { t } = useTranslation();
  const isLDesktop = useMediaQuery(SCREEN_SOLUTION.LARGE_DESKTOP);

  const imageStyled: React.CSSProperties = {
    cursor: 'pointer',
    height: '100%',
    width: '100%',
    minHeight: '208px',
    objectFit: 'cover',
    maxHeight: '208px',
    borderRadius: '10px',
    display: 'block',
  };

  const playIconStyled: React.CSSProperties = {
    color: '#FFFFFF',
    backgroundColor: '#FFFFFF33',
    borderRadius: '50%',
    border: '1px solid var(--white-color)',
    fontSize: isLDesktop ? '2rem' : '1.5rem',
    cursor: 'pointer',
  };

  const bottomContentStyle: React.CSSProperties = {
    position: 'absolute',
    bottom: '0px',
    right: '0px',
    background:
      'linear-gradient(180deg, rgba(0, 0, 0, 0.00) 0%, rgba(0, 0, 0, 0.60) 100%)',
    width: '100%',
    padding: '1rem 0.98rem',
    borderRadius: '10px',
    cursor: 'pointer',
  };

  const ratingBoxStyle: React.CSSProperties = {
    display: 'flex',
    alignItems: 'center',
    gap: '0.3125rem',
    backgroundColor: '#ffffff99',
    borderRadius: '0.1875rem ',
    padding: '0.3125rem 0.5rem',
    backdropFilter: 'blur(8px)',
  };

  return (
    <Grid
      size={size}
      sx={{
        borderRadius: '10px',
        backgroundColor: showBgColor
          ? 'var(--card-background-color)'
          : 'var(--body-background-color)',
      }}
      mb={{ xs: 2, md: 0 }}
    >
      <Box
        sx={{
          position: 'relative',
        }}
      >
        <Image
          src={
            callFrom === 'emo_wellbeing' ? item?.post_img : item?.image_thumb
          }
          alt='Fitness Video'
          width={500}
          height={isLDesktop ? 193 : 160}
          style={imageStyled}
          onClick={() => {
            if (navigateRoute) router.push(navigateRoute);
            if (onClick) onClick();
          }}
        />
        <Box
          sx={{
            position: 'absolute',
            top: '50%',
            left: '50%',
            transform: 'translate(-50%, -50%)',
          }}
          onClick={() => {
            if (navigateRoute) router.push(navigateRoute);
            if (onClick) onClick();
          }}
        >
          <PlayArrowIcon style={playIconStyled} />
        </Box>
        {callFrom === 'fitness' && (
          <Box
            sx={{
              position: 'absolute',
              top: '1rem',
              right: '1rem',
            }}
          >
            <Box style={ratingBoxStyle}>
              <StarIcon
                sx={{
                  color: '#FFD500',
                  fontSize: '1rem',
                }}
              />
              <Typography
                variant='caption'
                fontWeight={400}
                color='var(--white-color)'
                lineHeight={0}
              >
                {item?.rating_avg || 0}
              </Typography>
            </Box>
          </Box>
        )}

        <Box style={bottomContentStyle}>
          <Box
            style={{
              display: 'flex',
              justifyContent: 'space-between',
              alignItems: 'center',
            }}
          >
            <Box maxWidth={'70%'}>
              <Typography
                variant='subtitle1'
                fontWeight={400}
                noWrap
                color='var(--white-color)'
                title={callFrom === 'emo_wellbeing' ? item?.title : item?.name}
              >
                {callFrom === 'emo_wellbeing'
                  ? item?.title || EMPTY_FIELD
                  : item?.name || EMPTY_FIELD}
              </Typography>
              <Box display='flex' alignItems='center' gap={0.5}>
                <AccessTimeIcon
                  sx={{
                    fontSize: '1.2rem',
                    verticalAlign: 'middle',
                    color: 'var(--white-color)',
                  }}
                />{' '}
                <Typography
                  variant='subtitle1'
                  fontWeight={400}
                  noWrap
                  color='var(--white-color)'
                  title={
                    callFrom === 'emo_wellbeing' ? item?.title : item?.name
                  }
                >
                  {callFrom === 'emo_wellbeing' ? (
                    `${item?.atime} ${t('min')}`
                  ) : (
                    <DurationInMin sec={item?.duration} />
                  )}
                </Typography>
              </Box>
            </Box>

            {loading ? (
              <CircularProgress
                size={24}
                sx={{
                  float: 'right',
                  color: 'var(--primary-button-background-color)',
                }}
              />
            ) : (
              <Stack
                onClick={() => {
                  bookMarkClick(item?.id, settings);
                }}
                alignItems={'end'}
              >
                <CustomTooltip
                  title={
                    settings ? t('Remove as favorites') : t('Add as favorites')
                  }
                  bgColor='var(--body-background-color)'
                  placement='left'
                  arrow
                >
                  {settings ? (
                    <svg width='24' height='24' viewBox='0 0 24 24'>
                      <defs>
                        <linearGradient
                          id='gradient1'
                          x1='0'
                          y1='0'
                          x2='0'
                          y2='1'
                        >
                          <stop
                            offset='0%'
                            stopColor='var(--primary-button-background-color)'
                          />
                          <stop offset='100%' stopColor='#2A4A50' />
                        </linearGradient>
                      </defs>
                      <BookmarkIcon
                        sx={{
                          fill: 'url(#gradient1)',
                          width: '100%',
                          height: '100%',
                          cursor: 'pointer',
                        }}
                      />
                    </svg>
                  ) : (
                    <BookmarkBorderIcon
                      sx={{
                        fill: 'var(--white-color)',
                        fontSize: '1.5rem',
                        cursor: 'pointer',
                      }}
                    />
                  )}
                </CustomTooltip>
              </Stack>
            )}
          </Box>
        </Box>
      </Box>
    </Grid>
  );
};

export default VideoCard;
