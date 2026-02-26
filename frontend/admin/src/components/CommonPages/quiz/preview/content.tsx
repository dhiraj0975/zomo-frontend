// Libraries
import { Fragment } from 'react';
import Box from '@mui/material/Box';
import Stack from '@mui/material/Stack';
import styled from '@emotion/styled';
import Grid from '@mui/material/Grid';
import Typography from '@mui/material/Typography';
import Image from 'next/image';
import _map from 'lodash/map';
import _find from 'lodash/find';
import _uniq from 'lodash/uniq';
import _filter from 'lodash/filter';
import _size from 'lodash/size';
import _findIndex from 'lodash/findIndex';
import _includes from 'lodash/includes';

// Common Components
import RadioButton from '@/components/RadioButton';
import SingleButton from '@/components/CheckBox/singleButton';
import SelectBox from '@/components/SelectBox';
import HTMLText from '@/components/HTMLText';
import MatchingDragDrop from './matchingDragDrop';
import Input from './fillInTheBlankInput';

// Utils
import {
  EMPTY_STRING,
  QUESTION_ERROR_TYPE,
  NULL,
} from '@common/constants/defaults';
import { questionTypeList } from '@common/mocks/quiz';

// Icons
import CheckCircleIcon from '@mui/icons-material/CheckCircle';

const CheckCircleIconStyled = styled(CheckCircleIcon)`
  fill: var(--color-button-background-primary);
  position: absolute;
  top: 8px;
  right: 8px;
`;

const Text = styled(Box)`
  div {
    display: inline-block;
  }

  p {
    line-height: 30px;
  }

  span p {
    display: contents;
  }

  input {
    text-align: center;
  }

  .MuiStack-root {
    margin: 0 10px;
  }

  .MuiOutlinedInput-notchedOutline {
    border: none;
    border-bottom: 1px solid var(--color-common-border);
    border-radius: 0 !important;
  }
`;

const RadioButtonComponent = ({ title, checked, onClick }: any) => {
  return (
    <Box>
      <Stack
        direction='row'
        alignItems='center'
        spacing={1.3}
        onClick={onClick}
        width='fit-content'
        className='cursor-pointer user-select'
      >
        <RadioButton checked={checked} />
        <Typography color='var(--color-title)'>{title}</Typography>
      </Stack>
    </Box>
  );
};

