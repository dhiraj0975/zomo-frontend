// Libraries
import { Fragment } from 'react';
import styled from '@emotion/styled';
import Stack from '@mui/material/Stack';
import Box from '@mui/material/Box';
import Grid from '@mui/material/Grid';
import Divider from '@mui/material/Divider';
import Typography from '@mui/material/Typography';
import Image from 'next/image';
import _map from 'lodash/map';
import _size from 'lodash/size';

// Common Components
import ChipStyled from '@/components/Chip';
import HTMLText from '@/components/HTMLText';

// Utils
import { questionTypeList } from '@common/mocks/quiz';
import { EMPTY_STRING, EMPTY_FIELD } from '@common/constants/defaults';

// Icons
import { EllipsesIcon } from '@/images/quiz';

// Icons
import CheckCircleIcon from '@mui/icons-material/CheckCircle';
import CancelIcon from '@mui/icons-material/Cancel';
import {
  TotalQuestionIcon,
  CorrectQuizIcon,
  IncorrectQuizIcon,
  UnattendedQuizIcon,
} from '@/images/quiz';

const CustomDivider = styled(Divider)`
  border-color: var(--color-common-border);
  margin: 24px 0;
`;

const BoxStyled = styled(Box)`
  background: linear-gradient(180deg, #000000ad -30%, #1dc894 100%);
`;

