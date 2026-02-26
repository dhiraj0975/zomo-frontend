'use client';

import { Fragment, useEffect, useState } from 'react';
import _map from 'lodash/map';
import Box from '@mui/material/Box';
import Chip from '@mui/material/Chip';
import Typography from '@mui/material/Typography';
import Skeleton from '@mui/material/Skeleton';
import useMediaQuery from '@mui/material/useMediaQuery';
import { useErrorToast, useServerToast } from '@/utils/serverError';
import {
  NULL,
  SCREEN_SOLUTION,
  LAB_MEDIA_FITNESS,
} from '@common/constants/defaults';
import CardStyled from '@/components/Card';
import { useRouter, useSearchParams, useParams } from 'next/navigation';
import ReactPlayer from 'react-player';
import { BackSvg } from '@/images/module';
import IconButtonStyled from '@/components/IconButton';
import { useApiQueries } from '@/api';
import AccessTimeFilledOutlinedIcon from '@mui/icons-material/AccessTimeFilledOutlined';
import useAuth from '@/contexts/useAuth';
import Grid from '@mui/material/Grid';
import FallbackImage from '@/components/FallBackImage';
import UserContainer from '@/components/Container/userContainer';
import NavbarMenuFilter from '@/components/Header/NavbarMenuFilter';
import { dispatch } from '@/redux/store';
import { emotionVideoClickPost } from '@/redux/slices/commonSlice';
import useLangTranslation from '@/contexts/useLangTranslation';
import { useTranslation } from '@/contexts/LangContext';
import { isInvalidNumber } from '@common/helpers/defaults';
import VideoSkeleton from '../../component/LeftFlip/VideoSkeleton';
import VideoCard from '../../component/VideoCard';
import _find from 'lodash/find';
import ModuleNameTitle from '@/components/ModuleNameTitle';

