// Libraries
import { Fragment, useEffect, useState } from 'react';
import { useFormik } from 'formik';
import { useRouter, useSearchParams } from 'next/navigation';
import Grid from '@mui/material/Grid';
import Box from '@mui/material/Box';
import Stack from '@mui/material/Stack';
import Typography from '@mui/material/Typography';
import useMediaQuery from '@mui/material/useMediaQuery';
import _map from 'lodash/map';
import _find from 'lodash/find';
import _size from 'lodash/size';
import _isEmpty from 'lodash/isEmpty';
import _throttle from 'lodash/throttle';

// Common Components
import Button from '@/components/Button';
import SelectBox from '@/components/SelectBox';
import SliderComponent from '@/components/Slider';
import SearchInput from '@/components/Input/searchInput';
import AccessTimeIcon from '@mui/icons-material/AccessTime';

import ModalStyled from '@/components/Modal';
import FallBackImg from '@/components/FallBackImage/FallBackImg';
import VideoSkeleton from '@/app/(module)/(media)/component/LeftFlip/VideoSkeleton';

// Utils
import {
  BUTTON_VARIANT_TYPE,
  EMPTY_STRING,
  SCREEN_SOLUTION,
  EMPTY_ARRAY,
  UNDEFINED,
  LIMIT,
  NULL,
} from '@common/constants/defaults';
import { Form } from '@/styles/common';
import { useServerToast } from '@/utils/serverError';
import { checkIsFilterEmpty } from '@common/helpers/defaults';
import { getVideoThumbnail } from '@common/helpers/defaults';

// Contexts
import useAuth from '@/contexts/useAuth';
import { useTranslation } from '@/contexts/LangContext';

// Redux
import { useDispatch, useSelector, RootState } from '@/redux/store';
import { setWebinarQuizList } from '@/redux/slices/quizzesSlice';

// API
import { useApiQueries } from '@/api';

// Icons
import { NoDataFoundSvg } from '@/images/common/comminSvgFile';
import { PlayVideoSvg } from '@/images/module';
import DurationInMin from '@/components/VideoDuration';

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

const sortsList = [
  { id: 0, title: 'Default' },
  { id: 1, title: 'Time' },
  { id: 2, title: 'A to Z' },
  { id: 3, title: 'Z to A' },
];

