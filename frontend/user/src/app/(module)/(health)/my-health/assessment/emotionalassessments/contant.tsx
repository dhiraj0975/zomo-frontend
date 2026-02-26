// React
import { Fragment, useEffect, useState } from 'react';

// MUI Components
import Grid from '@mui/material/Grid';
import Stack from '@mui/material/Stack';
import Box from '@mui/material/Box';
import Typography from '@mui/material/Typography';

// Third-Party Libraries
import styled from '@emotion/styled';
import _forEach from 'lodash/forEach';
import _map from 'lodash/map';
import _size from 'lodash/size';
import _find from 'lodash/find';
import _filter from 'lodash/filter';
import _includes from 'lodash/includes';
import _split from 'lodash/split';

// Custom Components
import SelectBox from '@/components/SelectBox';
import CheckBoxButton from '@/components/CheckBox/CheckBoxButton';
import RadioButton from '@/components/RadioButton/RadioButton';
import Input from '@/components/Input';
import HTMLText from '@/components/HTMLText/RenderHtml';

// Constants
import { EMPTY_STRING, NULL, UNDEFINED } from '@common/constants/defaults';
import { useTranslation } from '@/contexts/LangContext';
import { CommonQuestionLayout } from '../Tabs/common';
import { Divider } from '@mui/material';

const Text = styled(Box)`
  div {
    display: inline-block;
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
const SvgBox = styled(Stack)`
  svg {
    min-width: 22px;
  }

  .MuiIconButton-root {
    align-self: baseline !important;
  }
`;
const SectionHeader = styled(Typography)`
  &::after {
    content: '';
    margin-left: 0.25em; /* Adds space after the text */
  }
