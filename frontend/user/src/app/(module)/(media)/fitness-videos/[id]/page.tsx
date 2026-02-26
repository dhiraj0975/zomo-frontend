'use client';

import React, { Fragment, useEffect, useState } from 'react';
import _map from 'lodash/map';
import Skeleton from '@mui/material/Skeleton';
import Box from '@mui/material/Box';
import Grid from '@mui/material/Grid';
import Rating from '@mui/material/Rating';
import Chip from '@mui/material/Chip';
import useMediaQuery from '@mui/material/useMediaQuery';
import Typography from '@mui/material/Typography';
import { useErrorToast, useServerToast } from '@/utils/serverError';
import {
  LAB_MEDIA_FITNESS,
  NULL,
  SCREEN_SOLUTION,
} from '@common/constants/defaults';
import CardStyled from '@/components/Card';
import { useRouter, useSearchParams, useParams } from 'next/navigation';
import { BackSvg } from '@/images/module';
import Image from 'next/image';
import IconButtonStyled from '@/components/IconButton';
import AccessTimeFilledOutlinedIcon from '@mui/icons-material/AccessTimeFilledOutlined';
import { useApiQueries } from '@/api';
import useAuth from '@/contexts/useAuth';
import DurationInMin from '@/components/VideoDuration';
import useLangTranslation from '@/contexts/useLangTranslation';
import { useTranslation } from '@/contexts/LangContext';
import styled from '@emotion/styled';
import UserContainer from '@/components/Container/userContainer';
import NavbarMenuFilter from '@/components/Header/NavbarMenuFilter';
import Link from 'next/link';
import { fitnessClickPost } from '@/redux/slices/commonSlice';
import { dispatch } from '@/redux/store';
import _find from 'lodash/find';
import VideoCard from '../../component/VideoCard';
import ModuleNameTitle from '@/components/ModuleNameTitle';
import VideoSkeleton from '../../component/LeftFlip/VideoSkeleton';
import ReactPlayer from 'react-player';
import FallbackImage from '@/components/FallBackImage';
import RenderHTMLText from '@/components/HTMLText';
import { isInvalidNumber } from '@common/helpers/defaults';
import dynamic from 'next/dynamic';
import { Stack } from '@mui/material';
import StarIcon from '@mui/icons-material/Star';
import ViewMore from '@/components/ViewMore';

const BrightcovePlayer: any = dynamic(
  () => import('@brightcove/react-player-loader'),
  { ssr: false }
);

const StyledBox = styled(Box)({
  cursor: 'pointer',
  position: 'relative',
  width: '100%',
  height: '615px',
  marginBottom: '1rem',

  [SCREEN_SOLUTION.MOBILE]: {
    height: '200px',
  },

  '.video-js,.brightcove-react-player-loader': {
    borderRadius: '12px',
    width: '100%',
    height: '100%',
    overflow: 'hidden',
  },
});

const InfoRow = ({ label, items, queryKey }: any) => (
  <Grid container size={{ xs: 12 }} alignItems='baseline' gap={0.5}>
    <Typography fontWeight={400} color='var(--placeholder-text-color)'>
      {label} :
    </Typography>

    {items?.length ? (
      _map(items, (item: any, index: number) => (
        <Link
          key={item?.id || index}
          href={`/fitness-videos/fitness-journey-videos?${queryKey}=${item?.id}`}
        >
          <Typography color='var(--link-color)'>
            {item?.name}
            {index < items.length - 1 && ', '}
          </Typography>
        </Link>
      ))
    ) : (
      <Typography color='inherit'>-</Typography>
    )}
  </Grid>
);

