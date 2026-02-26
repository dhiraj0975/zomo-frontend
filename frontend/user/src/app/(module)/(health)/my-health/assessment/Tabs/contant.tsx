// MUI Components
import styled from '@emotion/styled';
import Box from '@mui/material/Box';
import Stack from '@mui/material/Stack';
import Grid from '@mui/material/Grid';
import Typography from '@mui/material/Typography';

// Lodash Utilities
import _map from 'lodash/map';
import _find from 'lodash/find';
import _join from 'lodash/join';
import _size from 'lodash/size';
import _forEach from 'lodash/forEach';
import _flatMap from 'lodash/flatMap';
import _filter from 'lodash/filter';
import _isEmpty from 'lodash/isEmpty';
import _includes from 'lodash/includes';

// Custom Components
import SelectBox from '@/components/SelectBox';
import CheckBoxButton from '@/components/CheckBox/CheckBoxButton';
import RadioButton from '@/components/RadioButton/RadioButton';

// Constants
import { NULL, UNDEFINED } from '@common/constants/defaults';
import { useTranslation } from '@/contexts/LangContext';
import { CommonQuestionLayout } from '../Tabs/common';
// Reusable styled component for the question options stack
const SvgBox = styled(Stack)`
  svg {
    min-width: 22px;
  }

  .MuiIconButton-root {
    align-self: baseline !important;
  }
`;

const Content = ({
  questionsList,
  setQuestionsList,
  requiredQuestionIds,
  removeRequiredQuestionId,
  checkParentQuestionStatus,
}: any) => {
  const { t } = useTranslation();
  const handleAnswerChange = (
    questionId: number,
    type: number,
    optionId: number,
    multiDropdownNo?: number
  ) => {
    let newList: any = [...questionsList];
    _forEach(newList, (question: any) => {
      if (question?.id === questionId) {
        _forEach(question?.option, (option: any) => {
          if (multiDropdownNo !== UNDEFINED) {
            if (option?.id === optionId && option?.type === multiDropdownNo) {
              option.optionStatus = !option?.optionStatus;
            } else if (option?.type === multiDropdownNo) {
              option.optionStatus = false;
            }
          } else {
            if (option?.id === optionId) {
              if (type === 0) {
                option.optionStatus = true;
              } else {
                option.optionStatus = !option?.optionStatus;
              }
            } else if (type === 0 || type === 2) {
              option.optionStatus = false;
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
      if (question.id === questionId) {
        _forEach(question?.option, (option: any) => {
          if (option?.id === optionId) {
            _forEach(option?.optionMenu, (subOption: any) => {
              if (subOption?.id === subOptionId) {
                subOption.optionStatus = !subOption?.optionStatus;
              } else if (type === 0 || type === 2) {
                subOption.optionStatus = false;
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
      <Stack
        direction='column'
        alignItems='flex-start'
        flexWrap='wrap'
        gap={0}
        marginTop={0.5}
        marginLeft={3}
      >
        {_map(subOptionMenu, (items: any, index: number) => (
          <SvgBox
            key={index}
            direction='row'
            alignItems='center'
            spacing={1.3}
            pb={1.5}
            onClick={() =>
              handleSubCheckboxAnswerChange(
                questionId,
                type,
                optionId,
                items?.id
              )
            }
            className='cursor-pointer user-select'
          >
            <CheckBoxButton checked={items?.optionStatus} />
            <Typography
              fontSize='1rem'
              color={
                items?.optionStatus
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
  const setSection = (questionId: number, type: number, option: any) => {
    switch (type) {
      case 1:
        return (
          <Grid container spacing={2} mb={2}>
            {_map(option, (items: any, index: number) => (
              <Grid key={index} size={{ xs: 12, sm: 6, md: 4, lg: 3 }}>
                <SvgBox
                  direction='row'
                  alignItems='center'
                  spacing={1.3}
                  pb={1.5}
                  onClick={() =>
                    handleAnswerChange(questionId, type, items?.id)
                  }
                  className='cursor-pointer user-select'
                >
                  <CheckBoxButton checked={items?.optionStatus} />
                  <Typography
                    fontSize='1rem'
                    color={
                      items?.optionStatus
                        ? 'var(--theme-color)'
                        : 'var(--light-color)'
                    }
                  >
                    {items?.option_title}
                  </Typography>
                </SvgBox>
                {items?.optionStatus &&
                  _size(items?.optionMenu) !== 0 &&
                  setSubCheckboxSection(
                    questionId,
                    type,
                    items?.id,
                    items?.optionMenu
                  )}
              </Grid>
            ))}
          </Grid>
        );
      case 2:
        const value = _find(option, { optionStatus: true }) || NULL;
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
                mb={1}
              />
            </Grid>
          </Grid>
        );
      case 3:
        const dropDown1OptionList = _filter(
          option,
          (item: any) => item?.type === 0
        );
        const dropDown2OptionList = _filter(
          option,
          (item: any) => item?.type === 1
        );
        const dropDown1Value =
          _find(dropDown1OptionList, { optionStatus: true }) || NULL;
        const dropDown2Value =
          _find(dropDown2OptionList, { optionStatus: true }) || NULL;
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
                  handleAnswerChange(questionId, type, value?.id, 1)
                }
                mb={1}
              />
            </Grid>
          </Grid>
        );

      default:
        return (
          <Grid container spacing={1.5} mb={2}>
            {_map(option, (items: any, index: number) => (
              <Grid key={index} size={{ xs: 12, sm: 6, md: 4, lg: 3 }}>
                <SvgBox
                  direction='row'
                  alignItems='center'
                  spacing={1.3}
                  onClick={() =>
                    handleAnswerChange(questionId, type, items?.id)
                  }
                  className='cursor-pointer user-select'
                >
                  <RadioButton checked={items?.optionStatus} />
                  <Typography
                    fontSize='1rem'
                    color={
                      items?.optionStatus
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
    <Box>
      {_map(questionsList, (list: any, index: number) => {
        const shouldDisplay =
          !list?.parent_option_id ||
          checkParentQuestionStatus(list?.parent_id, list?.parent_option_id);
        if (shouldDisplay) seriesNumber++;
        return (
          shouldDisplay && (
            <Box id={`question-${list?.id}`} key={index}>
              <Stack
                spacing={{
                  xs: 2,
                  sm: 2.5,
                  md: 3,
                }}
                mb='2rem'
              >
                <CommonQuestionLayout
                  number={seriesNumber}
                  textComponent={list?.question_title}
                  isRequired={list?.required === 1}
                />

                {setSection(list?.id, list?.type, list?.option)}
              </Stack>

              {list?.required === 1 &&
                _includes(requiredQuestionIds, list?.id) && (
                  <Typography mb={0.625} color='var(--error-text-color)'>
                    {t('Please select an option')}
                  </Typography>
                )}
            </Box>
          )
        );
      })}
    </Box>
  );
};

export default Content;