const WebinarQuiz = () => {
  const { getPaginationQuery } = useApiQueries();

  const { user } = useAuth();
  const router: any = useRouter();
  const searchParams = useSearchParams();
  const serverErrorToast = useServerToast();
  const { t } = useTranslation();

  const isMobile = useMediaQuery(SCREEN_SOLUTION.MOBILE);
  const isLDesktop = useMediaQuery(SCREEN_SOLUTION.LARGE_DESKTOP);

  const search: any = searchParams.get('search') || NULL;
  const durationMin: any = searchParams.get('durationMin') || NULL;
  const durationMax: any = searchParams.get('durationMax') || NULL;
  const sortBy: any = searchParams.get('sortBy') || NULL;

  const dispatch = useDispatch();
  const {
    webinarQuizList: { list, paginate, filters },
  } = useSelector((state: RootState) => state.quizzes);
  const oldList = list;

  const [loading, setLoading] = useState(false);
  const [viewVideo, setViewVideo] = useState<boolean | any>(false);
  const [isPaginateCall, setIsPaginateCall] = useState(false);

  const refresh = async (
    filters: any = {},
    isPaginateCall: boolean = false
  ) => {
    setLoading(true);
    const isFiltersEmpty = checkIsFilterEmpty(filters);
    try {
      const response = await getPaginationQuery('/quiz/webinar/paginate', {
        user_id: user?.id,
        limit: 12,
        page: isPaginateCall ? paginate.page + 1 : 1,
        membership_code: user?.membership_code,
        type: 'userSide',
        ...filters,
      });
      const {
        data: {
          data: { list, page, pages, limit, total },
        },
      } = response;
      if (response?.data?.success) {
        setLoading(false);
        setIsPaginateCall(false);
        return dispatch(
          setWebinarQuizList({
            list: isPaginateCall ? [...oldList, ...list] : list,
            paginate: {
              page,
              pages,
              limit,
              total,
            },
            filters: !isFiltersEmpty ? true : false,
          })
        );
      }
      setLoading(false);
      setIsPaginateCall(false);
      dispatch(
        setWebinarQuizList({
          list: EMPTY_ARRAY,
          paginate: {
            page: 1,
            pages: 0,
            limit: LIMIT,
            total: 0,
          },
          filters: !isFiltersEmpty ? true : false,
        })
      );
    } catch (error) {
      setLoading(false);
      setIsPaginateCall(false);
      serverErrorToast(error);
    } finally {
      setLoading(false);
      setIsPaginateCall(false);
    }
  };

  const formik = useFormik({
    initialValues: {
      search: EMPTY_STRING,
      duration: [1, 50],
      sortBy: sortsList[0],
    },
    onSubmit: async (values: any) => {
      //
    },
  });

  const setDefaultFilters = () => {
    const findSortBy = _find(sortsList, { id: Number(sortBy) }) || sortsList[0];
    formik.setFieldValue('search', search || EMPTY_STRING);
    formik.setFieldValue('duration', [
      durationMin ? Number(durationMin) : 1,
      durationMax ? Number(durationMax) : 50,
    ]);
    formik.setFieldValue('sortBy', findSortBy || EMPTY_STRING);
    const filters: any = {
      search_str: search || UNDEFINED,
      duration_max: durationMax || UNDEFINED,
      duration_min: durationMin || UNDEFINED,
      sort_by: sortBy || UNDEFINED,
    };
    const isEmpty = checkIsFilterEmpty(filters);
    if (!isEmpty) {
      return filters;
    }
    return UNDEFINED;
  };

  useEffect(() => {
    const defaultFilters = setDefaultFilters();
    const checkFilters = !defaultFilters && filters;
    if (_size(list) !== 0 && !checkFilters) return;
    refresh(defaultFilters);
  }, []);

  const filterAllValues = (
    search: string,
    durationMin: number | undefined,
    durationMax: number | undefined,
    sortBy: any,
    isPaginateCall: boolean = false
  ) => {
    const filters = {
      search_str: search || UNDEFINED,
      duration_min:
        durationMin !== 1
          ? durationMin
            ? `00:${durationMin}:00`
            : UNDEFINED
          : UNDEFINED,
      duration_max:
        durationMax !== 50
          ? durationMax
            ? `00:${durationMax}:00`
            : UNDEFINED
          : UNDEFINED,
      sort_by: sortBy !== 0 ? sortBy : UNDEFINED,
    };
    refresh(filters, isPaginateCall);
    const query: any = new URLSearchParams();
    if (search) query.append('search', search);
    if (durationMin && durationMin !== 1)
      query.append('durationMin', durationMin);
    if (durationMax && durationMax !== 50)
      query.append('durationMax', durationMax);
    if (sortBy) query.append('sortBy', sortBy);
    if (!isPaginateCall) {
      router.push(`/quizzes?tab=1&${query.toString()}`);
    }
  };

  const handleScroll = () => {
    const scrollTop = window.pageYOffset || document.documentElement.scrollTop;
    const scrollHeight = document.documentElement.scrollHeight;
    const clientHeight = window.innerHeight;
    if (scrollTop + clientHeight >= scrollHeight - 10) {
      if (paginate?.pages !== paginate?.page) {
        setIsPaginateCall(true);
        filterAllValues(
          formik?.values?.search,
          formik?.values?.duration[0],
          formik?.values?.duration[1],
          formik?.values?.sortBy?.id,
          true
        );
      }
    }
  };

  useEffect(() => {
    window.addEventListener('scroll', handleScroll);
    return () => {
      window.removeEventListener('scroll', handleScroll);
    };
  }, [handleScroll]);

  const handleSliderChange = (event: Event, newValue: any) => {
    if (Array.isArray(newValue)) {
      formik?.setFieldValue('duration', newValue);
    }
  };

  const renderSearchComponent = () => {
    return (
      <SearchInput
        placeholder='Search'
        minWidth='100%'
        height='46px'
        formik={formik}
        name='search'
        value={formik?.values?.search}
        padding='0px 0px 0px 0px'
        handleOnClear={() => {
          formik?.setFieldValue('search', EMPTY_STRING);
          filterAllValues(
            EMPTY_STRING,
            formik?.values?.duration[0],
            formik?.values?.duration[1],
            formik?.values?.sortBy?.id
          );
        }}
        onChange={(e: any) =>
          filterAllValues(
            e.target.value,
            formik?.values?.duration[0],
            formik?.values?.duration[1],
            formik?.values?.sortBy?.id
          )
        }
      />
    );
  };

  const renderSliderComponent = () => (
    <SliderComponent
      min={1}
      max={50}
      name='duration'
      value={formik?.values?.duration}
      onChange={handleSliderChange}
    />
  );

  const renderFilterAndClearButtons = () => (
    <Fragment>
      <Button
        variant={BUTTON_VARIANT_TYPE.CONTAINED}
        text='Filter'
        width={66}
        mr={10}
        onClick={() => {
          if (
            formik?.values?.duration[0] === 1 &&
            formik?.values?.duration[1] === 50
          )
            return;
          filterAllValues(
            formik?.values?.search,
            formik?.values?.duration[0],
            formik?.values?.duration[1],
            formik?.values?.sortBy?.id
          );
        }}
      />
      <Button
        className='outline-primary'
        text='Clear'
        width='67px'
        onClick={() => {
          if (
            formik?.values?.duration[0] === 1 &&
            formik?.values?.duration[1] === 50
          )
            return;
          formik?.setFieldValue('duration', [1, 50]);
          filterAllValues(
            formik?.values?.search,
            UNDEFINED,
            UNDEFINED,
            formik?.values?.sortBy?.id
          );
        }}
      />
    </Fragment>
  );

  const renderDurationMobileFilters = () => {
    return (
      <Box width='100%'>
        <Box>
          <Typography fontWeight={500}>{t(`Duration (Min)`)}</Typography>
          {renderSliderComponent()}
          <Grid container spacing={2}>
            <Grid size={{ xs: 6 }}>
              <Typography variant='caption' color='var(--body-text-color)'>
                {t('Min')} : 1
              </Typography>
            </Grid>
            <Grid size={{ xs: 6 }}>
              <Typography
                variant='caption'
                color='var(--body-text-color)'
                textAlign='right'
              >
                {t('Max')} : 50
              </Typography>
            </Grid>
          </Grid>
        </Box>
        <Box mt={2} sx={{ display: 'flex' }}>
          {renderFilterAndClearButtons()}
        </Box>
      </Box>
    );
  };

  const renderDurationWebFilters = () => {
    return (
      <Stack direction={'row'} gap={2} alignItems={'center'}>
        <Stack width={120}>
          <Typography fontWeight={500}>{t(`Duration (Min)`)}</Typography>
        </Stack>
        <Stack width={250}>
          <Box mt={{ xs: 2, sm: 0 }}>
            <Stack
              direction={'row'}
              justifyContent='space-between'
              mb={-2}
              sx={{ width: '100%' }}
            >
              <Stack>
                <Typography variant='caption' color='var(--body-text-color)'>
                  {t('Min')} : 1
                </Typography>
              </Stack>
              <Stack>
                <Typography
                  variant='caption'
                  color='var(--body-text-color)'
                  textAlign='right'
                >
                  {t('Max')} : 50
                </Typography>
              </Stack>
            </Stack>
            {renderSliderComponent()}
          </Box>
        </Stack>
        <Box sx={{ display: 'flex', marginLeft: 2 }}>
          {renderFilterAndClearButtons()}
        </Box>
      </Stack>
    );
  };

  const getYouTubeEmbedUrl = (url: any) => {
    if (!url) return url;

    // YouTube
    const youtubeReg = /(?:youtube\.com\/watch\?v=|youtu\.be\/)([^\s&]+)/;
    const ytMatch = url?.match(youtubeReg);
    if (ytMatch && ytMatch[1]) {
      return `https://www.youtube.com/embed/${ytMatch[1]}`;
    }

    // Vimeo
    const vimeoReg = /vimeo\.com\/(\d+)/;
    const vimeoMatch = url?.match(vimeoReg);
    if (vimeoMatch && vimeoMatch[1]) {
      return `https://player.vimeo.com/video/${vimeoMatch[1]}`;
    }

    // fallback
    return url;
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

  return (
    <Box>
      <Form onSubmit={formik?.handleSubmit}>
        <Grid
          container
          spacing={2.5}
          justifyContent='space-between'
          marginBottom={3}
        >
          <Grid size={{ xs: 12, sm: 12, md: 12, lg: 3 }}>
            {renderSearchComponent()}
          </Grid>
          <Grid
            size={{ xs: 12, sm: 12, md: 12, lg: 9 }}
            className='flex-align-justify-right'
            gap={2.5}
            sx={{
              '@media (max-width: 1200px)': {
                flexDirection: 'column',
                alignItems: 'flex-end',
              },
            }}
          >
            {isMobile
              ? renderDurationMobileFilters()
              : renderDurationWebFilters()}
            <SelectBox
              mb='0'
              formik={formik}
              list={sortsList}
              name='sort_by'
              value={formik?.values?.sortBy}
              placeHolder='Sort By'
              optionKey='title'
              size={14}
              onChange={(value: any) => {
                formik?.setFieldValue('sortBy', value);
                filterAllValues(
                  formik?.values?.search,
                  formik?.values?.duration[0],
                  formik?.values?.duration[1],
                  value?.id
                );
              }}
              height={46}
              width='100%'
              maxWidth='250px'
              backgroundColor='var(--theme-opacity-10)'
              borderColor='transparent'
              disableSearchable={true}
            />
          </Grid>
        </Grid>
        <Grid container spacing={3}>
          {loading && !isPaginateCall ? (
            _map(Array(4), (_, index) => (
              <Grid size={{ xs: 12, sm: 6, md: 4, lg: 3 }} key={index}>
                <VideoSkeleton />
              </Grid>
            ))
          ) : _isEmpty(oldList) ? (
            <Fragment>
              <Grid size={{ xs: 12 }} textAlign='center'>
                <NoDataFoundSvg line1='No Data' line2='Available' />
              </Grid>
            </Fragment>
          ) : (
            <Fragment>
              {_map(oldList, (item: any, index) => {
                const thumbnailUrl = getVideoThumbnail(item?.embedded_link);
                return (
                  <Grid
                    size={{ xs: 12, sm: 6, md: 4, lg: 3 }}
                    sx={{
                      borderRadius: '10px',
                      backgroundColor: 'var(--body-background-color)',
                    }}
                    key={index}
                  >
                    <Box
                      sx={{
                        position: 'relative',
                      }}
                    >
                      <FallBackImg
                        src={thumbnailUrl}
                        alt='Webinar Video'
                        width={500}
                        height={isLDesktop ? 193 : 160}
                        sx={imageStyled}
                        fallbackSrcSize={{ width: 481, height: 163 }}
                        fallbackSrc='https://zomo-dev-frontend.s3.amazonaws.com/quiz/284/quiz_46ba9f2a6976570b0353203ec4474217.jpg'
                        onClick={() => {
                          setViewVideo({
                            title: item?.title,
                            videoLink: item?.embedded_link,
                          });
                        }}
                      />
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
                              title={item?.title}
                            >
                              {item?.title}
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
                                title={item?.title}
                              >
                                {item?.duration}
                              </Typography>
                            </Box>
                          </Box>
                        </Box>
                      </Box>
                      <Box
                        className='flex-justify-align'
                        sx={{
                          width: '100%',
                          height: '100%',
                          position: 'absolute',
                          top: '0',
                          cursor: 'pointer',
                        }}
                        onClick={() => {
                          setViewVideo({
                            title: item?.title,
                            videoLink: item?.embedded_link,
                          });
                        }}
                      >
                        <PlayVideoSvg fillColor='#9fa3a4' />
                      </Box>
                    </Box>
                  </Grid>
                );
              })}

              {isPaginateCall &&
                _map(Array(4), (_, index) => (
                  <Grid size={{ xs: 12, sm: 6, md: 4, lg: 3 }} key={index}>
                    <VideoSkeleton />
                  </Grid>
                ))}
            </Fragment>
          )}
        </Grid>
      </Form>
      <ModalStyled
        open={viewVideo}
        title={viewVideo?.title}
        onClose={() => {
          setViewVideo(false);
        }}
        width={800}
        closeButton
      >
        <iframe
          src={getYouTubeEmbedUrl(viewVideo?.videoLink)}
          width='100%'
          height={360}
          allow='autoplay; fullscreen'
          allowFullScreen
          style={{
            borderRadius: '8px',
            marginTop: '10px',
            marginBottom: '10px',
            border: 'none',
          }}
        />
      </ModalStyled>
    </Box>
  );
};

export default WebinarQuiz;
