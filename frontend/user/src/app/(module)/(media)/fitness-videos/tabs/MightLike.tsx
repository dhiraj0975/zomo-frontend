import { PlayVideoSvg } from '@/images/module';
import BookmarkBorderIcon from '@mui/icons-material/BookmarkBorder';
import BookmarkIcon from '@mui/icons-material/Bookmark';
import useMediaQuery from '@mui/material/useMediaQuery';
import CircularProgress from '@mui/material/CircularProgress';
import Rating from '@mui/material/Rating';
import Box from '@mui/material/Box';
import Grid from '@mui/material/Grid';
import Stack from '@mui/material/Stack';
import Typography from '@mui/material/Typography';
import { Fragment, useState } from 'react';
import { useRouter } from 'next/navigation';
import { useErrorToast, useServerToast } from '@/utils/serverError';
import _map from 'lodash/map';
import DurationInMin from '@/components/VideoDuration';
import FallbackImage from '@/components/FallBackImage';
import VideoSkeleton from '../../component/LeftFlip/VideoSkeleton';
import CustomTooltip from '@/components/Tooltip';
import { EMPTY_FIELD, SCREEN_SOLUTION } from '@common/constants/defaults';
import { useApiQueries } from '@/api';
import _find from 'lodash/find';
import useAuth from '@/contexts/useAuth';
import { useTranslation } from '@/contexts/LangContext';

const YouMightLikeTab = ({
  finalVideoList,
  callFrom,
  data,
  handleRatingChange,
  loading,
}: {
  finalVideoList: any;
  callFrom: 'emo_wellbeing' | 'fitness';
  data: any;
  handleRatingChange?: any;
  loading: boolean;
}) => {
  const { getListQuery } = useApiQueries();
  const router: any = useRouter();
  const [bookmarkedItems, setBookmarkedItems] = useState<any>({});
  const successToast = useErrorToast('success');
  const [ratings, setRatings] = useState<any>({});
  const [videoData, setVideoData] = useState<any>([]);
  const isLDesktop = useMediaQuery(SCREEN_SOLUTION.LARGE_DESKTOP);
  const serverErrorToast = useServerToast();
  const { t } = useTranslation();

  const { user } = useAuth();

  const bookMarkClick = async (itemId: any, settings: boolean) => {
    try {
      const payload = {
        user_id: user?.id,
        video_id: itemId,
        form_status: 2,
      };
      const { data: bookmarkResponse } = await getListQuery(
        'user/settings/toggle-favorites',
        payload
      );
      if (bookmarkResponse?.success === 1) {
        const updateReocrd = _find(
          data?.list,
          (item: any) => item?.id === itemId
        );
        successToast(bookmarkResponse?.data?.message);
        if (updateReocrd) {
          updateReocrd['settings']['status'] = !settings;
        }
      }
    } catch (error) {
      serverErrorToast(error);
    }
  };

  return (
    <Box sx={{ maxHeight: '750px', overflow: 'auto' }}>
      <Grid container spacing={2} marginTop={1}>
        {loading ? (
          _map([1, 2], (index) => (
            <Grid size={{ xs: 12, lg: 6 }} padding='0px'>
              <VideoSkeleton />
            </Grid>
          ))
        ) : (
          <Fragment>
            {_map(data?.list, (item: any) => {
              let settings = item?.settings?.status;
              const { id } = item || {};
              const isBookmarked = bookmarkedItems[id];
              return (
                <Grid
                  size={{ xs: 12, sm: 6, md: 6, lg: 6 }}
                  sx={{
                    borderRadius: '10px',
                    backgroundColor: '#fff',
                  }}
                >
                  <Box
                    sx={{
                      padding: '1.5rem',
                      paddingBottom: '1.1rem',
                    }}
                  >
                    <Typography variant='h4' fontWeight={500} noWrap>
                      {callFrom === 'emo_wellbeing'
                        ? item?.title || EMPTY_FIELD
                        : item?.name || EMPTY_FIELD}
                    </Typography>
                    <Box display='flex' justifyContent='space-between' mt={1}>
                      <Typography variant='subtitle1' fontWeight={400}>
                        {callFrom === 'emo_wellbeing' ? (
                          `${item?.atime} ${t('min')}`
                        ) : (
                          <DurationInMin sec={item?.duration} />
                        )}
                      </Typography>
                      {callFrom === 'fitness' && (
                        <Rating
                          name={`rating-${item?.id}`}
                          value={item?.rating_avg || 0}
                          onChange={(_event, newValue) => {
                            handleRatingChange(item?.id, newValue);
                          }}
                          size='small'
                          readOnly
                          precision={0.5}
                        />
                      )}
                    </Box>
                  </Box>
                  <Box
                    sx={{
                      position: 'relative',
                    }}
                  >
                    <FallbackImage
                      src={
                        callFrom === 'emo_wellbeing'
                          ? item?.post_img
                          : item?.image_thumb
                      }
                      alt='Fitness Video'
                      width={500}
                      height={isLDesktop ? 193 : 160}
                      sx={{
                        cursor: 'pointer',
                        height: { md: '160px', lg: '193px' },
                        width: '100%',
                      }}
                      onClick={() =>
                        router.push(`../fitness-videos/${item?.id}`)
                      }
                    />
                    <Box
                      className='flex-justify-align'
                      sx={{
                        width: '100%',
                        height: '100%',
                        position: 'absolute',
                        top: '0',
                        cursor: 'pointer',
                      }}
                      onClick={() =>
                        router.push(`../fitness-videos/${item?.id}`)
                      }
                    >
                      <PlayVideoSvg />
                    </Box>
                    <Box
                      sx={{
                        width: '100%',
                        bottom: '0',
                        background: '#38383866',
                        borderRadius: '0px 0px 10px 10px',
                        position: 'absolute',
                        backdropFilter: 'blur(10px)',
                        padding: '10px 20px',
                      }}
                    >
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
                              settings
                                ? t('Remove as favorites')
                                : t('Add as favorites')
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
                </Grid>
              );
            })}
          </Fragment>
        )}
      </Grid>
    </Box>
  );
};

export default YouMightLikeTab;
