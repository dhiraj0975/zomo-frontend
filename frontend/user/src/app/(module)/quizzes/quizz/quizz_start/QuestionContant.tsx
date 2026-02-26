// React & Libraries
import { Fragment } from 'react';
import styled from '@emotion/styled';
import _filter from 'lodash/filter';
import _find from 'lodash/find';
import _findIndex from 'lodash/findIndex';
import _includes from 'lodash/includes';
import _map from 'lodash/map';
import _size from 'lodash/size';
import _uniq from 'lodash/uniq';

// MUI Components
import Box from '@mui/material/Box';
import Divider from '@mui/material/Divider';
import Grid from '@mui/material/Grid';
import Stack from '@mui/material/Stack';
import Typography from '@mui/material/Typography';
import useMediaQuery from '@mui/material/useMediaQuery';

// Components
import CheckBox from '@/components/CheckBox/CheckBoxButton';
import FallBackImg from '@/components/FallBackImage/FallBackImg';
import HTMLText from '@/components/HTMLText/RenderHtml';
import Input from '@/components/Input/blankInput';
import MatchingDragDrop from './matchingDragDrop';
import RadioButton from '@/components/RadioButton/RadioButton';
import SelectBox from '@/components/SelectBox';

// Constants & Mocks
import { questionTypeList } from '@common/mocks/defaults';
import {
  EMPTY_STRING,
  NULL,
  SCREEN_SOLUTION,
} from '@common/constants/defaults';

// Icons
import { AssesmentIcon } from '@/images/module';
import { useTranslation } from '@/contexts/LangContext';

const Text = styled(Box)`
  div {
    display: inline-block;
  }
  p {
    line-height: 30px;
  }

  span p {
    display: contents;
    margin: 0;
  }

  input {
    text-align: center;
  }

  .MuiStack-root {
    margin: 0 10px;
  }

  .MuiOutlinedInput-notchedOutline {
    border: none;
    border-bottom: 1px solid var(--color-border-input);
    border-radius: 0 !important;
  }
`;

// Reusable styled component for the question options stack
const OptionStack = styled(Stack)`
  svg {
    min-width: 24px;
  }
`;

// Reusable styled component for the divider
const CustomDivider = styled(Divider)`
  border-color: var(--input-border-color);
  margin: 24px 0;
`;

// Reusable styled component for the Hotspot Box
const HotspotBox = styled(Box)`
  border: 1px solid #caced4;
  display: flex;
  justify-content: center;
  align-items: center;
  border-radius: 6px;
  cursor: pointer;
  position: relative;

  &:hover {
    border-color: var(--primary-button-background-color);
  }

  &::before {
    content: '';
    position: absolute;
    top: 0;
    left: 0;
    right: 0;
    bottom: 0;
    background-color: rgba(0, 0, 0, 0.3);
    z-index: 1;
  }
`;

// Reusable styled component for the Hotspot image
const HotspotImage = styled(FallBackImg)`
  border-radius: 6px;
  width: 100%;
  max-width: 100%;
  max-height: 100%;
  object-fit: contain;
`;

// Reusable styled component for the Hotspot icon box
const HotspotIconBox = styled(Box)`
  position: absolute;
  top: 12%;
  left: 92%;
  transform: translate(-50%, -50%);
  display: flex;
  justify-content: center;
  align-items: center;
  color: black;
  z-index: 2;
`;