const ScoreStyled: any = styled(Box)`
  display: flex;
  justify-content: center;
  margin-top: -40px;
  margin-bottom: 50px;

  .board-section {
    background-color: #000000b3;
    border-radius: 12px;
    height: 160px;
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

const ScoreBoard = ({ quizScore }: any) => {
  const setAnswerTrueFalse = (option: any, status: boolean) => {
    if (status) {
      let answerTrue;
      if (option?.quest_answer === 1) {
        answerTrue = 'var(--color-button-background-primary)';
      } else if (option?.submited_answer === 1) {
        answerTrue = 'var(--color-text-error)';
      } else {
        answerTrue = 'var(--color-button-text-secondary)';
      }
      return answerTrue;
    } else {
      let answerFalse;
      if (option?.quest_answer === 0) {
        answerFalse = 'var(--color-button-background-primary)';
      } else if (option?.submited_answer === 0) {
        answerFalse = 'var(--color-text-error)';
      } else {
        answerFalse = 'var(--color-button-text-secondary)';
      }
      return answerFalse;
    }
  };

  const setSection = (quiz_type: any, list: any) => {
    switch (quiz_type) {
      case questionTypeList[1]?.id:
        return (
          <Stack spacing={2}>
            {_map(list?.mq, (option: any) => {
              let answerMultiQuestionTrue =
                option?.answer === 1
                  ? 'var(--color-button-background-primary)'
                  : option?.submited_answer === 1
                  ? 'var(--color-text-error)'
                  : 'var(--color-button-text-secondary)';
              let answerMultiQuestionFalse =
                option?.answer === 0
                  ? 'var(--color-button-background-primary)'
                  : option?.submited_answer === 0
                  ? 'var(--color-text-error)'
                  : 'var(--color-button-text-secondary)';
              return (
                <Stack>
                  <Typography
                    marginBottom={1.25}
                    color='var(--color-common-text)'
                  >
                    {option?.question}
                  </Typography>
                  <Stack spacing={1.3}>
                    <Stack
                      direction='row'
                      alignItems='center'
                      spacing={1.3}
                      width='fit-content'
                    >
                      <EllipsesIcon fillColor={answerMultiQuestionTrue} />
                      <Typography color={answerMultiQuestionTrue}>
                        True
                      </Typography>
                    </Stack>
                    <Stack
                      direction='row'
                      alignItems='center'
                      spacing={1.3}
                      width='fit-content'
                    >
                      <EllipsesIcon fillColor={answerMultiQuestionFalse} />
                      <Typography color={answerMultiQuestionFalse}>
                        False
                      </Typography>
                    </Stack>
                  </Stack>
                </Stack>
              );
            })}
          </Stack>
        );
      case questionTypeList[2]?.id:
        return (
          <Stack spacing={1.3}>
            {_map(list?.mc, (option: any, index: any) => {
              let answerMultiChoice =
                option?.quest_answer === index + 1
                  ? 'var(--color-button-background-primary)'
                  : option?.submited_answer === 1
                  ? 'var(--color-text-error)'
                  : 'var(--color-button-text-secondary)';
              return (
                <Box key={index}>
                  <Stack
                    direction='row'
                    alignItems='center'
                    spacing={1.3}
                    width='fit-content'
                  >
                    <EllipsesIcon fillColor={answerMultiChoice} />
                    <Typography color={answerMultiChoice}>
                      {option?.[`opt_${index + 1}`]}
                    </Typography>
                  </Stack>
                </Box>
              );
            })}
          </Stack>
        );
      case questionTypeList[3]?.id:
        return (
          <Stack spacing={1.3}>
            {_map(list?.mr, (option: any, index: any) => {
              let answerMultiResponse = option?.correct_answer
                ? 'var(--color-button-background-primary)'
                : option?.submited_answer === 1
                ? 'var(--color-text-error)'
                : 'var(--color-button-text-secondary)';
              return (
                <Box key={index}>
                  <Stack
                    direction='row'
                    alignItems='center'
                    spacing={1.3}
                    width='fit-content'
                  >
                    <EllipsesIcon fillColor={answerMultiResponse} />
                    <Typography color={answerMultiResponse}>
                      {option?.[`choice_${index + 1}`]}
                    </Typography>
                  </Stack>
                </Box>
              );
            })}
          </Stack>
        );
      case questionTypeList[4]?.id:
        return (
          <Stack spacing={1.3}>
            {_map(list?.mdd, (option: any, index: any) => {
              let answerMatchingDropDown =
                option?.right_answer === index + 1
                  ? 'var(--color-button-background-primary)'
                  : option?.submited_answer === 1
                  ? 'var(--color-text-error)'
                  : 'var(--color-button-text-secondary)';
              return (
                <Stack
                  key={index}
                  direction='row'
                  alignItems='center'
                  spacing={1.3}
                  width='fit-content'
                >
                  <EllipsesIcon fillColor={answerMatchingDropDown} />
                  <Typography color={answerMatchingDropDown}>
                    {option?.drop_options}
                  </Typography>
                </Stack>
              );
            })}
          </Stack>
        );
      case questionTypeList[5]?.id:
        return (
          <Grid container spacing={2}>
            {_map(list?.hp, (option: any, index: number) => {
              const isCorrect = option.correct_block === index + 1;
              const isSelected = option.submited_answer === 1;
              const imageSrc = `${option[`image${index + 1}`]}?${Date.now()}`;
              let styledImage: any = {
                width: '100%',
                height: '100%',
                borderRadius: '6px',
                objectFit: 'contain',
                display: 'block',
              };
              let boxStyled = {
                width: '100%',
                height: correctAnswerSize ? '130px' : '200px',
                backgroundColor: 'var(--color-footer-background)',
                border: `1px solid ${
                  isCorrect
                    ? 'var(--color-button-background-primary)'
                    : isSelected
                    ? 'var(--color-text-error)'
                    : EMPTY_STRING
                }`,
                borderRadius: '6px',
              };
              let cancelIcon = {
                fill: 'var(--color-text-error)',
                position: 'absolute',
                top: '8px',
                right: '8px',
              };
              let circleIcon = {
                fill: 'var(--color-button-background-primary)',
                position: 'absolute',
                top: '8px',
                right: '8px',
              };
              return (
                <Grid size={{ xs: 12, sm: 6, md: 3 }} key={index}>
                  <Box position='relative' sx={boxStyled}>
                    <Image
                      src={imageSrc}
                      alt='Hot spot Image'
                      width={0}
                      height={0}
                      sizes='(min-width: 808px) 100vw, 100vw'
                      style={styledImage}
                      priority
                    />
                    {isSelected && !isCorrect && <CancelIcon sx={cancelIcon} />}
                    {isCorrect && <CheckCircleIcon sx={circleIcon} />}
                  </Box>
                </Grid>
              );
            })}
          </Grid>
        );
      case questionTypeList[6]?.id:
        return (
          <Grid container spacing={2}>
            {_map(list?.fib, (option: any, index: any) => {
              let answerFillInTheBlank =
                option?.submited_answer_status === 1
                  ? 'var(--color-button-background-primary)'
                  : 'var(--color-text-error)';
              return (
                <Fragment>
                  <Grid size={{ xs: 12, sm: 12, md: 12, lg: 6 }}>
                    <Stack spacing={1.3}>
                      {index === 0 && (
                        <Typography fontWeight={600} marginBottom={1.5}>
                          Your answer
                        </Typography>
                      )}
                      <Stack
                        direction='row'
                        alignItems='center'
                        spacing={1.3}
                        width='fit-content'
                      >
                        <EllipsesIcon fillColor={answerFillInTheBlank} />
                        <Typography color={answerFillInTheBlank}>
                          {option?.submited_answer || EMPTY_FIELD}
                        </Typography>
                      </Stack>
                    </Stack>
                  </Grid>
                  <Grid size={{ xs: 12, sm: 12, md: 12, lg: 6 }}>
                    <Stack spacing={1.3}>
                      {index === 0 && (
                        <Typography fontWeight={600} marginBottom={1.5}>
                          Correct answer
                        </Typography>
                      )}
                      <Stack
                        direction='row'
                        alignItems='center'
                        spacing={1.3}
                        width='fit-content'
                      >
                        <EllipsesIcon fillColor='var(--color-button-text-secondary)' />
                        <Typography color='var(--color-button-text-secondary)'>
                          {option?.blank_options}
                        </Typography>
                      </Stack>
                    </Stack>
                  </Grid>
                </Fragment>
              );
            })}
          </Grid>
        );
      case questionTypeList[7]?.id:
        return (
          <Grid container spacing={2}>
            {_map(list?.qdd, (option: any, index: any) => {
              let answerMatchingDropDrop =
                option?.answer === option?.submited_answer
                  ? 'var(--color-button-background-primary)'
                  : 'var(--color-text-error)';
              return (
                <Fragment>
                  <Grid size={{ xs: 12, sm: 12, md: 6, lg: 4 }}>
                    <Stack spacing={1.3}>
                      {index === 0 && (
                        <Typography
                          fontWeight={600}
                          className='visibility-hidden'
                        >
                          List
                        </Typography>
                      )}
                      <Stack direction='row' spacing={1.3}>
                        <Typography>{index + 1}.</Typography>
                        <Typography>{option?.question}</Typography>
                      </Stack>
                    </Stack>
                  </Grid>
                  <Grid size={{ xs: 12, sm: 12, md: 6, lg: 4 }}>
                    <Stack spacing={1.3}>
                      {index === 0 && (
                        <Typography fontWeight={600}>Your answer</Typography>
                      )}
                      <Stack
                        direction='row'
                        alignItems='center'
                        spacing={1.3}
                        width='fit-content'
                      >
                        <EllipsesIcon fillColor={answerMatchingDropDrop} />
                        <Typography color={answerMatchingDropDrop}>
                          {option?.submited_answer || EMPTY_FIELD}
                        </Typography>
                      </Stack>
                    </Stack>
                  </Grid>
                  <Grid size={{ xs: 12, sm: 12, md: 6, lg: 4 }}>
                    <Stack spacing={1.3}>
                      {index === 0 && (
                        <Typography fontWeight={600}>Correct answer</Typography>
                      )}
                      <Stack
                        direction='row'
                        alignItems='center'
                        spacing={1.3}
                        width='fit-content'
                      >
                        <EllipsesIcon fillColor='var(--color-button-text-secondary)' />
                        <Typography color='var(--color-button-text-secondary)'>
                          {option?.answer}
                        </Typography>
                      </Stack>
                    </Stack>
                  </Grid>
                </Fragment>
              );
            })}
          </Grid>
        );
      default:
        let answerTrue = setAnswerTrueFalse(list?.tf, true);
        let answerFalse = setAnswerTrueFalse(list?.tf, false);
        return (
          <Stack spacing={1.3}>
            <Box>
              <Stack
                direction='row'
                alignItems='center'
                spacing={1.3}
                width='fit-content'
              >
                <EllipsesIcon fillColor={answerTrue} />
                <Typography color={answerTrue}>True</Typography>
              </Stack>
            </Box>
            <Box>
              <Stack
                direction='row'
                alignItems='center'
                spacing={1.3}
                width='fit-content'
              >
                <EllipsesIcon fillColor={answerFalse} />
                <Typography color={answerFalse}>False</Typography>
              </Stack>
            </Box>
          </Stack>
        );
    }
  };

  const quizScoreList = [
    {
      icon: <TotalQuestionIcon />,
      value: quizScore?.total,
      label: 'Total Question',
    },
    {
      icon: <CorrectQuizIcon />,
      value: quizScore?.correct_quiz,
      label: 'Correct',
    },
    {
      icon: <IncorrectQuizIcon />,
      value: quizScore?.in_correct_quiz,
      label: 'Incorrect',
    },
    {
      icon: <UnattendedQuizIcon />,
      value: quizScore?.skip_quiz,
      label: 'Unattended',
    },
  ];

  const correctAnswerSize = _size(quizScore?.correct) > 0;
  const inCorrectAnswerSize = _size(quizScore?.in_correct) > 0;

  return (
    <Box>
      <BoxStyled
        className='flex-justify-align'
        width='100%'
        height='415px'
        position='relative'
        borderRadius='12px'
      >
        <Box
          className='flex-justify-align'
          width='320px'
          height='320px'
          position='relative'
          borderRadius='12px'
        >
          <Box className='quiz-score'>
            <Typography
              color='var(--color-button-background-primary)'
              fontSize={24}
              marginBottom={1.25}
              zIndex={1}
            >
              Your Score
            </Typography>
            <Typography
              color='var(--color-button-background-primary)'
              fontSize={28}
              fontWeight={700}
              zIndex={1}
            >
              {quizScore?.score}%
            </Typography>
          </Box>
        </Box>
      </BoxStyled>
      <ScoreStyled>
        <Grid container spacing={3} width='75%'>
          {_map(quizScoreList, (item, index) => (
            <Grid size={{ xs: 12, sm: 12, md: 6, lg: 3 }} key={index} gap={3}>
              <Box key={index} className='board-section'>
                <Box className='icon'>{item.icon}</Box>
                <Typography
                  color='var(--color-white)'
                  fontSize={28}
                  marginBottom={1.25}
                >
                  {item.value}
                </Typography>
                <Typography color='var(--color-white)' fontSize={18}>
                  {item.label}
                </Typography>
              </Box>
            </Grid>
          ))}
        </Grid>
      </ScoreStyled>
      <Grid container columnSpacing={3} rowGap={{ xs: 5 }}>
        {correctAnswerSize && (
          <Grid
            size={{
              xs: 12,
              sm: 12,
              md: inCorrectAnswerSize ? 6 : 12,
              xl: inCorrectAnswerSize ? 6 : 12,
            }}
          >
            <Typography
              variant='h2'
              marginBottom={3}
              color='var(--color-button-background-primary)'
            >
              CORRECT ANSWERS
            </Typography>
            <Box>
              {_map(quizScore?.correct, (item: any, index: any) => (
                <Stack key={index}>
                  <Stack direction='row' spacing={1} marginBottom={2}>
                    <Typography
                      fontSize={18}
                      color='var(--color-common-text)'
                      whiteSpace='nowrap'
                    >
                      {index + 1}.
                    </Typography>
                    <Typography fontSize={18} color='var(--color-common-text)'>
                      <HTMLText text={item?.quiz_question} />
                    </Typography>
                  </Stack>
                  {setSection(item?.quiz_type, item)}
                  {item?.answer_desc && (
                    <Box>
                      <Typography
                        fontSize={16}
                        fontWeight={600}
                        marginTop={2}
                        marginBottom={0.625}
                      >
                        Explanation
                      </Typography>
                      <Typography
                        fontSize={14}
                        color='var(--color-button-text-secondary)'
                      >
                        <HTMLText text={item?.answer_desc} />
                      </Typography>
                    </Box>
                  )}
                  {index !== _size(quizScore?.correct) - 1 && <CustomDivider />}
                </Stack>
              ))}
            </Box>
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
            <Typography
              variant='h2'
              marginBottom={3}
              color='var(--color-text-error)'
            >
              INCORRECT ANSWERS
            </Typography>
            <Box>
              {_map(quizScore?.in_correct, (item: any, index: any) => (
                <Stack key={index}>
                  <Stack direction='row' spacing={1} marginBottom={1.5}>
                    <Typography
                      fontSize={18}
                      color='var(--color-common-text)'
                      whiteSpace='nowrap'
                    >
                      {index + 1}.
                    </Typography>
                    <Stack
                      direction='row'
                      justifyContent='space-between'
                      width='100%'
                    >
                      <Typography
                        color='var(--color-common-text)'
                        fontSize={18}
                      >
                        <HTMLText text={item?.quiz_question} />
                      </Typography>
                      <ChipStyled
                        label={
                          item.result === 'Wrong'
                            ? 'Incorrect'
                            : item.result === 'Skip'
                            ? 'Unattended'
                            : EMPTY_STRING
                        }
                        backgroundColor={
                          item.result === 'Wrong'
                            ? 'var(--color-text-error)'
                            : item.result === 'Skip'
                            ? 'var(--color-text-error)'
                            : EMPTY_STRING
                        }
                        textColor={
                          item.result === 'Wrong'
                            ? 'var(--color-white)'
                            : item.result === 'Skip'
                            ? 'var(--color-white)'
                            : EMPTY_STRING
                        }
                      />
                    </Stack>
                  </Stack>
                  {setSection(item?.quiz_type, item)}
                  {item?.answer_desc && (
                    <Box>
                      <Typography
                        fontSize={16}
                        fontWeight={600}
                        marginTop={2}
                        marginBottom={0.625}
                      >
                        Explanation
                      </Typography>
                      <Typography
                        fontSize={14}
                        color='var(--color-button-text-secondary)'
                      >
                        <HTMLText text={item?.answer_desc} />
                      </Typography>
                    </Box>
                  )}
                  {index !== _size(quizScore?.in_correct) - 1 && (
                    <CustomDivider />
                  )}
                </Stack>
              ))}
            </Box>
          </Grid>
        )}
      </Grid>
    </Box>
  );
};

export default ScoreBoard;
