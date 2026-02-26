'use client';

// React
import React, { Fragment, useEffect, useState } from 'react';

// Next.js
import Image from 'next/image';
import { useRouter, useSearchParams } from 'next/navigation';

// MUI Components
import Box from '@mui/material/Box';
import Divider from '@mui/material/Divider';
import Grid from '@mui/material/Grid';
import Stack from '@mui/material/Stack';
import Typography from '@mui/material/Typography';

// Third-party Libraries
import styled from '@emotion/styled';
import _map from 'lodash/map';
import _size from 'lodash/size';

// Contexts & Hooks
import useAuth from '@/contexts/useAuth';
import useLangTranslation from '@/contexts/useLangTranslation';
import { useApiQueries } from '@/api';
import { useErrorToast, useServerToast } from '@/utils/serverError';
import { useTranslation } from '@/contexts/LangContext';

// Components
import Button from '@/components/Button';
import CardStyled from '@/components/Card';
import ChipStyled from '@/components/Chip';
import FallBackImg from '@/components/FallBackImage/FallBackImg';
import HTMLText from '@/components/HTMLText/RenderHtml';
import IconButtonStyled from '@/components/IconButton';
import ModuleNameTitle from '@/components/ModuleNameTitle';
import NavbarMenuFilter from '@/components/Header/NavbarMenuFilter';
import ZomoLoadingScreen from '@/components/Zomo_Loading';

// Constants & Mocks
import {
  BUTTON_VARIANT_TYPE,
  EMPTY_OBJECT,
  EMPTY_STRING,
  STATUS,
  UNDEFINED,
} from '@common/constants/defaults';
import { questionTypeList } from '@common/mocks/defaults';

// Assets
import { NoDataFoundSvg } from '@/images/common/comminSvgFile';
import {
  AssesmentIcon,
  BackIcon,
  BackSvg,
  CorrectquizeSVG,
  ElipseSvg,
  IncorrectquizeSVG,
  TotalQuestionSVG,
  UnattendedquizeSVG,
  WringIcon,
} from '@/images/module';

const Text = styled(Box)`
  div {
    display: inline-block;
  }
  p {
    /* line-height: 30px; */
    margin: 0;
  }

  span p {
    display: contents;
    margin: 0 !important;
  }
`;

const ScoreStyled: any = styled(Box)`
  display: flex;
  justify-content: center;
  margin-top: -40px;
  /* margin-bottom: 3.125rem; */

  .board-section {
    background-color: #000000b3;
    border-radius: 12px;
    height: 10rem;
    display: flex;
    flex-direction: column;
    justify-content: center;
    align-items: center;
    position: relative;
    overflow: hidden;

    .icon {
      position: absolute;
      bottom: -8px;
      left: 0;
      opacity: 0.4;
    }
  }
`;

const AnswerOption = styled(Stack)`
  width: fit-content;

  & svg {
    min-width: 24px;
  }
`;

const CustomDivider = styled(Divider)`
  border-color: var(--input-border-color);
  margin: 14px 0;
`;