const RadioButtonComponent = ({
  title,
  onClick,
  value,
  question_id,
  id,
  checked,
}: any) => {
  const { t } = useTranslation();
  return (
    <Box className='cursor-pointer user-select'>
      <OptionStack
        direction='row'
        alignItems='center'
        spacing={1.3}
        onClick={() => onClick(id, value, question_id)}
        width='fit-content'
        className='cursor-pointer user-select'
      >
        <RadioButton checked={checked} />
        <Typography fontSize='1rem' color='var(--placeholder-text-color)'>
          {t(title)}
        </Typography>
      </OptionStack>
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
  const isMobile = useMediaQuery(SCREEN_SOLUTION.MOBILE);
  const isTablet = useMediaQuery(SCREEN_SOLUTION.TABLET);
  const { t } = useTranslation();

  const QUESTION_ERROR_TYPE: any = {
    MultipleQuestion: 'Please answer all question.',
    TrueFalse: 'Please select any option.',
    MatchingDropDown: 'Please select any option.',
    Hotspot: 'Please select block of image.',
    MultipleResponse: 'Please select any option.',
    FillInTheBlanks: 'Please answer the question.',
    MultipleChoice: 'Please select any option.',
    MatchingDragDrop: 'Please Match All Options.',
  };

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
              if (list?.questionId === questionId) {
                return {
                  ...list,
                  multipleQuestion: _map(
                    list?.multipleQuestion,
                    (innerList) => {
                      if (innerList?.optionId === optionId) {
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
              if (list?.questionId === questionId) {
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
      case questionTypeList[2]?.id:
        if (findQuestionFromAnswersList) {
          const updatedAnswersList = _map(answersList, (list: any) => {
            if (list?.questionId === questionId) {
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
      case questionTypeList[3]?.id:
        if (findQuestionFromAnswersList) {
          const updatedAnswersList = _map(answersList, (list: any) => {
            if (list?.questionId === questionId) {
              const optionExists = _includes(list?.optionId, optionId);
              return {
                ...list,
                optionId: optionExists
                  ? _filter(list?.optionId, (index) => index !== optionId)
                  : [...list?.optionId, optionId],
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
      case questionTypeList[4]?.id:
        if (findQuestionFromAnswersList) {
          const updatedAnswersList = _map(answersList, (list: any) => {
            if (list?.questionId === questionId) {
              return { ...list, answer: answer };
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
      case questionTypeList[5]?.id:
        if (findQuestionFromAnswersList) {
          const updatedAnswersList = _map(answersList, (list: any) => {
            if (list?.questionId === questionId) {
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
              if (list?.questionId === questionId) {
                return {
                  ...list,
                  fillInTheBlank: _map(list?.fillInTheBlank, (innerList) => {
                    if (innerList?.optionId === optionId) {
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
              if (list?.questionId === questionId) {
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
            if (list?.questionId === questionId) {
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
            if (list?.questionId === questionId) {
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
              marginBottom={_size(list?.mq) !== index + 1 ? 2 : 0}
            >
              <Typography mb={1.2} color='var(--body-text-color)'>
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
                  <OptionStack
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
                    <Typography color='var(--input-text-color)'>
                      {option?.[`opt_${index + 1}`]}
                    </Typography>
                  </OptionStack>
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
                  <OptionStack
                    direction='row'
                    alignItems='center'
                    spacing={1.3}
                    onClick={() =>
                      setQuestionAnswer(list?.quiz_type, list?.id, index + 1)
                    }
                    width='fit-content'
                    className='cursor-pointer user-select'
                  >
                    <CheckBox
                      disabled={false}
                      checked={
                        findQuestionFromAnswersList
                          ? _includes(
                              findQuestionFromAnswersList?.optionId,
                              index + 1
                            )
                          : false
                      }
                    />
                    <Typography color='var(--input-text-color)'>
                      {option?.[`choice_${index + 1}`]}
                    </Typography>
                  </OptionStack>
                </Box>
              );
            })}
          </Stack>
        );
      case questionTypeList[4]?.id:
        return (
          <Grid container columnSpacing={2.5}>
            <Grid size={{ xs: 12, sm: 4, md: 4 }}>
              <SelectBox
                list={list?.mdd}
                name='activityType'
                placeHolder='Select Your Answer'
                optionKey='drop_options'
                value={
                  list?.mdd?.[findQuestionFromAnswersList?.optionId - 1] || NULL
                }
                onChange={(value: any) => {
                  let answerIndex =
                    _findIndex(
                      list?.mdd,
                      (item: any) => item?.id === value?.id
                    ) + 1;
                  setQuestionAnswer(list?.quiz_type, list?.id, answerIndex);
                }}
                disableClearable
              />
            </Grid>
          </Grid>
        );
      case questionTypeList[5]?.id:
        return (
          <Grid container spacing={2}>
            {_map(list?.hp, (option: any, index: number) => {
              let setAnswerHotspot =
                findQuestionFromAnswersList?.optionId === index + 1
                  ? true
                  : false;
              // Declare the styling object here
              const boxStyles = {
                border: `1px solid ${
                  findQuestionFromAnswersList && setAnswerHotspot
                    ? 'var(--primary-button-background-color)'
                    : 'var(--box-input-border-color)'
                }`,
                display: 'flex',
                justifyContent: 'center',
                alignItems: 'center',
                borderRadius: '6px',
                cursor: 'pointer',
                position: 'relative',
                '&:hover': {
                  borderColor: 'var(--primary-button-background-color)',
                },
                '&::before':
                  findQuestionFromAnswersList && setAnswerHotspot
                    ? {
                        content: '""',
                        position: 'absolute',
                        top: 0,
                        left: 0,
                        right: 0,
                        bottom: 0,
                        backgroundColor: 'rgba(0, 0, 0, 0.3)',
                        zIndex: 1,
                      }
                    : {},
              };
              return (
                <Grid
                  size={{
                    xs: 6,
                    sm: 6,
                    md: 4,
                    lg: 3,
                    xl: 2.4,
                  }}
                  key={index}
                >
                  <Box
                    sx={boxStyles}
                    onClick={() =>
                      setQuestionAnswer(list?.quiz_type, list?.id, index + 1)
                    }
                  >
                    <HotspotImage
                      src={option?.[`image${index + 1}`]}
                      alt='Hot spot Image'
                      width={isMobile ? 150 : isTablet ? 200 : 300}
                      height={isMobile ? 100 : isTablet ? 150 : 200}
                    />

                    {findQuestionFromAnswersList && setAnswerHotspot && (
                      <HotspotIconBox>
                        <AssesmentIcon
                          fillColor='var(--white-color)'
                          fillShirt='var(--success-text-color)'
                        />
                      </HotspotIconBox>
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
              setQuestionAnswer(list?.quiz_type, list?.id, false, data)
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
    <Box maxWidth={{ xl: '100%' }} mb={3}>
      {_map(questionsList, (list: any, index: number) => {
        let findQuestionFromAnswersList = _find(
          answersList,
          (answer: any) => answer?.questionId === list?.id
        );
        let lastIndex = _size(questionsList) !== index + 1;
        return (
          <Fragment key={index}>
            <Box id={`question-${list?.id}`}>
              {list?.quiz_type === questionTypeList[6]?.id ? (
                <Box marginBottom={lastIndex ? 3.8 : 0}>
                  <Stack direction='row' spacing={2}>
                    <Text width='100%' color='var(--body-text-color)'>
                      <Typography
                        fontSize={'1.125rem'}
                        color='var(--body-text-color)'
                        component='div'
                      >
                        {list?.quiz_question
                          ?.split('___')
                          ?.map((part: any, index: any) => {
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
                                  list?.quiz_question?.split('___')?.length -
                                    1 && (
                                  <Input
                                    type='text'
                                    name={`correct_blank_${index + 1}`}
                                    value={
                                      findOption ? setAnswer : EMPTY_STRING
                                    }
                                    width={'150px'}
                                    maxWidth={'150px'}
                                    height={25}
                                    mobileHeight={18}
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
                    <Typography mt={1.2} color='var(--error-text-color)'>
                      {t(QUESTION_ERROR_TYPE[list?.quiz_type])}
                    </Typography>
                  )}
                </Box>
              ) : (
                <Stack direction='row' spacing={2} marginBottom={2}>
                  <Box width='100%'>
                    <Typography
                      fontSize={'1.125rem'}
                      color='var(--body-text-color)'
                    >
                      <HTMLText text={list?.quiz_question} />
                    </Typography>
                  </Box>
                </Stack>
              )}
              {list?.quiz_type !== questionTypeList[6]?.id && (
                <Box marginBottom={lastIndex ? 3.8 : 0}>
                  <Stack direction='row' spacing={2}>
                    <Box width='100%'>{setSection(list?.quiz_type, list)}</Box>
                  </Stack>
                  {_includes(requiredQuestionIds, list?.id) && (
                    <Typography mt={1.2} color='var(--error-text-color)'>
                      {t(QUESTION_ERROR_TYPE[list?.quiz_type])}
                    </Typography>
                  )}
                </Box>
              )}
            </Box>
            {lastIndex ? <CustomDivider /> : ''}
          </Fragment>
        );
      })}
    </Box>
  );
};

export default Content;