const Content = ({
  questionsList,
  answersList,
  setAnswersList,
  requiredQuestionIds,
  removeRequiredQuestionId,
}: any) => {
  const setQuestionAnswer = (
    quizType: string,
    questionId: number,
    optionId: number | boolean,
    answer?: any
  ) => {
    removeRequiredQuestionId(questionId);
    let findQuestionFromAnswersList = _find(
      answersList,
      (list: any) => list?.questionId === questionId
    );
    switch (quizType) {
      case questionTypeList[1]?.id:
        if (findQuestionFromAnswersList) {
          let findOptionsList = _find(
            findQuestionFromAnswersList?.multipleQuestion,
            (list: any) => list?.optionId === optionId
          );
          if (findOptionsList) {
            const updatedAnswersList = _map(answersList, (list) => {
              if (list.questionId === questionId) {
                return {
                  ...list,
                  multipleQuestion: _map(
                    list?.multipleQuestion,
                    (innerList) => {
                      if (innerList.optionId === optionId) {
                        return { ...innerList, answer };
                      }
                      return innerList;
                    }
                  ),
                };
              }
              return list;
            });
            setAnswersList(updatedAnswersList);
          } else {
            const updatedAnswersList = _map(answersList, (list) => {
              if (list.questionId === questionId) {
                return {
                  ...list,
                  multipleQuestion: [
                    ...list?.multipleQuestion,
                    { optionId, answer },
                  ],
                };
              }
              return list;
            });
            setAnswersList(updatedAnswersList);
          }
        } else {
          setAnswersList([
            ...answersList,
            {
              quizType,
              questionId,
              multipleQuestion: [{ optionId, answer }],
            },
          ]);
        }
        return;
      case questionTypeList[3]?.id:
        if (findQuestionFromAnswersList) {
          const updatedAnswersList = _map(answersList, (list: any) => {
            if (list.questionId === questionId) {
              const optionExists = _includes(list.optionId, optionId);
              return {
                ...list,
                optionId: optionExists
                  ? _filter(list.optionId, (id: number) => id !== optionId)
                  : [...list.optionId, optionId],
              };
            }
            return list;
          });
          setAnswersList(updatedAnswersList);
        } else {
          setAnswersList([
            ...answersList,
            {
              quizType,
              questionId,
              optionId: [optionId],
            },
          ]);
        }
        return;
      case questionTypeList[2]?.id:
      case questionTypeList[4]?.id:
      case questionTypeList[5]?.id:
        if (findQuestionFromAnswersList) {
          const updatedAnswersList = _map(answersList, (list: any) => {
            if (list.questionId === questionId) {
              return { ...list, optionId };
            }
            return list;
          });
          setAnswersList(updatedAnswersList);
        } else {
          setAnswersList([
            ...answersList,
            {
              quizType,
              questionId,
              optionId,
            },
          ]);
        }
        return;
      case questionTypeList[6]?.id:
        if (findQuestionFromAnswersList) {
          let findOptionsList = _find(
            findQuestionFromAnswersList?.fillInTheBlank,
            (list: any) => list?.optionId === optionId
          );
          if (findOptionsList) {
            const updatedAnswersList = _map(answersList, (list) => {
              if (list.questionId === questionId) {
                return {
                  ...list,
                  fillInTheBlank: _map(list?.fillInTheBlank, (innerList) => {
                    if (innerList.optionId === optionId) {
                      return { ...innerList, answer };
                    }
                    return innerList;
                  }),
                };
              }
              return list;
            });
            setAnswersList(updatedAnswersList);
          } else {
            const updatedAnswersList = _map(answersList, (list) => {
              if (list.questionId === questionId) {
                return {
                  ...list,
                  fillInTheBlank: [
                    ...list?.fillInTheBlank,
                    { optionId, answer },
                  ],
                };
              }
              return list;
            });
            setAnswersList(updatedAnswersList);
          }
        } else {
          setAnswersList([
            ...answersList,
            {
              quizType,
              questionId,
              fillInTheBlank: [{ optionId, answer }],
            },
          ]);
        }
        return;
      case questionTypeList[7]?.id:
        if (findQuestionFromAnswersList) {
          const updatedAnswersList = _map(answersList, (list: any) => {
            if (list.questionId === questionId) {
              return { ...list, matchingDragDrop: answer };
            }
            return list;
          });
          setAnswersList(updatedAnswersList);
        } else {
          setAnswersList([
            ...answersList,
            {
              quizType,
              questionId,
              matchingDragDrop: answer,
            },
          ]);
        }
        return;
      default:
        if (findQuestionFromAnswersList) {
          const updatedAnswersList = _map(answersList, (list: any) => {
            if (list.questionId === questionId) {
              return { ...list, answer };
            }
            return list;
          });
          setAnswersList(updatedAnswersList);
        } else {
          setAnswersList([
            ...answersList,
            {
              quizType,
              questionId,
              optionId,
              answer,
            },
          ]);
        }
        return;
    }
  };

  const setSection = (quiz_type: string, list: any) => {
    let findQuestionFromAnswersList = _find(
      answersList,
      (answer: any) => answer?.questionId === list?.id
    );
    switch (quiz_type) {
      case questionTypeList[1]?.id:
        return _map(list?.mq, (option: any, index: number) => {
          let findOption = _find(
            findQuestionFromAnswersList?.multipleQuestion,
            (answer: any) => answer?.optionId === option?.id
          );
          let setAnswerTrueFalse = findOption?.answer;
          return (
            <Box
              key={index}
              marginBottom={index !== _size(list?.mq) - 1 ? 2 : 0}
            >
              <Typography marginBottom={1.25} color='var(--color-common-text)'>
                {index + 1}. {option?.question}
              </Typography>
              <Stack direction='row' alignItems='center' spacing={3}>
                <RadioButtonComponent
                  title='True'
                  checked={findOption ? setAnswerTrueFalse : false}
                  onClick={() =>
                    setQuestionAnswer(
                      list?.quiz_type,
                      list?.id,
                      option?.id,
                      true
                    )
                  }
                />
                <RadioButtonComponent
                  title='False'
                  checked={findOption ? !setAnswerTrueFalse : false}
                  onClick={() =>
                    setQuestionAnswer(
                      list?.quiz_type,
                      list?.id,
                      option?.id,
                      false
                    )
                  }
                />
              </Stack>
            </Box>
          );
        });
      case questionTypeList[2]?.id:
        return (
          <Stack direction='column' spacing={1.3}>
            {_map(list?.mc, (option: any, index: number) => {
              let setAnswerMultipleChoice =
                findQuestionFromAnswersList?.optionId === index + 1
                  ? true
                  : false;
              return (
                <Box key={index}>
                  <Stack
                    direction='row'
                    alignItems='center'
                    spacing={1.3}
                    onClick={() =>
                      setQuestionAnswer(list?.quiz_type, list?.id, index + 1)
                    }
                    width='fit-content'
                    className='cursor-pointer user-select'
                  >
                    <RadioButton
                      checked={
                        findQuestionFromAnswersList
                          ? setAnswerMultipleChoice
                          : false
                      }
                    />
                    <Typography color='var(--color-title)'>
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
          <Stack direction='column' spacing={1.3}>
            {_map(list?.mr, (option: any, index: number) => {
              return (
                <Box key={index}>
                  <SingleButton
                    title={option?.[`choice_${index + 1}`]}
                    checked={
                      findQuestionFromAnswersList
                        ? _includes(
                            findQuestionFromAnswersList?.optionId,
                            index + 1
                          )
                        : false
                    }
                    onClick={() =>
                      setQuestionAnswer(list?.quiz_type, list?.id, index + 1)
                    }
                  />
                </Box>
              );
            })}
          </Stack>
        );
      case questionTypeList[4]?.id:
        return (
          <SelectBox
            list={list?.mdd}
            name='activityType'
            placeHolder='-Select Your Answer-'
            optionKey='drop_options'
            value={
              list?.mdd?.[findQuestionFromAnswersList?.optionId - 1] || NULL
            }
            onChange={(value: any) => {
              let answerIndex =
                _findIndex(list?.mdd, (item: any) => item?.id === value?.id) +
                1;
              setQuestionAnswer(list?.quiz_type, list?.id, answerIndex);
            }}
            disableClearable
          />
        );
      case questionTypeList[5]?.id:
        return (
          <Grid container spacing={2}>
            {_map(list?.hp, (option: any, index: number) => {
              let setAnswerHotspot =
                findQuestionFromAnswersList?.optionId === index + 1
                  ? true
                  : false;
              let styledImage: any = {
                width: '100%',
                height: '100%',
                borderRadius: '6px',
                objectFit: 'contain',
                display: 'block',
              };
              let boxStyled = {
                backgroundColor: 'var(--color-footer-background)',
                border: `1px solid ${
                  findQuestionFromAnswersList && setAnswerHotspot
                    ? 'var(--color-button-background-primary)'
                    : EMPTY_STRING
                }`,
              };
              return (
                <Grid size={{ xs: 12, sm: 6, md: 3 }} key={index}>
                  <Box
                    className='cursor-pointer'
                    position='relative'
                    width='100%'
                    height='200px'
                    borderRadius='6px'
                    sx={boxStyled}
                  >
                    <Image
                      src={`${option[`image${index + 1}`]}`}
                      alt='Hot spot Image'
                      width={0}
                      height={0}
                      sizes='(min-width: 808px) 100vw, 100vw'
                      style={styledImage}
                      onClick={() =>
                        setQuestionAnswer(list?.quiz_type, list?.id, index + 1)
                      }
                      priority
                    />
                    {findQuestionFromAnswersList && setAnswerHotspot && (
                      <CheckCircleIconStyled />
                    )}
                  </Box>
                </Grid>
              );
            })}
          </Grid>
        );
      case questionTypeList[7]?.id:
        return (
          <MatchingDragDrop
            list={list?.qdd}
            defaultList={findQuestionFromAnswersList?.matchingDragDrop}
            onChange={(data: any) =>
              setQuestionAnswer(list?.quiz_type, list?.id, 0, data)
            }
          />
        );
      default:
        let setAnswerTrueFalse = findQuestionFromAnswersList?.answer;
        return (
          <Stack direction='row' alignItems='center' spacing={3}>
            <RadioButtonComponent
              title='True'
              checked={findQuestionFromAnswersList ? setAnswerTrueFalse : false}
              onClick={() =>
                setQuestionAnswer(list?.quiz_type, list?.id, list?.tf?.id, true)
              }
            />
            <RadioButtonComponent
              title='False'
              checked={
                findQuestionFromAnswersList ? !setAnswerTrueFalse : false
              }
              onClick={() =>
                setQuestionAnswer(
                  list?.quiz_type,
                  list?.id,
                  list?.tf?.id,
                  false
                )
              }
            />
          </Stack>
        );
    }
  };

  return (
    <Box maxWidth={{ lg: '90%', xl: '80%' }}>
      {_map(questionsList, (list: any, index: number) => {
        let findQuestionFromAnswersList = _find(
          answersList,
          (answer: any) => answer?.questionId === list?.id
        );
        let lastIndex = _size(questionsList) !== index + 1;
        return (
          <Box key={index} id={`question-${list?.id}`}>
            {list?.quiz_type === questionTypeList[6]?.id ? (
              <Box marginBottom={lastIndex ? 3.8 : 0}>
                <Stack direction='row' spacing={2}>
                  <Box minWidth={85}>
                    <Typography
                      fontSize={18}
                      color={
                        _includes(requiredQuestionIds, list?.id)
                          ? 'var(--color-text-error)'
                          : 'var(--color-common-text)'
                      }
                    >
                      Question :
                    </Typography>
                  </Box>
                  <Text width='100%' color='var(--color-common-text)'>
                    <Typography fontSize={18} color='var(--color-common-text)'>
                      {list?.quiz_question
                        .split('___')
                        .map((part: any, index: any) => {
                          let optionId = list?.fib?.[index + 1]?.id;
                          let findOption = _find(
                            findQuestionFromAnswersList?.fillInTheBlank,
                            (answer: any) => answer?.optionId === optionId
                          );
                          let setAnswer = findOption?.answer;
                          return (
                            <Fragment key={index}>
                              <HTMLText text={part} />
                              {index <
                                list?.quiz_question.split('___').length - 1 && (
                                <Input
                                  type='text'
                                  name={`correct_blank_${index + 1}`}
                                  value={findOption ? setAnswer : EMPTY_STRING}
                                  width={200}
                                  height={25}
                                  padding='0px 0px'
                                  questionId={list?.id}
                                  removeRequiredQuestionId={
                                    removeRequiredQuestionId
                                  }
                                  handleOnBlur={(value: string) =>
                                    setQuestionAnswer(
                                      list?.quiz_type,
                                      list?.id,
                                      optionId,
                                      value
                                    )
                                  }
                                />
                              )}
                            </Fragment>
                          );
                        })}
                    </Typography>
                  </Text>
                </Stack>
                {_includes(requiredQuestionIds, list?.id) && (
                  <Typography marginTop={1.25} color='var(--color-text-error)'>
                    {QUESTION_ERROR_TYPE[list.quiz_type]}
                  </Typography>
                )}
              </Box>
            ) : (
              <Stack direction='row' spacing={2} marginBottom={2}>
                <Box minWidth={85}>
                  <Typography
                    fontSize={18}
                    color={
                      _includes(requiredQuestionIds, list?.id)
                        ? 'var(--color-text-error)'
                        : 'var(--color-common-text)'
                    }
                  >
                    Question :
                  </Typography>
                </Box>
                <Box width='100%'>
                  <Typography fontSize={18} color='var(--color-common-text)'>
                    <HTMLText text={list?.quiz_question} />
                  </Typography>
                </Box>
              </Stack>
            )}
            {list?.quiz_type !== questionTypeList[6]?.id && (
              <Box marginBottom={lastIndex ? 3.8 : 0}>
                <Stack direction='row' spacing={2}>
                  <Box minWidth={85}>
                    <Typography
                      fontSize={18}
                      color={
                        _includes(requiredQuestionIds, list?.id)
                          ? 'var(--color-text-error)'
                          : 'var(--color-common-text)'
                      }
                    >
                      Answer :
                    </Typography>
                  </Box>
                  <Box width='100%'>{setSection(list.quiz_type, list)}</Box>
                </Stack>
                {_includes(requiredQuestionIds, list?.id) && (
                  <Typography marginTop={1.25} color='var(--color-text-error)'>
                    {QUESTION_ERROR_TYPE[list.quiz_type]}
                  </Typography>
                )}
              </Box>
            )}
          </Box>
        );
      })}
    </Box>
  );
};

export default Content;