const MediaFodDetail = () => {
  const { getListQuery, getOneQuery, addUpdateQuery } = useApiQueries();
  useLangTranslation({
    menu: ['Media'],
    sub_menu: {
      Media: ['Media', 'Fitnessvideos'],
    },
  });
  const { t } = useTranslation();
  // const { id } = useParams<any>();
  const params = useParams<{ id: string[] }>();
  const id = params?.id ? params.id : NULL;
  const { matchedTitlesMap } = NavbarMenuFilter();
  const [loading, setLoading] = useState(false);
  const { user } = useAuth();
  const router: any = useRouter();
  const tabsParams = useSearchParams();
  const successToast = useErrorToast('success');
  const serverErrorToast = useServerToast();
  const [currentVideo, setCurrentVideo] = useState<any>({});
  const [activeTab, setActiveTab] = useState(0);
  const [ratings, setRatings] = useState<any>({});
  const [tabVideos, setTabVideos] = useState<any>([]);
  const [finalVideoList, setFinalVideoList] = useState<any[]>([]);
  const [favLoading, setFavLoading] = useState<any>({});
  const isMobile = useMediaQuery(SCREEN_SOLUTION.MOBILE);
  const leftSideRef = React.useRef<HTMLDivElement>(null);

  const SelectedVideoData = async () => {
    setLoading(true);
    try {
      const filterResponse = await getOneQuery(
        '/media-fitness/videos/get-one',
        {
          user_id: user?.id,
          org_id: user?.org_id,
          id: id,
        }
      );
      if (filterResponse?.data?.success === 1) {
        const videoData = filterResponse.data.data;
        setCurrentVideo(videoData);
        getPaginateData(
          _map(videoData?.fvc, (item: any) => item?.id).join(',')
        );
        setLoading(false);
      } else {
        setLoading(false);
        getPaginateData(null);
      }
    } catch (error) {
      serverErrorToast(error);
      setLoading(false);
    }
  };

  const getPaginateData: any = async (categories?: string) => {
    const categoryString =
      categories ?? _map(currentVideo?.fvc, (item: any) => item?.id).join(',');
    setTabVideos([]);
    setLoading(true);
    try {
      const paginateResponse = await getOneQuery(
        '/media-fitness/videos/paginate',
        {
          org_id: user?.org_id,
          user_id: user?.id,
          saved_videos: false,
          categories: categoryString,
        }
      );
      if (paginateResponse?.data?.success === 1) {
        const videoData = paginateResponse?.data?.data;
        setTabVideos(videoData);
        const {
          data: {
            data: { list, page, pages, limit, total },
          },
        } = paginateResponse;
        setFinalVideoList((prev) => [...prev, ...list]);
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
      router.push('../fitness-videos/fitness-journey-videos');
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
        form_status: 2,
      };
      const { data: bookmarkResponse } = await getListQuery(
        'user/settings/toggle-favorites',
        payload
      );
      if (bookmarkResponse?.success === 1) {
        const updateReocrd = _find(
          finalVideoList,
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

  const renderVideoPlayer = () => {
    return (
      <StyledBox>
        {currentVideo?.v_id ? (
          <BrightcovePlayer
            id='playlist-player-id'
            accountId='6057949464001'
            videoId={`ref:${currentVideo?.v_id}`}
            playerId='ipd6vBwVT'
            onSuccess={({ ref }: any) => {
              ref?.on('play', () => {
                dispatch(
                  fitnessClickPost(addUpdateQuery, {
                    activity_id: 4887,
                    v_id: currentVideo?.id,
                  })
                );
              });
            }}
            options={{
              responsive: true,
              autoplay: false,
              muted: true,
            }}
            poster={currentVideo?.image_thumb}
          />
        ) : (
          <ReactPlayer
            src={currentVideo?.v_link || NULL}
            controls={true}
            loop={true}
            width='100%'
            height='100%'
            onPlay={() => {
              dispatch(
                fitnessClickPost(addUpdateQuery, {
                  activity_id: 4887,
                  v_id: currentVideo?.id,
                })
              );
            }}
            light={
              <FallbackImage
                src={currentVideo?.image_thumb || `/images/zomo-health.png`}
                alt='Video'
                width={764}
                height={446}
                sx={{
                  borderRadius: '27px',
                  cursor: 'pointer',
                  width: '100%',
                  minHeight: isMobile ? 'auto' : 446,
                  height: '100%',
                }}
              />
            }
          />
        )}
      </StyledBox>
    );
  };

  const renderRelatedVideos = () => {
    return (
      <Grid
        container
        size={{ xs: 4, sm: 12, md: 4 }}
        sx={{
          backgroundColor: 'var(--module-card-back-color)',
          padding: isMobile ? '0rem' : '1.5rem',
          maxHeight: {
            xs: '100%',
            md: leftSideRef?.current?.offsetHeight || 750,
          },
          overflowY: 'auto',
          borderRadius: '12px',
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
          ? _map([1, 2, 3, 4, 5, 6], (_, index) => (
              <Grid size={12} key={index}>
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
                    navigateRoute={`../fitness-videos/${item?.id}`}
                    bookMarkClick={bookMarkClick}
                    loading={loading}
                    settings={settings}
                    callFrom='fitness'
                    size={12}
                  />
                </Fragment>
              );
            })}
      </Grid>
    );
  };

  const ratingBoxStyle: React.CSSProperties = {
    display: 'flex',
    alignItems: 'center',
    gap: '0.3125rem',
    backgroundColor: '#F1F7F8',
    borderRadius: '8px',
    padding: '8px 12px',
    backdropFilter: 'blur(8px)',
  };

  return (
    <UserContainer pageTitle={'Media'} plugin={'Media'}>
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
              title={`${t(
                `Media_${user?.org_id}`,
                matchedTitlesMap['Media'] ?? 'Media'
              )} - ${t('Fitness Video')}`}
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
                    `Media_${user?.org_id}`,
                    matchedTitlesMap['Media'] || 'Media'
                  )}{' '}
                  - {t('Fitness Video')}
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
          {loading ? (
            <Grid size={{ xs: 6, sm: 12, md: 8 }} ref={leftSideRef}>
              <Skeleton
                variant='rectangular'
                width='100%'
                height={446}
                sx={{ borderRadius: '27px' }}
              />
              <Grid
                spacing={1}
                columns={{ xs: 4, sm: 8, md: 12 }}
                container
                mt={3}
              >
                {_map([1, 2, 3, 4, 5, 6], (item, index: any) => (
                  <Grid
                    size={{ xs: index === 0 || index === 1 ? 6 : 12 }}
                    justifyItems={index === 1 ? 'right' : 'left'}
                    key={index}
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
          ) : (
            <Grid ref={leftSideRef} size={{ xs: 6, sm: 12, md: 8 }}>
              {!isMobile ? renderVideoPlayer() : null}
              <Grid
                spacing={1}
                columns={{ xs: 4, sm: 8, md: 12 }}
                container
                mt={!isMobile ? 3 : 0}
                alignItems={'flex-start'}
              >
                <Grid size={{ xs: 12, sm: 6, md: 12, lg: 6 }}>
                  <Box>
                    <Typography variant='h3' fontWeight={500}>
                      {currentVideo?.name || 'No Name'}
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
                        label={
                          <DurationInMin
                            duration={false}
                            sec={currentVideo?.duration || '00'}
                          />
                        }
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
                </Grid>
                <Grid
                  size={{ xs: 12, sm: 6, md: 12, lg: 6 }}
                  textAlign={{ xs: 'left', md: 'right' }}
                >
                  <Stack
                    direction='row'
                    alignItems='center'
                    justifyContent={{ xs: 'flex-start', md: 'flex-end' }}
                    spacing={1}
                  >
                    <Image
                      src='/images/icons/fire.gif'
                      alt='Calories'
                      width={32}
                      unoptimized
                      height={32}
                    />
                    <Typography color='#F49820'>
                      {currentVideo?.calories || '00'} {t('Calories burn')}
                    </Typography>
                    <Box style={ratingBoxStyle}>
                      <StarIcon
                        sx={{
                          color: '#FFD500',
                          fontSize: '1.25rem',
                        }}
                      />
                      <Typography
                        variant='body1'
                        fontWeight={600}
                        color='inherit'
                        lineHeight={0}
                      >
                        {currentVideo?.rating_avg || 0}
                      </Typography>
                    </Box>
                  </Stack>
                </Grid>

                {/*https://linear.app/zomo-health/issue/ZOMO-4390/20-issue-add-the-read-more */}
                <ViewMore
                  description={currentVideo?.description || 'No Description'}
                  maxChar={450}
                  sx={{
                    color: 'var(--placeholder-text-color)',
                    marginTop: 2,
                  }}
                />
                <Grid container size={{ xs: 12 }}>
                  <Grid
                    display='flex'
                    size={{ xs: 12 }}
                    alignItems='baseline'
                    gap={0.5}
                    mt={0.8}
                  >
                    <Typography
                      fontWeight={400}
                      color='var(--placeholder-text-color)'
                    >
                      {t('Difficulty')} :
                    </Typography>
                    <Typography color='inherit'>
                      {currentVideo?.fd || '-'}
                    </Typography>
                  </Grid>
                </Grid>

                <InfoRow
                  label={t('Category')}
                  items={currentVideo?.fvc}
                  queryKey='categories'
                />

                <InfoRow
                  label={t('Series')}
                  items={currentVideo?.fvs}
                  queryKey='series'
                />

                <InfoRow
                  label={t('Focus on')}
                  items={currentVideo?.fvf}
                  queryKey='focus'
                />

                <InfoRow
                  label={t('Equipment')}
                  items={currentVideo?.fve}
                  queryKey='squipment'
                />
              </Grid>
            </Grid>
          )}
          {!isMobile ? renderRelatedVideos() : null}
        </Grid>
      </CardStyled>
      {isMobile ? renderRelatedVideos() : null}
    </UserContainer>
  );
};

export default MediaFodDetail;
