// Libraries
import styled from '@emotion/styled';
import Box from '@mui/material/Box';
import Stack from '@mui/material/Stack';
import Typography from '@mui/material/Typography';
import Grid from '@mui/material/Grid';
import _map from 'lodash/map';
import _filter from 'lodash/filter';
import _find from 'lodash/find';
import _size from 'lodash/size';
import _forEach from 'lodash/forEach';
import _includes from 'lodash/includes';

// Common Components
import RadioButton from '@/components/RadioButton';
import SingleButton from '@/components/CheckBox/singleButton';
import SelectBox from '@/components/SelectBox';
import { UNDEFINED, NULL } from '@common/constants/defaults';

const StyledStack = styled(Stack)`
  flex-direction: column;
  align-items: flex-start;
  flex-wrap: wrap;
  grid-gap: 12px;

  svg {
    min-width: 22px;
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
      <StyledStack marginTop={2} marginLeft={4.5}>
        {_map(subOptionMenu, (items: any, index: number) => (
          <Box key={index}>
            <SingleButton
              title={items?.option_title}
              checked={items?.optionStatus}
              onClick={() =>
                handleSubCheckboxAnswerChange(
                  questionId,
                  type,
                  optionId,
                  items?.id
                )
              }
            />
          </Box>
        ))}
      </StyledStack>
    );
  };

  const setSection = (questionId: number, type: number, option: any) => {
    switch (type) {
      case 1:
        return (
          <StyledStack marginBottom={2}>
            {_map(option, (items: any, index: number) => (
              <Box key={index}>
                <SingleButton
                  title={items?.option_title}
                  checked={items?.optionStatus}
                  onClick={() =>
                    handleAnswerChange(questionId, type, items?.id)
                  }
                />
                {items?.optionStatus &&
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
                marginBottom={15}
              />
            </Grid>
          </Grid>
        );
      case 3:
        const dropDown1OptionList = _filter(option, { type: 0 });
        const dropDown2OptionList = _filter(option, { type: 1 });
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
                  <RadioButton checked={items?.optionStatus} />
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
        const shouldDisplay =
          !list?.parent_option_id ||
          checkParentQuestionStatus(list?.parent_id, list?.parent_option_id);
        if (shouldDisplay) seriesNumber++;
        return (
          shouldDisplay && (
            <Box id={`question-${list?.id}`} key={index}>
              <Stack direction='row' spacing={4}>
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
                    {seriesNumber < 10 ? `0${seriesNumber}` : seriesNumber})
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
                  {setSection(list.id, list.type, list.option)}
                </Box>
              </Stack>
              {_includes(requiredQuestionIds, list?.id) && (
                <Typography
                  marginBottom={0.625}
                  color='var(--color-text-error)'
                >
                  Please select an option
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
