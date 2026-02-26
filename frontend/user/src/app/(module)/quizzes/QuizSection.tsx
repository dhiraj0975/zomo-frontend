// Libraries
import { Fragment, useEffect, useState } from 'react';
import Link from 'next/link';
import { useFormik } from 'formik';
import { useRouter } from 'next/navigation';
import Box from '@mui/material/Box';
import Grid from '@mui/material/Grid';
import Stack from '@mui/material/Stack';
import Typography from '@mui/material/Typography';
import EventIcon from '@mui/icons-material/Event';
import styled from '@emotion/styled';
import _isEmpty from 'lodash/isEmpty';
import _map from 'lodash/map';
import _size from 'lodash/size';

// Common Components
import Button from '@/components/Button';
import FallBackImg from '@/components/FallBackImage/FallBackImg';
import ModalStyled from '@/components/Modal';
import RenderHTMLText from '@/components/HTMLText';
import SelectBox from '@/components/SelectBox';
import ViewMore from '@/components/ViewMore';
import { QuizLoader } from './QuizLoader';

// Utils
import { useErrorToast, useServerToast } from '@/utils/serverError';
import {
  BUTTON_TYPE,
  EMPTY_STRING,
  UNDEFINED,
  NULL,
} from '@common/constants/defaults';
import { getVideoThumbnail } from '@common/helpers/defaults';

// Contexts
import useAuth from '@/contexts/useAuth';
import { useTranslation } from '@/contexts/LangContext';

// Redux
import { useDispatch, useSelector, RootState } from '@/redux/store';
import { setQuizList } from '@/redux/slices/quizzesSlice';

// API
import { useApiQueries } from '@/api';

// Icons
import { NoDataFoundSvg } from '@/images/common/comminSvgFile';
import { PlayVideoSvg, QuizScoreIcon } from '@/images/module';
import { VideoIcon } from '@/images/icons/input';

const ButtonStyled: any = styled(Button)`
  &&.MuiButtonBase-root {
    &:hover {
      background: var(--primary-button-background-color) !important;
      color: var(--primary-button-text-color) !important;
      border: 1px solid var(--primary-button-background-color) !important;
    }
  }
`;

const VideoIconBox = styled(Box)`
  position: absolute;
  top: 40%;
  left: 46%;
  cursor: pointer;
`;

const CardBox = styled(Box)`
  box-shadow: 0px 0px 4px 1px #0000000f;
  border-radius: 12px;
  position: relative;
  height: 100%;
  background-color: var(--incard-background-color);
  transition: box-shadow 0.3s;

  &:hover {
    box-shadow: 0px 0px 10px 1px var(--primary-button-background-color);
    cursor: pointer;
  }
`;

interface StatusMap {
  text: string;
  color: string;
  bgColor: string;
  textColor?: string;
  iconColor: string;
  clickable: boolean;
  animation: boolean;
}