`;

const Contant = ({
  selectedTabQuestions,
  setSelectedTabQuestions,
  removeRequiredQuestionId,
  setRequiredQuestionIds,
  formik,
  requiredQuestionIds,
  checkParentQuestionStatus,
}: any) => {
  const { t } = useTranslation();
  const [answers, setAnswers] = useState<{ [key: string]: string }>({});

  const handleSubCheckboxAnswerChange = (
    questionId: number,
    type: number,
    optionId: number,
    subOptionId: number
  ) => {
    let newList: any = [...selectedTabQuestions];
    _forEach(newList, (question: any) => {
      if (question?.question_id === questionId) {
        _forEach(question?.submenu, (submenu: any) => {
          if (submenu?.option_id === optionId) {
            _forEach(submenu?.option_menu, (subOption: any) => {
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
    setSelectedTabQuestions(newList);
  };
  const handleAnswerChange = (
    questionId: number,
    type: number,
    optionId: number,
    multiDropdownNo?: number
  ) => {
    let newList: any = [...selectedTabQuestions];
    _forEach(newList, (question: any) => {
      if (question?.question_id === questionId) {
        _forEach(question?.submenu, (submenu: any) => {
          if (multiDropdownNo !== UNDEFINED) {
            if (
              submenu?.option_id === optionId &&
              submenu?.type === multiDropdownNo
            ) {
              submenu.option_status = !submenu?.option_status;
            } else if (submenu?.type === multiDropdownNo) {
              submenu.option_status = false;
            }
          } else {
            if (submenu?.option_id === optionId) {
              if (type === 0) {
                submenu.option_status = true;
              } else {
                submenu.option_status = !submenu?.option_status;
              }
            } else if (type === 0 || type === 2) {
              submenu.option_status = false;
            }
          }
        });
      }
    });
    removeRequiredQuestionId(questionId);

    setSelectedTabQuestions(newList);
  };
  const setSubCheckboxSection = (
    questionId: number,
    type: number,
    optionId: number,
    suboption_menu: any
  ) => {
    return (
      <Stack
        direction='column'
        alignItems='flex-start'
        flexWrap='wrap'
        gap={0}
        marginTop={0.5}
        marginLeft={3}
      >
        {_map(suboption_menu, (items: any, index: number) => (
          <SvgBox
            key={index}
            direction='row'
            alignItems='center'
            spacing={1.3}
            onClick={() =>
              handleSubCheckboxAnswerChange(
                questionId,
                type,
                optionId,
                items?.option_id
              )
            }
            className='cursor-pointer user-select'
          >
            <CheckBoxButton checked={items?.option_status} />
            <Typography
              fontSize='1rem'
              color={
                items?.option_status
                  ? 'var(--theme-color)'
                  : 'var(--light-color)'
              }
            >
              {items?.option_title}
            </Typography>
          </SvgBox>
        ))}
      </Stack>
    );
  };
  const setSection = (
    questionId: number,
    type: number,
    submenu: any,
    questionTitle: string,
    seriesNumber: number,
    required?: number,
    option_answer?: any
  ) => {
    switch (type) {
      case 1:
        return (
          <Grid container spacing={2} mb={2}>
            {_map(submenu, (items: any, index: number) => (
              <Grid key={index} size={{ xs: 12, sm: 6, md: 4, lg: 3 }}>
                <SvgBox
                  direction='row'
                  alignItems='center'
                  spacing={1.3}
                  pb={1.5}
                  onClick={() =>
                    handleAnswerChange(questionId, type, items?.option_id)
                  }
                  className='cursor-pointer user-select'
                >
                  <CheckBoxButton checked={items?.option_status} />
                  <Typography
                    fontSize='1rem'
                    color={
                      items?.option_status
                        ? 'var(--theme-color)'
                        : 'var(--light-color)'
                    }
                  >
                    {items?.option_title}
                  </Typography>
                </SvgBox>
                {items?.option_status &&
                  _size(items?.option_menu) !== 0 &&
                  setSubCheckboxSection(
                    questionId,
                    type,
                    items?.option_id,
                    items?.option_menu
                  )}
              </Grid>
            ))}
          </Grid>
        );
      case 2:
        const value = _find(submenu, { option_status: true }) || NULL;
        return (
          <Grid container columnSpacing={2.5}>
            <Grid size={{ xs: 12, sm: 6, md: 6 }}>
              <SelectBox
                list={submenu}
                value={value}
                placeHolder='-Select Option-'
                optionKey='option_title'
                onChange={(value: any) =>
                  handleAnswerChange(questionId, type, value?.option_id)
                }
                mb={1}
              />
            </Grid>
          </Grid>
        );
      case 3:
        const dropDown1OptionList = _filter(
          submenu,
          (item: any) => item?.type === 1
        );
        const dropDown2OptionList = _filter(
          submenu,
          (item: any) => item?.type === 2
        );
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
                  handleAnswerChange(questionId, type, value?.option_id, 1)
                }
                mb={1}
              />
            </Grid>
            <Grid size={{ xs: 12, sm: 6, md: 6 }}>
              <SelectBox
                list={dropDown2OptionList}
                value={dropDown2Value}
                placeHolder='-Select Option-'
                optionKey='option_title'
                onChange={(value: any) =>
                  handleAnswerChange(questionId, type, value?.option_id, 2)
                }
                mb={1}
              />
            </Grid>
          </Grid>
        );
      case 4:
        return (
          <>
            <CommonQuestionLayout
              number={seriesNumber}
              isRequired={undefined}
              textComponent={
                <Text>
                  {questionTitle?.split('___')?.map((part: any, index: any) => {
                    const optionId = `${questionId}_answer_${index}`;

                    return (
                      <Fragment key={index}>
                        <HTMLText text={part} />
                        {index < questionTitle.split('___').length - 1 && (
                          <Input
                            variant='standard'
                            type='number'
                            name={optionId}
                            value={
                              answers[optionId]
                                ? answers[optionId]
                                : option_answer !== NULL
                                ? option_answer
                                : EMPTY_STRING
                            }
                            {...formik.getFieldProps(optionId)}
                            width={150}
                            fullWidth={true}
                            height={20}
                            mobileHeight={20}
                            minValue={0}
                            maxValue={30}
                            padding='0px 0px'
                            formik={formik}
                            mb={4}
                            onChange={(e: any) => {
                              const newValue = e?.target?.value ?? '';
                              setAnswers((prev) => ({
                                ...prev,
                                [optionId]: newValue,
                              }));
                              if (newValue !== '' || newValue !== UNDEFINED) {
                                removeRequiredQuestionId(questionId);
                              } else {
                                setRequiredQuestionIds((prevList: number[]) => {
                                  return [...prevList, questionId];
                                });
                              }
                            }}
                          />
                        )}
                        {index === questionTitle?.split('___')?.length - 1 &&
                          (required === 1 ? (
                            <Typography
                              component='span'
                              color='var(--error-text-color)'
                              fontSize='1rem'
                            >
                              *
                            </Typography>
                          ) : (
                            <Typography
                              component='span'
                              fontSize='0.875rem'
                              fontWeight={400}
                              color='var(--light-color)'
                              ml={0.5}
                            >
                              {`(${t('Optional')})`}
                            </Typography>
                          ))}
                      </Fragment>
                    );
                  })}
                </Text>
              }
            />
          </>
        );
      default:
        return (
          <Grid container spacing={1.5} mb={2}>
            {_map(submenu, (items: any, index: number) => (
              <Grid key={index} size={{ xs: 12, sm: 6, md: 4, lg: 3 }}>
                <SvgBox
                  direction='row'
                  alignItems='center'
                  spacing={1.3}
                  onClick={() =>
                    handleAnswerChange(questionId, type, items?.option_id)
                  }
                  className='cursor-pointer user-select'
                >
                  <RadioButton checked={items?.option_status} />
                  <Typography
                    fontSize='1rem'
                    color={
                      items?.option_status
                        ? 'var(--theme-color)'
                        : 'var(--light-color)'
                    }
                  >
                    {items?.option_title}
                  </Typography>
                </SvgBox>
              </Grid>
            ))}
          </Grid>
        );
    }
  };
  let seriesNumber = 0;
  return (
    <Fragment>
      {_map(selectedTabQuestions, (list: any, index: number) => {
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
                  <Box id={`question_${list?.question_id}`} key={index}>
                    <Stack
                      spacing={{
                        xs: 2,
                        sm: 2.5,
                        md: 3,
                      }}
                    >
                      {list?.question_type !== 4 && (
                        <CommonQuestionLayout
                          number={seriesNumber}
                          textComponent={list?.question_title}
                          isRequired={list?.required === 1}
                        />
                      )}
                      {setSection(
                        list?.question_id,
                        list?.question_type,
                        list?.submenu,
                        list?.question_title,
                        seriesNumber,
                        list?.required,
                        list?.option_answer
                      )}
                    </Stack>
                    {list?.required === 1 &&
                      _includes(requiredQuestionIds, list?.question_id) && (
                        <Typography color='var(--error-text-color)' mb={3}>
                          {list?.question_type === 4
                            ? t(`This field is required`)
                            : t(`Please select an option`)}
                        </Typography>
                      )}
                  </Box>
                )
              );
            case 2:
              return (
                <Typography mb='2rem' fontSize='1.5rem' fontWeight={'500'}>
                  {list?.question_title?.replace(':', ' : ')}
                </Typography>
              );
            case 3:
              return (
                <Typography fontSize='1rem' fontWeight={'500'}>
                  {list?.question_title?.replace(':', ' : ')}
                </Typography>
              );
            case 4:
              return (
                <Typography fontSize='0.875rem' fontWeight={'500'}>
                  {list?.question_title?.replace(':', ' : ')}
                </Typography>
              );
            default:
              return null;
          }
        };
        return (
          <Fragment key={list?.question_id || index}>
            {renderQuestion()}
            {index !== _size(selectedTabQuestions) - 1 && (
              <Divider
                sx={{
                  my: '1rem',
                  backgroundColor: 'var(--color-sidebar-border)',
                  width: '100%',
                  height: '1px',
                }}
              />
            )}
          </Fragment>
        );
      })}
    </Fragment>
  );
};

export default Contant;