const MediaFodDetail = () => {
  const { getListQuery, getOneQuery, addUpdateQuery } = useApiQueries();
  useLangTranslation({
    menu: ['Emotionalwellbeing'],
    sub_menu: {
      Emotionalwellbeing: ['Emotionalwellbeing'],
    },
  });
  const { id } = useParams<any>();
  const { matchedTitlesMap } = NavbarMenuFilter();
  const [loading, setLoading] = useState(false);
  const { user } = useAuth();
  const { t } = useTranslation();
  const router: any = useRouter();
  const tabsParams = useSearchParams();
  const serverErrorToast = useServerToast();
  const [currentVideo, setCurrentVideo] = useState<any>({});
  const [activeTab, setActiveTab] = useState(0);
  const [tabVideos, setTabVideos] = useState<any>([]);
  const errorToast = useErrorToast('error');
  const isMobile = useMediaQuery(SCREEN_SOLUTION.MOBILE);
  const [ratings, setRatings] = useState<any>({});
  const [favLoading, setFavLoading] = useState<any>({});
  const successToast = useErrorToast('success');

  const SelectedVideoData = async () => {
    setLoading(true);
    try {
      const filterResponse = await getOneQuery(
        '/emotional-wellbeing/post/get-one',
        {
          user_id: user?.id,
          org_id: user?.org_id,
          id: id,
        }
      );
      if (filterResponse?.data?.success === 1) {
        const videoData = filterResponse.data.data;
        setCurrentVideo(videoData);

        getPaginateData(videoData.maincollection, false, videoData.cat_id);
        setLoading(false);
      } else {
        getPaginateData(null);
      }
    } catch (error) {
      serverErrorToast(error);
      setLoading(false);
    }
  };

  const getPaginateData = async (
    categories = null,
    saved_videos = false,
    cat_id = null
  ) => {
    setLoading(true);
    setTabVideos([]);
    try {
      const paginateResponse = await getListQuery(
        '/emotional-wellbeing/post/paginate',
        {
          org_id: user?.org_id,
          user_id: user?.id,
          saved_videos,
          categories,
          cat_id,
        }
      );
      if (paginateResponse?.data?.success === 1) {
        const videoData = paginateResponse.data.data;
        setTabVideos(videoData);
        setLoading(false);
      }
    } catch (error) {
      serverErrorToast(error);
      setLoading(false);
    }
  };

  useEffect(() => {
    SelectedVideoData();
  }, []);

  useEffect(() => {
    const searchTab = tabsParams.get('tab');
    if (searchTab !== null) {
      const tab = parseInt(searchTab, 10);
      if (!isInvalidNumber(tab) && tab >= 0 && tab < LAB_MEDIA_FITNESS.length) {
        setActiveTab(tab);
      }
    }
  }, [tabsParams]);

  const BackPush = (value: any) => {
    if (value) {
      // router.push(
      //   `/emotional-well-being/journey-videos?CAT=${currentVideo.cat_id}`
      // );
      router.back();
    }
  };

  const handleRatingChange = (itemId: any, newValue: any) => {
    setRatings((prev: any) => ({
      ...prev,
      [itemId]: newValue,
    }));
  };

  const bookMarkClick = async (itemId: any, settings: boolean) => {
    try {
      setFavLoading((prev: any) => ({ ...prev, [itemId]: true }));
      const payload = {
        user_id: user?.id,
        video_id: itemId,
        form_status: 1,
      };
      const { data: bookmarkResponse } = await getListQuery(
        'user/settings/toggle-favorites',
        payload
      );
      if (bookmarkResponse?.success === 1) {
        const updateReocrd = _find(
          tabVideos?.list,
          (item: any) => item?.id === itemId
        );

        successToast(bookmarkResponse?.data?.message);
        if (updateReocrd) {
          updateReocrd['settings']['status'] = !settings;
        }
      }
    } catch (error) {
      setFavLoading(false);
      serverErrorToast(error);
    }
    setFavLoading(false);
  };

  const renderRelatedVideos = () => {
    return (
      <Grid
        container
        size={{ xs: 6, sm: 12, md: 6 }}
        sx={{
          backgroundColor: 'var(--module-card-back-color)',
          padding: isMobile ? '0rem' : '1.5rem',
          maxHeight: { xs: '100%', md: 700 },
          overflowY: 'auto',
        }}
      >
        <Grid size={{ xs: 12 }}>
          <Typography
            variant='h2'
            fontWeight={500}
            fontFamily={'unset'}
            mb={{ xs: 2, md: 0 }}
          >
            {t('Related Videos')}
          </Typography>
        </Grid>
        {loading
          ? _map([1, 2, 3, 4, 5, 6], (index) => (
              <Grid size={{ xs: 12, sm: 6, md: 6, lg: 6 }}>
                <VideoSkeleton />
              </Grid>
            ))
          : _map(tabVideos?.list, (item: any, index: any) => {
              let settings = item?.settings?.status;
              return (
                <Fragment key={index}>
                  <VideoCard
                    item={item}
                    handleRatingChange={handleRatingChange}
                    navigateRoute={`../emotional-well-being/${item?.id}`}
                    bookMarkClick={bookMarkClick}
                    loading={loading}
                    settings={settings}
                    callFrom='emo_wellbeing'
                    size={{ xs: 12, sm: 6, md: 4, lg: 6 }}
                  />
                </Fragment>
              );
            })}
      </Grid>
    );
  };

  const renderVideoPlayer = () => {
    return (
      <Box
        sx={{ textAlign: '-webkit-center' }}
        className='i-frame'
        mb={{ xs: 2, md: 0 }}
      >
        <Box sx={{ position: 'relative', height: isMobile ? 210 : 446 }}>
          <ReactPlayer
            src={currentVideo?.display_area || NULL}
            controls={true}
            width='100%'
            height='100%'
            onPlay={() => {
              dispatch(
                emotionVideoClickPost(addUpdateQuery, {
                  post_id: currentVideo?.id,
                  user_id: user?.id,
                  status: 1,
                })
              );
            }}
            light={
              <FallbackImage
                src={currentVideo?.post_img || `/images/zomo-health.png`}
                alt='Video'
                width={764}
                height={446}
                sx={{
                  borderRadius: '27px',
                  cursor: 'pointer',
                  width: '100%',
                  minHeight: isMobile ? 'auto' : 446,
                  height: 'auto',
                }}
              />
            }
          />
        </Box>
      </Box>
    );
  };

  if (loading) {
    return (
      <Grid
        container
        spacing={2}
        justifyContent={'flex-start'}
        alignItems='flex-start'
        mb={1}
      >
        <Grid size={{ xs: 12, sm: 12, md: 6 }}>
          <Skeleton
            variant='rectangular'
            width='100%'
            height={isMobile ? 210 : 446}
            sx={{ borderRadius: '27px' }}
          />
          <Grid
            spacing={1}
            columns={{ xs: 4, sm: 8, md: 12 }}
            container
            mt={!isMobile ? 3 : 0}
          >
            {_map([1, 2, 3, 4, 5, 6], (item, index: any) => (
              <Grid
                size={{ xs: index === 0 || index === 1 ? 6 : 12 }}
                justifyItems={index === 1 ? 'right' : 'left'}
                mt={2}
              >
                <Skeleton
                  variant='rectangular'
                  width={index === 1 ? '20%' : '100%'}
                  height={30}
                />
              </Grid>
            ))}
          </Grid>
        </Grid>
        <Grid container size={{ xs: 12, sm: 12, md: 6 }}>
          {_map([1, 2, 3, 4, 5, 6], (index) => (
            <Grid size={{ xs: 12, sm: 6, md: 6, lg: 6 }}>
              <VideoSkeleton />
            </Grid>
          ))}
        </Grid>
      </Grid>
    );
  }

  return (
    <UserContainer
      pageTitle={'Emotional Well-Being'}
      plugin={'Emotionalwellbeing'}
    >
      {isMobile && (
        <Grid
          container
          spacing={2}
          justifyContent={'flex-start'}
          alignItems='center'
          mb={1}
        >
          <Grid>
            <IconButtonStyled
              onClick={() => {
                BackPush(true);
              }}
            >
              <BackSvg fillColor='var(--icon-opacity)' />
            </IconButtonStyled>
          </Grid>
          <Grid>
            <ModuleNameTitle
              title={t(
                `Emotional Well-Being_${user?.org_id}`,
                matchedTitlesMap['Emotional Well-Being'] ||
                  'Emotional Well-Being'
              )}
            />
          </Grid>
        </Grid>
      )}
      {isMobile && renderVideoPlayer()}
      <CardStyled
        ModelTitle={
          !isMobile && (
            <Grid container spacing={2} justifyContent={'space-between'}>
              <Grid>
                <Fragment>
                  <IconButtonStyled
                    onClick={() => {
                      BackPush(true);
                    }}
                  >
                    <BackSvg fillColor='var(--icon-opacity)' />
                  </IconButtonStyled>
                  {t(
                    `Emotional Well-Being_${user?.org_id}`,
                    matchedTitlesMap['Emotional Well-Being'] ||
                      'Emotional Well-Being'
                  )}
                </Fragment>
              </Grid>
            </Grid>
          )
        }
      >
        <Grid
          container
          spacing={2}
          columns={{ xs: 4, sm: 8, md: 12 }}
          mt={{ xs: 0, md: 1.5 }}
        >
          <Grid size={{ xs: 6, sm: 12, md: 6 }}>
            {!isMobile ? renderVideoPlayer() : null}
            <Box mt={{ xs: 0, md: 3 }}>
              <Typography variant='h3' fontWeight={500}>
                {currentVideo?.title || 'No Name'}
                <Chip
                  icon={
                    <AccessTimeFilledOutlinedIcon
                      sx={{
                        fill: 'var(--placeholder-text-color)',
                        fontSize: 20,
                        marginRight: 0.5,
                      }}
                    />
                  }
                  label={`${currentVideo?.atime || '00'} ${t('min')}`}
                  variant='outlined'
                  sx={{
                    ml: 1,
                    color: 'var(--placeholder-text-color)',
                    borderColor: 'var(--placeholder-text-color)',
                    border: 'none',
                  }}
                />
              </Typography>
            </Box>

            <Box marginTop={2}>
              <Typography color='var(--placeholder-text-color)'>
                {currentVideo?.short_desc || 'No Description'}
              </Typography>
            </Box>
          </Grid>
          {!isMobile ? renderRelatedVideos() : null}
        </Grid>
      </CardStyled>
      {isMobile ? renderRelatedVideos() : null}
    </UserContainer>
  );
};

export default MediaFodDetail;