const Quizzes = () => {
  const { addUpdateQuery, getListQuery } = useApiQueries();

  const { user } = useAuth();
  const router = useRouter();
  const { t } = useTranslation();
  const errorToast = useErrorToast('error');
  const serverErrorToast = useServerToast();

  const dispatch = useDispatch();
  const {
    quizzesList: { list, categories, categoryId, refresh },
  } = useSelector((state: RootState) => state.quizzes);

  const [loading, setloading] = useState(false);
  const [open, setOpen] = useState(false);
  const [secondPopUp, setSecondPopUp] = useState(false);
  const [videoLink, setVideoLink] = useState(EMPTY_STRING);
  const [quizName, setQuizName] = useState(EMPTY_STRING);
  const [selectedItem, setSelectedItem] = useState<any>(0);
  const [secondMsg, setSecondMsg] = useState(
    'Please Watch Webinar To Proceed with this quiz'
  );

  const watchVideoClick = async (qz_assign_id: any, activity_id: any) => {
    try {
      const response: any = await addUpdateQuery('quiz/clicks/create', {
        user_id: user?.id,
        org_id: user?.org_id,
        qz_assign_id: qz_assign_id,
        activity_id: activity_id,
      });
      if (response?.data?.success === 1) {
        refreshQuestionsList(selectedItem);
      }
    } catch (error) {
      serverErrorToast(error);
    }
  };

  const handleJoinQuiz = async (
    name: string,
    title: number,
    time: any,
    verify: number,
    publish_result: number,
    vlink: string,
    qcc: any,
    vmsg: any
  ) => {
    if (qcc === null && vmsg !== '' && vlink !== '') {
      setQuizName(name);
      setSecondPopUp(true);
      setSecondMsg(vmsg);
      return;
    }
    navigateToQuiz(title, time, verify, publish_result);
  };

  const navigateToQuiz = (
    title: number,
    time: any,
    verify: any,
    publish_result: any
  ) => {
    if (verify === 1) {
      const [hours, minutes, seconds] = _map(time.split(':'), (val) => {
        const num = Number(val);
        return isNaN(num) ? 0 : num;
      });
      const totalSeconds =
        (hours ?? 0) * 3600 + (minutes ?? 0) * 60 + (seconds ?? 0);
      router.push(
        `/quizzes/quizz?qid=${encodeURIComponent(
          title
        )}&time=${encodeURIComponent(totalSeconds)}&pr=${encodeURIComponent(
          publish_result
        )}`
      );
    } else {
      router.push(
        `/quizzes/quizz?qid=${encodeURIComponent(
          title
        )}&pr=${encodeURIComponent(publish_result)}`
      );
    }
  };

  const handleWatchVideo = (link: string, name: string) => {
    setVideoLink(link);
    setQuizName(name);
    setOpen(true);
  };

  const refreshQuestionsList = async (catId: number) => {
    setloading(true);
    try {
      const response: any = await getListQuery(
        '/quiz/assign-quiz-org/quiz-plan',
        {
          cat_id: Number(catId),
        }
      );
      if (response?.data?.success === 1) {
        dispatch(
          setQuizList({
            list: response?.data?.data?.data,
            categories: response?.data?.data?.category_list,
            categoryId: catId,
            refresh: false,
          })
        );
        setloading(false);
      } else {
        setloading(false);
        errorToast(response?.data?.message || 'Something went wrong');
      }
    } catch (error) {
      setloading(false);
      serverErrorToast(error);
    }
  };

  useEffect(() => {
    if (_size(list) !== 0 && !refresh && categoryId === 0) return;
    refreshQuestionsList(0);
  }, []);

  const statusTextMap = (status: any, balance_retake?: any): StatusMap => {
    switch (status) {
      case 4:
        return {
          text: 'Retake',
          color: '#FFB946',
          bgColor: '#FFF5E6',
          textColor: '#FFB946',
          iconColor: '#FFB946',
          clickable: true,
          animation: false,
          // YES
        };
      case 3:
        return {
          text: 'Start Quiz',
          color: 'var(--linear-gradient)',
          textColor: '#fff',
          bgColor: 'var(--linear-gradient)',
          iconColor: 'var(--primary-button-background-color)',
          clickable: true,
          animation: true,
          // YES
        };
      case 2:
        if (balance_retake > 0) {
          return {
            // for nv5 org client requirement wise change not passed to retake ( discuss with PM )
            text: 'Retake',
            color: '#FFB946',
            bgColor: '#FFF5E6',
            textColor: '#FFB946',
            iconColor: '#FFB946',
            clickable: true,
            animation: false,
            // YES
          };
        } else {
          return {
            text: 'Not Passed',
            color: '#D9D9D9',
            bgColor: '#D9D9D9',
            textColor: '#fff',
            iconColor: '#D9D9D9',
            clickable: false,
            animation: false,
            // NOT
          };
        }
      case 1:
        return {
          text: 'Passed',
          color: '#11C15B',
          bgColor: '#DCF5E7',
          textColor: '#11C15B',
          iconColor: '#11C15B',
          clickable: false,
          animation: false,
          // NOT
        };
      case 5:
        return {
          text: 'No More Retake',
          color: '#D9D9D9',
          bgColor: '#D9D9D9',
          textColor: '#fff',
          iconColor: '#D9D9D9',
          clickable: false,
          animation: false,
          // NOT
        };
      case 6:
        return {
          text: 'Not Available',
          color: '#D9D9D9',
          bgColor: '#D9D9D9',
          textColor: '#fff',
          iconColor: '#D9D9D9',
          clickable: false,
          animation: false,
          // NOT
        };
      default:
        return {
          text: 'Start Quiz',
          color: 'var(--linear-gradient)',
          bgColor: 'var(--linear-gradient)',
          textColor: '#fff',
          iconColor: 'var(--primary-button-background-color)',
          clickable: true,
          animation: true,
        };
    }
  };

  const formik = useFormik({
    initialValues: { category: '' },
    onSubmit: (values) => {
      // Handle form submission if needed
    },
  });

  const handleCategoryChange = (selectedItem: any) => {
    setSelectedItem(selectedItem?.id);
    selectedItem === null
      ? refreshQuestionsList(0)
      : refreshQuestionsList(selectedItem.id);
  };

  const getYouTubeThumbnail = (url: string) => {
    const videoId = getVideoId(url);
    if (!videoId) {
      return null;
    }
    return `https://i.ytimg.com/vi/${videoId}/hqdefault.jpg`;
  };

  const getVideoId = (url: string) => {
    const regex =
      /(?:https?:\/\/)?(?:www\.)?(?:youtube\.com\/(?:[^\/]+\/?\/)?(?:v\/)?)?([^#\&\?\/ ]+)/i;
    const match = url.match(regex);
    if (match && match[1]) {
      return match[1];
    }
    return null;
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

  return (
    <Box>
      {loading && !open ? (
        <QuizLoader />
      ) : _isEmpty(list) || list == NULL || _size(list) <= 0 ? (
        <Grid container flexDirection='column' alignContent='center' mt={10}>
          <NoDataFoundSvg line1='No Quizzes' line2='Available' />
        </Grid>
      ) : (
        <Fragment>
          {/* {categories !== NULL && categories !== UNDEFINED && (
            <Grid container spacing={2} columns={{ xs: 4, sm: 8, md: 12 }}>
              <Grid size={{ xs: 12, sm: 12, md: 3 }}>
                <SelectBox
                  formik={formik}
                  name='category'
                  placeHolder='Select Category'
                  list={categories}
                  optionKey='name'
                  size={14}
                  onChange={handleCategoryChange}
                  height={46}
                  width='100%'
                  maxWidth='350px'
                  backgroundColor='var(--theme-opacity-10)'
                  borderColor='transparent'
                  mb={24}
                />
              </Grid>
            </Grid>
          )} */}
          <Grid container spacing={{ xs: 2, sm: 2, md: 2, lg: 3 }}>
            {_map(list, (data, index) => {
              const thumbnailUrl = getVideoThumbnail(data?.vlink);
              const boxColor = statusTextMap(
                data?.label_status,
                data?.balance_retake
              )?.iconColor;
              return (
                <Grid size={{ xs: 12, sm: 6, md: 6, lg: 4 }} key={index}>
                  <CardBox>
                    <Box padding={1.2} pb={0} position='relative'>
                      {data?.quiz?.image === '' ? (
                        <FallBackImg
                          className='image-border-radius-12'
                          src={thumbnailUrl}
                          alt='Quiz Image'
                          width={481}
                          height={163}
                          sx={{
                            width: '100%',
                            objectFit: 'cover',
                          }}
                          fallbackSrcSize={{ width: 481, height: 163 }}
                          fallbackSrc='/images/quiz_img.png'
                        />
                      ) : data?.quiz?.image !== '' ? (
                        <FallBackImg
                          className='image-border-radius-12'
                          src={data?.quiz?.image}
                          alt='Quiz Image'
                          width={481}
                          height={163}
                          sx={{
                            width: '100%',
                            objectFit: 'cover',
                          }}
                          fallbackSrcSize={{ width: 481, height: 163 }}
                          fallbackSrc='/images/quiz_img.png'
                        />
                      ) : (
                        <FallBackImg
                          className='image-border-radius-12'
                          src='/images/quiz_img.png'
                          alt='Quiz Image'
                          width={481}
                          height={163}
                          sx={{
                            width: '100%',
                            objectFit: 'cover',
                          }}
                          fallbackSrcSize={{ width: 481, height: 163 }}
                        />
                      )}
                      {data?.vlink !== EMPTY_STRING && (
                        <VideoIconBox
                          onClick={() => {
                            if (data?.is_popup === 0) {
                              watchVideoClick(data?.id, data?.activity_id);
                            } else {
                              handleWatchVideo(
                                data?.vlink,
                                data?.quiz?.quiz_name
                              );
                              watchVideoClick(data?.id, data?.activity_id);
                            }
                          }}
                        >
                          {data?.is_popup === 0 ? (
                            <Link
                              href={data?.vlink}
                              target='_blank'
                              rel='noopener noreferrer'
                            >
                              <PlayVideoSvg fillColor='#9fa3a4' />
                            </Link>
                          ) : (
                            <PlayVideoSvg fillColor='#9fa3a4' />
                          )}
                        </VideoIconBox>
                      )}
                    </Box>
                    <Box p={{ xs: 2, sm: 3 }} pt={{ xs: 1, sm: 1 }}>
                      <Grid container spacing={2}>
                        <Grid size={{ xs: 8 }} minHeight='5.125rem'>
                          <Typography
                            fontSize='1.125rem'
                            fontWeight={500}
                            component={'span'}
                          >
                            <RenderHTMLText
                              text={data?.quiz?.quiz_name}
                              sx={{ display: 'flex', flexWrap: 'wrap' }}
                            />
                          </Typography>
                          <Typography
                            fontSize='0.875rem'
                            fontWeight={400}
                            mt={1}
                            color='var(--light-color)'
                            component='span'
                          >
                            <ViewMore
                              description={data?.quiz?.quiz_description}
                              maxChar={20}
                            />
                          </Typography>
                          <Stack alignItems='center' direction='row' gap={1}>
                            <EventIcon
                              sx={{
                                color: 'var(--light-color)',
                                fontSize: '1.125rem',
                              }}
                            />
                            <Typography
                              color='var(--light-color)'
                              variant='caption'
                            >
                              {data?.start_date}
                              {' - '}
                              {data?.end_date}
                            </Typography>
                          </Stack>
                        </Grid>
                        <Grid size={{ xs: 4 }}>
                          <Stack direction='row' justifyContent='flex-end'>
                            <QuizScoreIcon
                              mainColor={boxColor}
                              value={data?.score}
                            />
                          </Stack>
                        </Grid>
                      </Grid>
                      <Box
                        display='flex'
                        flexDirection={{ xs: 'row' }}
                        alignItems='center'
                        gap={{ xs: 1, sm: 2 }}
                        mt={2}
                      >
                        {data?.vlink !== EMPTY_STRING &&
                          (data?.is_popup === 0 ? (
                            <Link
                              href={data?.vlink}
                              target='_blank'
                              rel='noopener noreferrer'
                            >
                              <ButtonStyled
                                startIcon={<VideoIcon />}
                                type={BUTTON_TYPE.BUTTON}
                                className='outline-primary'
                                text={t('Watch Webinar')}
                                width={'150px'}
                                height={40}
                                onClick={() => {
                                  watchVideoClick(data?.id, data?.activity_id);
                                }}
                              />
                            </Link>
                          ) : (
                            <ButtonStyled
                              startIcon={<VideoIcon />}
                              type={BUTTON_TYPE.BUTTON}
                              className='outline-primary'
                              onClick={() => {
                                handleWatchVideo(
                                  data?.vlink,
                                  data?.quiz?.quiz_name
                                );
                                watchVideoClick(data?.id, data?.activity_id);
                              }}
                              text={t('Watch Webinar')}
                              width={'150px'}
                              height={40}
                            />
                          ))}

                        <Button
                          HoverbgColor={
                            statusTextMap(
                              data?.label_status,
                              data?.balance_retake
                            )?.color
                          }
                          HoverColor='#fff'
                          HoverBorder={
                            statusTextMap(
                              data?.label_status,
                              data?.balance_retake
                            )?.color
                          }
                          type={BUTTON_TYPE.BUTTON}
                          className={
                            statusTextMap(
                              data?.label_status,
                              data?.balance_retake
                            )?.animation
                              ? 'animate outline-primary'
                              : 'outline-primary'
                          }
                          {...(statusTextMap(
                            data?.label_status,
                            data?.balance_retake
                          )?.clickable
                            ? {
                                onClick: () => {
                                  if (data?.balance_retake > 0) {
                                    handleJoinQuiz(
                                      data?.quiz?.quiz_name,
                                      data?.quiz?.id,
                                      data?.quiz_time,
                                      data?.time_dependent,
                                      data?.publish_result,
                                      data?.vlink,
                                      data?.qqc,
                                      data?.vmsg
                                    );
                                  }
                                },
                              }
                            : {})}
                          text={t(
                            statusTextMap(
                              data?.label_status,
                              data?.balance_retake
                            )?.text
                          )}
                          backgroundColor={
                            statusTextMap(
                              data?.label_status,
                              data?.balance_retake
                            )?.bgColor
                          }
                          borderColor={
                            statusTextMap(
                              data?.label_status,
                              data?.balance_retake
                            )?.color
                          }
                          textColor={
                            statusTextMap(
                              data?.label_status,
                              data?.balance_retake
                            )?.textColor ?? ''
                          }
                          effect='progress'
                          width={'150px'}
                          height={40}
                        />
                      </Box>
                    </Box>
                  </CardBox>
                </Grid>
              );
            })}
          </Grid>
        </Fragment>
      )}
      <ModalStyled
        open={open}
        width={800}
        onClose={() => {
          setOpen(false);
        }}
        closeButton
        title={quizName}
      >
        <iframe
          src={getYouTubeEmbedUrl(videoLink)}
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
      <ModalStyled
        open={secondPopUp}
        width={800}
        onClose={() => {
          setSecondPopUp(false);
        }}
        closeButton
        titleName
        stickyHeader
        title={quizName}
      >
        <Typography
          fontSize='0.875rem'
          fontWeight={400}
          mt={1.5}
          color='var(--light-color)'
        >
          {t(secondMsg)}
        </Typography>
      </ModalStyled>
    </Box>
  );
};

export default Quizzes;