const BoxStyled = styled(Box)`
  background: linear-gradient(
    359deg,
    color-mix(in srgb, var(--theme-color), #fff 10%),
    color-mix(in srgb, var(--theme-color), #000 50%)
  );
  border-bottom-left-radius: 30px;
  border-bottom-right-radius: 30px;
`;
const AnswerText = styled(Typography)`
  font-size: 1rem;
  font-weight: 400;
  color: var(--body-text-color);
  text-transform: capitalize;
  word-break: break-all;
`;
const Result = ({
  quizId,
  correctResultData,
  incorrectAnswers,
  publishResult,
  dataQuestions,
  resultLoading,
  setDisplayResult,
  refreshQuestionsList,
  setStatus,
  setActiveTab,
}: any) => {
  useLangTranslation({
    menu: ['Quizzes'],
    sub_menu: {
      Quizzes: ['Quizzes', 'Categories'],
    },
  });
  const router = useRouter();
  const { user } = useAuth();
  const { t } = useTranslation();
  const searchParams = useSearchParams();
  const serverErrorToast = useServerToast();
  const errorToast = useErrorToast('error');
  const { matchedTitlesMap } = NavbarMenuFilter();

  const setSection = (quiz_type: any, list: any) => {
    switch (quiz_type) {
      case questionTypeList[1].id:
        return (
          <Stack spacing={2}>
            {_map(list?.mq, (option: any, index: any) => {
              const TRUE =
                option?.answer === 1
                  ? option?.submited_answer === 0
                    ? 'var(--success-text-color)'
                    : 'var(--success-text-color)'
                  : option?.submited_answer === 1
                  ? 'var(--error-text-color)'
                  : 'var(--placeholder-text-color)';

              const FALSE =
                option?.answer === 0
                  ? option?.submited_answer === 1
                    ? 'var(--success-text-color)'
                    : 'var(--success-text-color)'
                  : option?.submited_answer === 0
                  ? 'var(--error-text-color)'
                  : 'var(--placeholder-text-color)';
              return (
                <Stack key={index}>
                  <Typography
                    fontSize='1rem'
                    mb={1.5}
                    color='var(--body-text-color)'
                    textTransform='capitalize'
                  >
                    {option?.question}
                  </Typography>
                  <Stack spacing={1.2}>
                    <AnswerOption
                      direction='row'
                      alignItems='center'
                      spacing={1.3}
                    >
                      <ElipseSvg fillColor={TRUE} />
                      <Typography fontSize='1rem' color={TRUE}>
                        {t('True')}
                      </Typography>
                    </AnswerOption>
                    <AnswerOption
                      direction='row'
                      alignItems='center'
                      spacing={1.3}
                    >
                      <ElipseSvg fillColor={FALSE} />
                      <Typography fontSize='1rem' color={FALSE}>
                        {t('False')}
                      </Typography>
                    </AnswerOption>
                  </Stack>
                </Stack>
              );
            })}
          </Stack>
        );
      case questionTypeList[2].id:
        return (
          <Stack spacing={2}>
            {_map(list?.mc, (option: any, index: any) => {
              return (
                <Box key={index}>
                  <AnswerOption
                    direction='row'
                    alignItems='center'
                    spacing={1.3}
                  >
                    <ElipseSvg
                      fillColor={
                        index + 1 === option?.quest_answer
                          ? 'var(--success-text-color)'
                          : option?.submited_answer === 1
                          ? 'var(--error-text-color)'
                          : 'var(--placeholder-text-color)'
                      }
                    />
                    <Typography
                      fontSize='1rem'
                      color={
                        index + 1 === option?.quest_answer
                          ? 'var(--success-text-color)'
                          : option?.submited_answer === 1
                          ? 'var(--error-text-color)'
                          : 'var(--placeholder-text-color)'
                      }
                    >
                      {option?.[`opt_${index + 1}`]}
                    </Typography>
                  </AnswerOption>
                </Box>
              );
            })}
          </Stack>
        );
      case questionTypeList[3].id:
        return (
          <Stack spacing={2}>
            {_map(list?.mr, (option: any, index: any) => {
              return (
                <Box key={index}>
                  <AnswerOption
                    direction='row'
                    alignItems='center'
                    spacing={1.3}
                  >
                    <ElipseSvg
                      fillColor={
                        option?.correct_answer
                          ? 'var(--success-text-color)'
                          : option?.submited_answer === 1
                          ? 'var(--error-text-color)'
                          : 'var(--placeholder-text-color)'
                      }
                    />
                    <Typography
                      fontSize='1rem'
                      color={
                        option?.correct_answer
                          ? 'var(--success-text-color)'
                          : option?.submited_answer === 1
                          ? 'var(--error-text-color)'
                          : 'var(--placeholder-text-color)'
                      }
                    >
                      {option?.[`choice_${index + 1}`]}
                    </Typography>
                  </AnswerOption>
                </Box>
              );
            })}
          </Stack>
        );
      case questionTypeList[4].id:
        return (
          <Stack spacing={2}>
            <Stack spacing={2}>
              {_map(list?.mdd, (option: any, index: any) => {
                return (
                  <AnswerOption
                    key={index}
                    direction='row'
                    alignItems='center'
                    spacing={1.3}
                  >
                    <ElipseSvg
                      fillColor={
                        option?.right_answer === index + 1
                          ? 'var(--success-text-color)'
                          : option?.submited_answer === 1
                          ? 'var(--error-text-color)'
                          : 'var(--placeholder-text-color)'
                      }
                    />
                    <Typography
                      fontSize='1rem'
                      color={
                        option?.right_answer === index + 1
                          ? 'var(--success-text-color)'
                          : option?.submited_answer === 1
                          ? 'var(--error-text-color)'
                          : 'var(--placeholder-text-color)'
                      }
                    >
                      {option?.drop_options}
                    </Typography>
                  </AnswerOption>
                );
              })}
            </Stack>
          </Stack>
        );
      case questionTypeList[5].id:
        return (
          <Grid container spacing={2}>
            {_map(list?.hp, (option: any, index: number) => {
              const isSelected = option?.submited_answer === 1;
              const isCorrect = option?.correct_block === index + 1;
              const wrongAnswer = isSelected && !isCorrect;
              const imageSrc = option[`image${index + 1}`];
              const hasResult = isSelected || isCorrect || wrongAnswer;

              // Refactored styles are now declared here
              const boxStyles = {
                border: `1px solid ${
                  isCorrect
                    ? 'var(--success-text-color)'
                    : isSelected
                    ? 'var(--error-text-color)'
                    : 'var(--box-input-border-color)'
                }`,
                height: '100px',
                maxHeight: 100,
                display: 'flex',
                justifyContent: 'center',
                alignItems: 'center',
                borderRadius: '6px',
                cursor: 'pointer',
                position: 'relative',
                ...(hasResult && {
                  '&::before': {
                    content: '""',
                    position: 'absolute',
                    top: 0,
                    left: 0,
                    right: 0,
                    bottom: 0,
                    backgroundColor: 'rgba(0, 0, 0, 0.3)',
                    zIndex: 1,
                  },
                }),
              };

              const imageStyles = {
                filter: hasResult ? 'blur(1px)' : 'none',
                borderRadius: '6px',
                maxWidth: '100%',
                maxHeight: '100%',
                objectFit: 'contain',
              };

              const iconBoxStyles = {
                position: 'absolute',
                top: '12%',
                left: '92%',
                transform: 'translate(-50%, -50%)',
                display: 'flex',
                justifyContent: 'center',
                alignItems: 'center',
                color: 'black',
                zIndex: 2,
              };

              return (
                <Grid
                  key={index}
                  size={{
                    xs: 6,
                    sm: 6,
                    md: 4,
                    lg: 3,
                    xl: 2.4,
                  }}
                >
                  <Box sx={boxStyles}>
                    <FallBackImg
                      src={imageSrc}
                      alt='HotSpot Image'
                      width={200}
                      height={200}
                      sx={imageStyles}
                    />

                    {(option?.submited_answer === 1 || isCorrect) && (
                      <Box sx={iconBoxStyles}>
                        {isCorrect ? (
                          <AssesmentIcon
                            fillColor='var(--white-color)'
                            fillShirt='var(--success-text-color)'
                          />
                        ) : (
                          <WringIcon fillColor='var(--error-text-color)' />
                        )}
                      </Box>
                    )}
                  </Box>
                </Grid>
              );
            })}
          </Grid>
        );
      case questionTypeList[6].id:
        return (
          <Stack spacing={1}>
            <Grid container>
              <Grid size={{ xs: 3 }}>
                <Typography
                  fontSize='0.875rem'
                  fontWeight={400}
                  color='var(--field-disabled-text-color)'
                >
                  {t('Your answer')}
                </Typography>
              </Grid>

              <Grid size={{ xs: 3 }}>
                <Typography
                  fontSize='0.875rem'
                  fontWeight={400}
                  color='var(--field-disabled-text-color)'
                >
                  {t('Correct answer')}
                </Typography>
              </Grid>
            </Grid>

            {_map(list?.fib, (option: any, index: any) => {
              return (
                <Stack key={index}>
                  <Grid container>
                    <Grid size={{ xs: 3 }}>
                      <AnswerOption
                        direction='row'
                        alignItems='center'
                        spacing={0.5}
                      >
                        {option?.submited_answer && (
                          <ElipseSvg
                            fillColor={
                              option?.blank_options?.toLowerCase() ===
                              option?.submited_answer?.toLowerCase()
                                ? 'var(--success-text-color)'
                                : 'var(--error-text-color)'
                            }
                          />
                        )}
                        <Typography
                          fontSize='1rem'
                          fontWeight={400}
                          color={
                            option?.blank_options?.toLowerCase() ===
                            option?.submited_answer?.toLowerCase()
                              ? 'var(--success-text-color)'
                              : 'var(--error-text-color)'
                          }
                          component={'span'}
                        >
                          {option?.submited_answer ? (
                            option?.submited_answer
                          ) : (
                            <Typography
                              fontSize='0.75rem'
                              fontWeight={400}
                              color='var(--field-disabled-text-color)'
                            >
                              {t('Unattended')}
                            </Typography>
                          )}
                        </Typography>
                      </AnswerOption>
                    </Grid>
                    <Grid size={{ xs: 3 }}>
                      <AnswerOption
                        direction='row'
                        alignItems='center'
                        spacing={0.5}
                      >
                        <ElipseSvg fillColor='var(--placeholder-text-color)' />
                        <Typography
                          fontSize='1rem'
                          fontWeight={400}
                          color='var(--placeholder-text-color)'
                        >
                          {option?.blank_options}
                        </Typography>
                      </AnswerOption>
                    </Grid>
                  </Grid>
                </Stack>
              );
            })}
          </Stack>
        );
      case questionTypeList[7].id:
        return (
          <Stack spacing={1}>
            <Grid container>
              <Grid size={{ xs: 3 }}></Grid>
              <Grid size={{ xs: 3 }}>
                <Typography
                  fontSize='0.875rem'
                  fontWeight={400}
                  color='var(--field-disabled-text-color)'
                >
                  {t('Your answer')}
                </Typography>
              </Grid>

              <Grid size={{ xs: 3 }}>
                <Typography
                  fontSize='0.875rem'
                  fontWeight={400}
                  color='var(--field-disabled-text-color)'
                >
                  {t('Correct answer')}
                </Typography>
              </Grid>
              <Grid size={{ xs: 3 }}></Grid>
            </Grid>
            {_map(list?.qdd, (option: any, index: any) => {
              return (
                <Stack key={index}>
                  <Grid container>
                    <Grid size={{ xs: 3 }}>
                      <Stack direction='row' spacing={0.5}>
                        <Typography
                          fontSize='1rem'
                          fontWeight={400}
                          color='var(--body-text-color)'
                        >
                          {index + 1}.
                        </Typography>
                        <AnswerText>{option?.question}</AnswerText>
                      </Stack>
                    </Grid>

                    <Grid size={{ xs: 3 }}>
                      <AnswerOption
                        direction='row'
                        alignItems='center'
                        spacing={0.5}
                      >
                        {option?.submited_answer && (
                          <ElipseSvg
                            fillColor={
                              option?.answer === option?.submited_answer
                                ? 'var(--success-text-color)'
                                : 'var(--error-text-color)'
                            }
                          />
                        )}
                        <Typography
                          fontSize='1rem'
                          fontWeight={400}
                          color={
                            option?.answer === option?.submited_answer
                              ? 'var(--success-text-color)'
                              : 'var(--error-text-color)'
                          }
                          component={'span'}
                        >
                          {option?.submited_answer ? (
                            option?.submited_answer
                          ) : (
                            <Typography
                              fontSize='0.75rem'
                              fontWeight={400}
                              color='var(--field-disabled-text-color)'
                            >
                              {t('Unattended')}
                            </Typography>
                          )}
                        </Typography>
                      </AnswerOption>
                    </Grid>

                    <Grid size={{ xs: 3 }}>
                      <AnswerOption
                        direction='row'
                        alignItems='center'
                        spacing={0.5}
                      >
                        <ElipseSvg fillColor='var(--placeholder-text-color)' />

                        <Typography
                          fontSize='1rem'
                          fontWeight={400}
                          color='var(--placeholder-text-color)'
                          textTransform='capitalize'
                        >
                          {option?.answer}
                        </Typography>
                      </AnswerOption>
                    </Grid>
                  </Grid>
                </Stack>
              );
            })}
          </Stack>
        );
      default:
        return (
          <Stack spacing={2}>
            <Stack spacing={2}>
              <AnswerOption direction='row' alignItems='center' spacing={1.3}>
                <ElipseSvg
                  fillColor={
                    list?.tf?.quest_answer === 1
                      ? 'var(--success-text-color)'
                      : list?.tf?.submited_answer === 1
                      ? 'var(--error-text-color)'
                      : 'var(--placeholder-text-color)'
                  }
                />
                <Typography
                  fontSize='1rem'
                  color={
                    list?.tf?.quest_answer === 1
                      ? 'var(--success-text-color)'
                      : list?.tf?.submited_answer === 1
                      ? 'var(--error-text-color)'
                      : 'var(--placeholder-text-color)'
                  }
                >
                  {t('True')}
                </Typography>
              </AnswerOption>
              <AnswerOption direction='row' alignItems='center' spacing={1.3}>
                <ElipseSvg
                  fillColor={
                    list?.tf?.quest_answer === 0
                      ? 'var(--success-text-color)'
                      : list?.tf?.submited_answer === 0
                      ? 'var(--error-text-color)'
                      : 'var(--placeholder-text-color)'
                  }
                />
                <Typography
                  fontSize='1rem'
                  color={
                    list?.tf?.quest_answer === 0
                      ? 'var(--success-text-color)'
                      : list?.tf?.submited_answer === 0
                      ? 'var(--error-text-color)'
                      : 'var(--placeholder-text-color)'
                  }
                >
                  {t('False')}
                </Typography>
              </AnswerOption>
            </Stack>
          </Stack>
        );
    }
  };

  const quizScoreList = [
    {
      icon: <TotalQuestionSVG />,
      value: dataQuestions?.total,
      label: 'Total Questions',
    },
    {
      icon: <CorrectquizeSVG />,
      value: dataQuestions?.correct_quiz,
      label: 'Correct',
    },
    {
      icon: <IncorrectquizeSVG />,
      value: dataQuestions?.in_correct_quiz,
      label: 'Incorrect',
    },
    {
      icon: <UnattendedquizeSVG />,
      value: dataQuestions?.skip_quiz,
      label: 'Unattended',
    },
  ];

  const correctAnswerSize = _size(correctResultData) !== 0;
  const inCorrectAnswerSize = _size(incorrectAnswers) !== 0;

  return (
    <Fragment>
      <ModuleNameTitle
        title={
          <>
            <IconButtonStyled
              onClick={() => {
                router.push('/quizzes');
              }}
            >
              <BackSvg fillColor='var(--icon-opacity)' />
            </IconButtonStyled>
            {t(
              `Quizzes_${user?.org_id}`,
              matchedTitlesMap['Quizzes'] || 'Quizzes'
            )}{' '}
            - {t('Summary')}
          </>
        }
      />

      <CardStyled p='0'>
        {resultLoading ? (
          <Box p={3}>
            <ZomoLoadingScreen />
          </Box>
        ) : dataQuestions === null || dataQuestions === UNDEFINED ? (
          <Grid
            container
            flexDirection='column'
            alignContent='center'
            mt={10}
            mb={3}
          >
            <NoDataFoundSvg line1='Something' line2='Went Wrong' />
          </Grid>
        ) : (
          <Fragment>
            <BoxStyled
              className='flex-justify-align'
              width='100%'
              height='320px'
              position='relative'
            >
              <Box
                className='flex-justify-align'
                width='320px'
                height='320px'
                position='relative'
                borderRadius='12px'
              >
                <Box className='pulse'>
                  <Typography
                    color='var(--theme-color)'
                    fontSize='1.5rem'
                    zIndex={1}
                    textAlign={'center'}
                  >
                    {t('Your Score')}
                  </Typography>
                  <Typography
                    color='var(--theme-color)'
                    fontSize='1.75rem'
                    fontWeight={700}
                    zIndex={1}
                  >
                    {dataQuestions?.score || 0}%
                  </Typography>
                </Box>
              </Box>
            </BoxStyled>
            <ScoreStyled>
              <Grid
                container
                spacing={{ xs: 2, sm: 2, md: 3, lg: 3 }}
                width={{ xs: '90%', sm: '90%', md: '80%', lg: '75%' }}
              >
                {_map(quizScoreList, (item, index) => (
                  <Grid
                    size={{ xs: 6, sm: 6, md: 3, lg: 3 }}
                    key={index}
                    gap={3}
                  >
                    <Box key={index} className='board-section'>
                      <Box className='icon'>{item?.icon}</Box>
                      <Typography
                        color='var(--white-color)'
                        fontSize={'1.75rem'}
                        zIndex={999}
                      >
                        {item?.value}
                      </Typography>
                      <Typography
                        color='var(--white-color)'
                        fontSize={'1.125rem'}
                        zIndex={999}
                      >
                        {t(item?.label)}
                      </Typography>
                    </Box>
                  </Grid>
                ))}
              </Grid>
            </ScoreStyled>
            <Grid
              container
              columnSpacing={{ xs: 2, sm: 2, md: 3 }}
              padding='1.5rem'
              pb={0}
            >
              <Grid size={{ xs: 12 }}>
                <CardStyled
                  boxShadow='0px 2px 8px 2px rgba(0, 0, 0, 0.06)'
                  mb={publishResult === '0' ? '24' : '0'}
                >
                  <Typography
                    fontSize='1rem'
                    fontWeight={500}
                    mb='14px'
                    textAlign={{ sm: 'center', md: 'start' }}
                  >
                    {dataQuestions?.quiz_result === 0
                      ? t(
                          'Unfortunately, you did not earn a score high enough to receive credit.'
                        )
                      : t('You have earned enough to receive credit.')}
                  </Typography>
                  {dataQuestions?.quiz_result === 0 && (
                    <Stack
                      direction={{ sm: 'column', md: 'row' }}
                      spacing={2}
                      justifyContent={{ sm: 'center', md: 'space-between' }}
                      alignItems='center'
                    >
                      <Typography fontSize='1.5rem' fontWeight={600}>
                        {/* Would you like to retake this Quiz? */}
                        {t('Would you like to retake this quiz?')}
                      </Typography>
                      <Stack direction='row' gap={1.8}>
                        <Button
                          variant={BUTTON_VARIANT_TYPE.OUTLINED}
                          text='No, Thanks'
                          backgroundColor='transparent'
                          textColor='var(--primary-button-background-color)'
                          borderColor='var(--primary-button-background-color)'
                          width={110}
                          onClick={() => {
                            router.push('/quizzes');
                          }}
                        />
                        <Button
                          variant='contained'
                          text='Yes'
                          textColor='var(--white-color)'
                          backgroundColor='var(--primary-button-background-color)'
                          borderColor='var(--primary-button-background-color)'
                          width={56}
                          onClick={() => {
                            setDisplayResult(false);
                            refreshQuestionsList(UNDEFINED, 1);
                            setActiveTab(0);
                            setStatus(STATUS.STARTED);
                          }}
                        />
                      </Stack>
                    </Stack>
                  )}
                </CardStyled>
              </Grid>
            </Grid>
            {publishResult === '1' && (
              <Stack padding='1.5rem'>
                <Grid
                  container
                  columnSpacing={{ xs: 2, sm: 2, md: 3 }}
                  rowSpacing={{ xs: 2, sm: 2, md: 0 }}
                >
                  {correctAnswerSize && (
                    <Grid
                      size={{
                        xs: 12,
                        sm: 12,
                        md: inCorrectAnswerSize ? 6 : 12,
                        xl: inCorrectAnswerSize ? 6 : 12,
                      }}
                    >
                      <CardStyled
                        height='100%'
                        boxShadow='0px 5px 10px 2px rgba(0, 0, 0, 0.12)'
                      >
                        <Typography
                          variant='h3'
                          fontWeight={500}
                          textTransform={'uppercase'}
                          whiteSpace={'nowrap'}
                          color={'var(--primary-button-background-color)'}
                        >
                          {t('Correct Answers')}
                        </Typography>
                        {_map(correctResultData, (item: any, index: any) => (
                          <Stack key={index} mt={3}>
                            <Stack direction='row' spacing={1} mb={2}>
                              <Typography
                                fontSize='1.125rem'
                                color='var(--body-text-color)'
                                whiteSpace={'nowrap'}
                              >
                                {index + 1}.
                              </Typography>
                              <Text width='100%' color='var(--body-text-color)'>
                                <Typography
                                  fontSize='1.125rem'
                                  color='var(--body-text-color)'
                                  textTransform='capitalize'
                                  component='span'
                                >
                                  <HTMLText text={item?.quiz_question} />
                                </Typography>
                              </Text>
                            </Stack>

                            {setSection(item?.quiz_type, item)}
                            {item?.answer_desc && (
                              <Fragment>
                                <Typography
                                  fontSize='0.875rem'
                                  fontWeight={400}
                                  mt={1}
                                  color='var(--field-disabled-text-color)'
                                >
                                  {t('Explanation')}
                                </Typography>
                                <Typography
                                  fontSize='0.875rem'
                                  color='var(--placeholder-text-color)'
                                  mt={0.25}
                                  component='span'
                                >
                                  <HTMLText text={item?.answer_desc} />
                                </Typography>
                              </Fragment>
                            )}
                            <CustomDivider />
                          </Stack>
                        ))}
                      </CardStyled>
                    </Grid>
                  )}
                  {inCorrectAnswerSize && (
                    <Grid
                      size={{
                        xs: 12,
                        sm: 12,
                        md: correctAnswerSize ? 6 : 12,
                        xl: correctAnswerSize ? 6 : 12,
                      }}
                    >
                      <CardStyled
                        height='100%'
                        boxShadow='0px 5px 10px 2px rgba(0, 0, 0, 0.12)'
                      >
                        <Typography
                          variant='h3'
                          fontWeight={500}
                          textTransform={'uppercase'}
                          whiteSpace={'nowrap'}
                          color={'var(--primary-button-background-color)'}
                        >
                          {t('Incorrect Answers')}
                        </Typography>
                        {_map(incorrectAnswers, (item: any, index: any) => (
                          <Stack key={index} mt={3}>
                            <Stack direction='row' spacing={1} mb={1}>
                              <Typography
                                fontSize='1.125rem'
                                color='var(--body-text-color)'
                                whiteSpace={'nowrap'}
                              >
                                {index + 1}.
                              </Typography>
                              <Stack
                                direction='row'
                                justifyContent='space-between'
                                width='100%'
                                mb={1}
                              >
                                <Text
                                  width='100%'
                                  color='var(--body-text-color)'
                                >
                                  <Typography
                                    fontSize='1.125rem'
                                    color='var(--body-text-color)'
                                    textTransform='capitalize'
                                    component='span'
                                  >
                                    <HTMLText text={item?.quiz_question} />
                                  </Typography>
                                </Text>

                                <Box
                                  display={{
                                    xs: 'none',
                                    sm: 'none',
                                    md: 'block',
                                  }}
                                >
                                  <ChipStyled
                                    height='24px'
                                    label={
                                      item?.result === 'Wrong'
                                        ? 'Incorrect'
                                        : item?.result === 'Skip'
                                        ? 'Unattended'
                                        : item?.result === 'Unattempted'
                                        ? 'Unattended'
                                        : EMPTY_STRING
                                    }
                                    backgroundColor={
                                      item?.result === 'Wrong'
                                        ? 'var(--error-text-color)'
                                        : item?.result === 'Skip'
                                        ? 'var(--back-button-color)'
                                        : item?.result === 'Unattempted'
                                        ? 'var(--back-button-color)'
                                        : EMPTY_STRING
                                    }
                                    textColor={
                                      item?.result === 'Wrong'
                                        ? 'var(--white-color)'
                                        : item?.result === 'Skip'
                                        ? 'var(--box-input-label-color)'
                                        : item?.result === 'Unattempted'
                                        ? 'var(--box-input-label-color)'
                                        : EMPTY_STRING
                                    }
                                  />
                                </Box>
                              </Stack>
                            </Stack>

                            {setSection(item?.quiz_type, item)}
                            {item?.answer_desc && (
                              <Fragment>
                                <Typography
                                  fontSize='0.875rem'
                                  fontWeight={400}
                                  mt={1}
                                  color='var(--field-disabled-text-color)'
                                >
                                  {t('Explanation')}
                                </Typography>
                                <Typography
                                  fontSize='0.875rem'
                                  color='var(--placeholder-text-color)'
                                  mt={0.25}
                                  textTransform='capitalize'
                                  component='span'
                                >
                                  <HTMLText text={item?.answer_desc} />
                                </Typography>
                              </Fragment>
                            )}
                            <Box
                              display={{ sm: 'block', md: 'none' }}
                              mt={1}
                              mb={1}
                            >
                              <ChipStyled
                                height='24px'
                                label={
                                  item?.result === 'Wrong'
                                    ? 'Incorrect'
                                    : item?.result === 'Skip'
                                    ? 'Unattended'
                                    : item?.result === 'Unattempted'
                                    ? 'Unattended'
                                    : EMPTY_STRING
                                }
                                backgroundColor={
                                  item?.result === 'Wrong'
                                    ? 'var(--error-text-color)'
                                    : item?.result === 'Skip'
                                    ? 'var(--back-button-color)'
                                    : item?.result === 'Unattempted'
                                    ? 'var(--back-button-color)'
                                    : EMPTY_STRING
                                }
                                textColor={
                                  item?.result === 'Wrong'
                                    ? 'var(--white-color)'
                                    : item?.result === 'Skip'
                                    ? 'var(--box-input-label-color)'
                                    : item?.result === 'Unattempted'
                                    ? 'var(--box-input-label-color)'
                                    : EMPTY_STRING
                                }
                              />
                            </Box>
                            <CustomDivider />
                          </Stack>
                        ))}
                      </CardStyled>
                    </Grid>
                  )}
                </Grid>
              </Stack>
            )}
          </Fragment>
        )}
      </CardStyled>
    </Fragment>
  );
};

export default Result;
