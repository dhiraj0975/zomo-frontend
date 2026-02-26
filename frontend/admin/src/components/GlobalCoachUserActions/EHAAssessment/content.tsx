// Libraries
import { Fragment } from 'react';
import Box from '@mui/material/Box';
import Stack from '@mui/material/Stack';
import Grid from '@mui/material/Grid';
import Typography from '@mui/material/Typography';
import styled from '@emotion/styled';
import _map from 'lodash/map';
import _filter from 'lodash/filter';
import _find from 'lodash/find';
import _size from 'lodash/size';
import _forEach from 'lodash/forEach';
import _includes from 'lodash/includes';

// Common Components
import HTMLText from '@/components/HTMLText';
import RadioButton from '@/components/RadioButton';
import SingleButton from '@/components/CheckBox/singleButton';
import SelectBox from '@/components/SelectBox';
import { EMPTY_STRING, UNDEFINED, NULL } from '@common/constants/defaults';
import Input from './fillInTheBlankInput';

const StyledStack = styled(Stack)`
  flex-direction: column;
  align-items: flex-start;
  flex-wrap: wrap;
  grid-gap: 12px;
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

const Content = ({
  questionsList,
  setQuestionsList,
  requiredQuestionIds,
  removeRequiredQuestionId,
  checkParentQuestionStatus,
}: any) => {
  const handleAnswerChange = (
    questionId: number,
    type: number,
    optionId: number,
    multiDropdownNo?: number
  ) => {
    let newList: any = [...questionsList];
    _forEach(newList, (question: any) => {
      if (question?.question_id === questionId) {
        _forEach(question?.submenu, (option: any) => {
          if (multiDropdownNo !== UNDEFINED) {
            if (option?.id === optionId && option?.type === multiDropdownNo) {
              option.option_status = !option?.option_status;
            } else if (option?.type === multiDropdownNo) {
              option.option_status = false;
            }
          } else {
            if (option?.id === optionId) {
              if (type === 0) {
                option.option_status = true;
              } else {
                option.option_status = !option?.option_status;
              }
            } else if (type === 0 || type === 2) {
              option.option_status = false;
            }
          }
        });
      }
    });
    removeRequiredQuestionId(questionId);
    setQuestionsList(newList);
  };

  const handleSubCheckboxAnswerChange = (
    questionId: number,
    type: number,
    optionId: number,
    subOptionId: number
  ) => {
    let newList: any = [...questionsList];
    _forEach(newList, (question: any) => {
      if (question.question_id === questionId) {
        _forEach(question?.submenu, (option: any) => {
          if (option?.option_id === optionId) {
            _forEach(option?.option_menu, (subOption: any) => {
              if (subOption?.option_id === subOptionId) {
                subOption.option_status = !subOption?.option_status;
              } else if (type === 0 || type === 2) {
                subOption.option_status = false;
              }
            });
          }
        });
      }
    });
    setQuestionsList(newList);
  };

  const setSubCheckboxSection = (
    questionId: number,
    type: number,
    optionId: number,
    subOptionMenu: any
  ) => {
    return (
      <StyledStack marginTop={2} marginLeft={4.5}>
        {_map(subOptionMenu, (items: any, index: number) => (
          <Box key={index}>
            <SingleButton
              title={items?.option_title}
              checked={items?.option_status}
              onClick={() =>
                handleSubCheckboxAnswerChange(
                  questionId,
                  type,
                  optionId,
                  items?.option_id
                )
              }
            />
          </Box>
        ))}
      </StyledStack>
    );
  };

  const setSection = (
    questionId: number,
    type: number,
    option: any,
    questionTitle: string,
    option_answer?: any
  ) => {
    switch (type) {
      case 1:
        return (
          <StyledStack marginBottom={2}>
            {_map(option, (items: any, index: number) => (
              <Box key={index}>
                <SingleButton
                  title={items?.option_title}
                  checked={items?.option_status}
                  onClick={() =>
                    handleAnswerChange(questionId, type, items?.id)
                  }
                />
                {items?.option_status &&
                  _size(items?.optionMenu) > 0 &&
                  setSubCheckboxSection(
                    questionId,
                    type,
                    items?.id,
                    items?.optionMenu
                  )}
              </Box>
            ))}
          </StyledStack>
        );
      case 2:
        const value = _find(option, { option_status: true }) || NULL;
        return (
          <Grid container columnSpacing={2.5}>
            <Grid size={{ xs: 12, sm: 6, md: 6 }}>
              <SelectBox
                list={option}
                value={value}
                placeHolder='-Select Option-'
                optionKey='option_title'
                onChange={(value: any) =>
                  handleAnswerChange(questionId, type, value?.id)
                }
                marginBottom={15}
              />
            </Grid>
          </Grid>
        );
      case 3:
        const dropDown1OptionList = _filter(option, { type: 0 });
        const dropDown2OptionList = _filter(option, { type: 1 });
        const dropDown1Value =
          _find(dropDown1OptionList, { option_status: true }) || NULL;
        const dropDown2Value =
          _find(dropDown2OptionList, { option_status: true }) || NULL;
        return (
          <Grid container columnSpacing={2.5}>
            <Grid size={{ xs: 12, sm: 6, md: 6 }}>
              <SelectBox
                list={dropDown1OptionList}
                value={dropDown1Value}
                placeHolder='-Select Option-'
                optionKey='option_title'
                onChange={(value: any) =>
                  handleAnswerChange(questionId, type, value?.id, 0)
                }
                marginBottom={15}
              />
            </Grid>
            <Grid size={{ xs: 12, sm: 6, md: 6 }}>
              <SelectBox
                list={dropDown2OptionList}
                value={dropDown2Value}
                placeHolder='-Select Option-'
                optionKey='option_title'
                onChange={(value: any) =>
                  handleAnswerChange(questionId, type, value?.id, 1)
                }
                marginBottom={15}
              />
            </Grid>
          </Grid>
        );
      case 4:
        return (
          <Text width='100%' color='var(--color-common-text)'>
            <Typography
              fontSize={18}
              color='var(--color-common-text)'
              marginBottom={2}
            >
              {questionTitle.split('___').map((part: any, index: any) => {
                return (
                  <Fragment key={index}>
                    <HTMLText text={part} />
                    {index < questionTitle.split('___').length - 1 && (
                      <Input
                        type='text'
                        name={`correct_blank_${index + 1}`}
                        value={option_answer || EMPTY_STRING}
                        width={200}
                        height={25}
                        padding='0px 0px'
                        questionId={questionId}
                        removeRequiredQuestionId={removeRequiredQuestionId}
                        handleOnBlur={(value: string) => {
                          let newList: any = [...questionsList];
                          _forEach(newList, (question: any) => {
                            if (question?.question_id === questionId) {
                              question.option_answer = value;
                            }
                          });
                          removeRequiredQuestionId(questionId);
                          setQuestionsList(newList);
                        }}
                      />
                    )}
                  </Fragment>
                );
              })}
            </Typography>
          </Text>
        );
      default:
        return (
          <StyledStack marginBottom={2}>
            {_map(option, (items: any, index: number) => (
              <Box key={index}>
                <Stack
                  direction='row'
                  alignItems='center'
                  spacing={1.3}
                  onClick={() =>
                    handleAnswerChange(questionId, type, items?.id)
                  }
                  className='cursor-pointer user-select'
                >
                  <RadioButton checked={items?.option_status} />
                  <Typography fontSize={16} color='var(--color-title)'>
                    {items?.option_title}
                  </Typography>
                </Stack>
              </Box>
            ))}
          </StyledStack>
        );
    }
  };

  let seriesNumber = 0;

  return (
    <Box maxWidth={{ lg: '90%', xl: '80%' }}>
      {_map(questionsList, (list: any, index: number) => {
        const renderQuestion = () => {
          switch (list?.type) {
            case 1:
              const shouldDisplay =
                !list?.parent_option_id ||
                checkParentQuestionStatus(
                  list?.parent_id,
                  list?.parent_option_id
                );
              if (shouldDisplay) seriesNumber++;
              return (
                shouldDisplay && (
                  <Box id={`question-${list?.id}`} key={index}>
                    <Stack
                      direction='row'
                      spacing={{
                        xs: 2,
                        sm: 2.5,
                        md: 3,
                      }}
                      key={index}
                    >
                      <Box className='display-inline-flex' position='relative'>
                        <Typography
                          fontSize={18}
                          marginBottom={2.5}
                          whiteSpace='nowrap'
                          // color={
                          //   _includes(requiredQuestionIds, list?.id)
                          //     ? 'var(--color-text-error)'
                          //     : 'var(--color-common-text)'
                          // }
                        >
                          {seriesNumber < 10
                            ? `0${seriesNumber}`
                            : seriesNumber}
                          )
                        </Typography>
                        <Typography
                          fontSize={18}
                          marginLeft={0.625}
                          marginTop={-0.25}
                          color='var(--color-text-error)'
                          position='absolute'
                          right='-12px'
                        >
                          {list?.required === 1 && '*'}
                        </Typography>
                      </Box>
                      <Box width='100%'>
                        {list?.question_type !== 4 && (
                          <Typography
                            fontSize={18}
                            marginBottom={2.5}
                            // color={
                            //   _includes(requiredQuestionIds, list?.id)
                            //     ? 'var(--color-text-error)'
                            //     : 'var(--color-common-text)'
                            // }
                          >
                            {list.question_title}
                          </Typography>
                        )}
                        {setSection(
                          list?.question_id,
                          list?.question_type,
                          list?.submenu,
                          list?.question_title,
                          list?.option_answer
                        )}
                      </Box>
                    </Stack>
                    {_includes(requiredQuestionIds, list?.question_id) && (
                      <Typography
                        marginBottom={0.625}
                        color='var(--color-text-error)'
                      >
                        {list?.question_type === 4
                          ? `This field is required`
                          : `Please select an option`}
                      </Typography>
                    )}
                  </Box>
                )
              );
            case 2:
              return (
                <Typography mb={1.75} fontSize='1.5rem'>
                  {list?.question_title}
                </Typography>
              );
            case 3:
              return (
                <Typography mb={1.75} fontSize='1rem'>
                  {list?.question_title}
                </Typography>
              );
            case 4:
              return (
                <Typography mb={1.75} fontSize='0.875rem'>
                  {list?.question_title}
                </Typography>
              );
            default:
              return null;
          }
        };
        return (
          <Fragment key={list?.question_id || index}>
            {renderQuestion()}
          </Fragment>
        );
      })}
    </Box>
  );
};

export default Content;
