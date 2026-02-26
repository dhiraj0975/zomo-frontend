// Libraries
import { useState } from 'react';
import Accordion from '@mui/material/Accordion';
import AccordionSummary from '@mui/material/AccordionSummary';
import AccordionDetails from '@mui/material/AccordionDetails';
import Box from '@mui/material/Box';
import IconButton from '@mui/material/IconButton';
import Typography from '@mui/material/Typography';
import Grid from '@mui/material/Grid';
import styled from '@emotion/styled';
import DatePicker from '@/components/DatePicker';
import moment from 'moment';
import clsx from 'clsx';
import _map from 'lodash/map';
import _size from 'lodash/size';
import _find from 'lodash/find';
import _includes from 'lodash/includes';

// Common Components
import RadioGroupButtons from '@/components/RadioButton/groupButtons';
import Input from './inputComponent';

// Utils
import { UNDEFINED, NULL } from '@common/constants/defaults';
import {
  setDatePickerFormat,
  passDateFormatInRequest,
} from '@common/helpers/date';
import { isInvalidNumber } from '@common/helpers/defaults';
import { myPlans } from '@common/mocks/myPlans';

// Icons
import KeyboardArrowDownIcon from '@mui/icons-material/KeyboardArrowDown';

const BoxStyled: any = styled(Box)`
  width: 100%;
  height: 100%;
  border: 1px solid var(--color-table-border);
  opacity: ${({ loading }: any) => (loading ? 0.625 : 1)};
  pointer-events: ${({ loading }: any) => (loading ? 'none' : 'auto')};

  .title {
    padding: 14px 32px;
    background-color: var(--color-transparent);
    border-bottom: 1px solid var(--color-table-border);
  }
`;

const AccordionStyled: any = styled(Accordion, {
  shouldForwardProp: (prop) => !['oddNumber'].includes(prop),
})`
  &&.MuiPaper-root.MuiAccordion-root {
    background-color: ${({ oddNumber }: any) =>
      oddNumber ? 'var(--color-white)' : 'var(--color-transparent)'};
  }

  &&.MuiPaper-root.MuiAccordion-root.Mui-expanded {
    margin: 0;
  }

  .MuiButtonBase-root.MuiAccordionSummary-root.Mui-focusVisible {
    background-color: var(--color-transparent);
  }

  &&.MuiPaper-root.MuiAccordion-root {
    margin-bottom: 0;
    box-shadow: none;
    border-radius: 0;

    &::before {
      background-color: var(--color-transparent);
    }

    .MuiButtonBase-root.MuiAccordionSummary-root {
      font-family: unset;
    }

    .MuiButtonBase-root.MuiAccordionSummary-root,
    .expand-icon.MuiButtonBase-root {
      padding: 20px 30px;
      padding-right: 20px;
    }

    .MuiAccordionSummary-content {
      margin: 0;
    }
  }

  &&.MuiPaper-root.MuiAccordion-root.nested-accordion {
    background-color: var(--color-transparent);
    margin: 0 30px;
    margin-bottom: 20px;

    &::before {
      background-color: var(--color-transparent);
    }

    .MuiButtonBase-root.MuiAccordionSummary-root {
      background-color: ${({ oddNumber }: any) =>
        !oddNumber ? 'var(--color-white)' : 'var(--color-background-body)'};
    }

    .MuiButtonBase-root.MuiAccordionSummary-root {
      padding: 20px;
    }

    .MuiAccordionDetails-root {
      background-color: ${({ oddNumber }: any) =>
        !oddNumber ? 'var(--color-white)' : 'var(--color-background-body)'};
      padding: 0 60px 20px 60px;

      .details-grid {
        border-bottom: 1px solid var(--color-table-border);
        padding-bottom: 20px;
        margin-bottom: 20px;

        &:last-child {
          border-bottom: 0;
          padding-bottom: 0;
          margin-bottom: 0;
        }
      }
    }
  }
`;

const NestedAccordion = ({
  basedOn,
  oddNumber,
  expanded,
  handleChange,
  data,
  handleChangeCustomName,
}: any) => {
  return _map({ data }, (block: any, index: number) => {
    const blockStartDate = !isInvalidNumber(Number(block?.startdate))
      ? setDatePickerFormat(block?.startdate)
      : block?.startdate
      ? moment(block?.startdate)
      : NULL;
    const blockEndDate = !isInvalidNumber(Number(block?.enddate))
      ? setDatePickerFormat(block?.enddate)
      : block?.enddate
      ? moment(block?.enddate)
      : NULL;
    return (
      <AccordionStyled
        key={index}
        expanded={expanded === block.id}
        className='nested-accordion'
        oddNumber={oddNumber}
      >
        <AccordionSummary
          aria-controls='panel-content'
          id={block.id}
          expandIcon={
            <IconButton
              aria-label='collapse'
              className={clsx(
                'expand-icon',
                _size(block?.activity) === 0 && 'hide'
              )}
              onClick={(event: any) =>
                _size(block?.activity) > 0 &&
                handleChange(block.id)(event, expanded !== block.id)
              }
            >
              <KeyboardArrowDownIcon />
            </IconButton>
          }
        >
          <Grid
            container
            columnSpacing={2.5}
            alignItems={_includes([1, 2], basedOn) ? 'flex-start' : 'center'}
            width='100%'
          >
            <Grid
              size={{ xs: 12, sm: 6, md: 6 }}
              onClick={(event: any) =>
                _size(block?.activity) > 0 &&
                handleChange(block.id)(event, expanded !== block.id)
              }
            >
              <Typography
                fontSize={16}
                color={
                  expanded === block.id
                    ? 'var(--color-button-background-alt)'
                    : 'var(--color-button-text-secondary)'
                }
              >
                {block?.name}
              </Typography>
            </Grid>
            <Grid size={{ xs: 12, sm: 6, md: 6 }}>
              <Input
                id={block.id}
                name='custom_block'
                value={block?.custom_block}
                handleOnBlur={(value: string) =>
                  handleChangeCustomName(
                    UNDEFINED,
                    block.id,
                    UNDEFINED,
                    'custom_block',
                    value
                  )
                }
                placeHolder='Custom Block Name'
              />
              {_includes([1, 2], basedOn) && (
                <Box
                  width='100%'
                  display='flex'
                  justifyContent='flex-end'
                  paddingRight={2.5}
                  marginTop={2}
                >
                  <Grid
                    container
                    columnSpacing={basedOn === 1 ? 2 : 0}
                    width='400px'
                  >
                    {basedOn === 1 && (
                      <Grid size={{ xs: 12, sm: 6, md: 6 }}>
                        <DatePicker
                          label='Start Date'
                          value={blockStartDate}
                          onChange={(value: any) =>
                            handleChangeCustomName(
                              UNDEFINED,
                              block.id,
                              UNDEFINED,
                              'startdate',
                              value ? passDateFormatInRequest(value) : NULL
                            )
                          }
                          height={40}
                          maxDate={
                            basedOn === 1
                              ? setDatePickerFormat(blockEndDate)
                              : NULL
                          }
                          disableClearable
                        />
                      </Grid>
                    )}
                    <Grid
                      size={{
                        xs: 12,
                        sm: basedOn === 1 ? 6 : 12,
                        md: basedOn === 1 ? 6 : 12,
                      }}
                    >
                      <DatePicker
                        label='End Date'
                        value={blockEndDate}
                        onChange={(value: any) =>
                          handleChangeCustomName(
                            UNDEFINED,
                            block.id,
                            UNDEFINED,
                            'enddate',
                            value ? passDateFormatInRequest(value) : NULL
                          )
                        }
                        minDate={setDatePickerFormat(blockStartDate)}
                        height={40}
                        disableClearable
                      />
                    </Grid>
                  </Grid>
                </Box>
              )}
            </Grid>
          </Grid>
        </AccordionSummary>
        <AccordionDetails>
          {_map(block?.activity, (activity: any, key: number) => {
            const activityStartDate = !isInvalidNumber(
              Number(activity?.startdate)
            )
              ? setDatePickerFormat(activity?.startdate)
              : activity?.startdate
              ? moment(activity?.startdate)
              : NULL;
            const activityEndDate = !isInvalidNumber(Number(activity?.enddate))
              ? setDatePickerFormat(activity?.enddate)
              : activity?.enddate
              ? moment(activity?.enddate)
              : NULL;
            return (
              <Grid
                key={key}
                container
                columnSpacing={2.5}
                alignItems={
                  _includes([1, 2], basedOn) ||
                  activity?.selected_activity_id === 11
                    ? 'flex-start'
                    : 'center'
                }
                className='details-grid'
                width='100%'
              >
                <Grid size={{ xs: 12, sm: 6, md: 6 }}>
                  <Typography fontSize={16}>{activity?.name}</Typography>
                </Grid>
                <Grid size={{ xs: 12, sm: 6, md: 6 }}>
                  <Input
                    id={activity.id}
                    name='custom_activity'
                    value={activity?.custom_activity}
                    handleOnBlur={(value: string) =>
                      handleChangeCustomName(
                        UNDEFINED,
                        UNDEFINED,
                        activity.id,
                        'custom_activity',
                        value
                      )
                    }
                    placeHolder='Custom Activity Name'
                  />
                  {_includes([1, 2], basedOn) && (
                    <Box
                      width='100%'
                      display='flex'
                      justifyContent='flex-end'
                      paddingRight={2.5}
                      marginTop={2}
                    >
                      <Grid
                        container
                        columnSpacing={basedOn === 1 ? 2 : 0}
                        width='400px'
                      >
                        {basedOn === 1 && (
                          <Grid size={{ xs: 12, sm: 6, md: 6 }}>
                            <DatePicker
                              label='Start Date'
                              value={activityStartDate}
                              onChange={(value: any) =>
                                handleChangeCustomName(
                                  UNDEFINED,
                                  UNDEFINED,
                                  activity.id,
                                  'startdate',
                                  value ? passDateFormatInRequest(value) : NULL
                                )
                              }
                              height={40}
                              maxDate={
                                basedOn === 1
                                  ? setDatePickerFormat(activityEndDate)
                                  : NULL
                              }
                              disableClearable
                            />
                          </Grid>
                        )}
                        <Grid
                          size={{
                            xs: 12,
                            sm: basedOn === 1 ? 6 : 12,
                            md: basedOn === 1 ? 6 : 12,
                          }}
                        >
                          <DatePicker
                            label='End Date'
                            value={activityEndDate}
                            onChange={(value: any) =>
                              handleChangeCustomName(
                                UNDEFINED,
                                UNDEFINED,
                                activity.id,
                                'enddate',
                                value ? passDateFormatInRequest(value) : NULL
                              )
                            }
                            height={40}
                            minDate={setDatePickerFormat(activityStartDate)}
                            disableClearable
                          />
                        </Grid>
                      </Grid>
                    </Box>
                  )}
                  {activity?.selected_activity_id === 11 && (
                    <Box
                      width='100%'
                      display='flex'
                      justifyContent='flex-end'
                      paddingRight={2.5}
                      marginTop={2}
                    >
                      <Box width='400px'>
                        <RadioGroupButtons
                          list={myPlans?.assignPlan?.customActivity}
                          checked={
                            _find(myPlans?.assignPlan?.customActivity, {
                              value: activity?.is_month,
                            }) || myPlans?.assignPlan?.customActivity[0]
                          }
                          onClick={(value: any) =>
                            handleChangeCustomName(
                              UNDEFINED,
                              UNDEFINED,
                              activity.id,
                              'is_month',
                              value?.value
                            )
                          }
                          marginBottom={activity?.is_month === 3 ? 2 : 0}
                        />
                        {activity?.is_month === 3 && (
                          <Input
                            id={activity.id}
                            type='number'
                            name='is_month_days'
                            value={
                              activity?.is_month_days === 0
                                ? '0'
                                : activity?.is_month_days
                            }
                            handleOnBlur={(value: string) =>
                              handleChangeCustomName(
                                UNDEFINED,
                                UNDEFINED,
                                activity.id,
                                'is_month_days',
                                value
                              )
                            }
                            placeHolder='Consider consecutive number of days'
                          />
                        )}
                      </Box>
                    </Box>
                  )}
                </Grid>
              </Grid>
            );
          })}
        </AccordionDetails>
      </AccordionStyled>
    );
  });
};

const CustomPlans = ({ customNamesList, setCustomNamesList }: any) => {
  const [expandedPlan, setExpandedPlan] = useState<string | boolean>(false);
  const [expandedBlock, setExpandedBlock] = useState<string | boolean>(false);

  const handleChangePlan =
    (panel: string) => (event: any, isExpanded: boolean) => {
      setExpandedPlan(isExpanded ? panel : false);
    };

  const handleChangeBlock =
    (panel: string) => (event: any, isExpanded: boolean) => {
      setExpandedBlock(isExpanded ? panel : false);
    };

  const handleChangeCustomName = (
    planId: number,
    blockId: number | undefined,
    activityId: number | undefined,
    name: string,
    value: string
  ) => {
    const newData = [...customNamesList];
    _map(newData, (item: any) => {
      if (item.id === planId) {
        item[name] = value;
      } else {
        _map(item.mb, (block: any) => {
          if (block.id === blockId) {
            block[name] = value;
          } else {
            _map(block.activity, (activity: any) => {
              if (activity.id === activityId) {
                activity[name] = value;
              }
            });
          }
        });
      }
    });
    setCustomNamesList(newData);
  };

  return (
    <BoxStyled>
      <Typography
        className='title'
        fontSize={16}
        color='var(--color-button-background-alt)'
      >
        Plans
      </Typography>
      {_map(customNamesList, (item: any, index: number) => {
        return (
          <AccordionStyled
            key={index}
            expanded={expandedPlan === item.id}
            oddNumber={index % 2 === 0}
          >
            <AccordionSummary
              aria-controls='panel-content'
              id={item.id}
              expandIcon={
                <IconButton
                  aria-label='collapse'
                  className={clsx(
                    'expand-icon',
                    _size(item?.mb) === 0 && 'hide'
                  )}
                  onClick={(event: any) =>
                    _size(item?.mb) > 0 &&
                    handleChangePlan(item.id)(event, expandedPlan !== item.id)
                  }
                >
                  <KeyboardArrowDownIcon />
                </IconButton>
              }
            >
              <Grid
                container
                columnSpacing={2.5}
                alignItems='center'
                width='100%'
              >
                <Grid
                  size={{ xs: 12, sm: 6, md: 6 }}
                  onClick={(event: any) =>
                    _size(item?.mb) > 0 &&
                    handleChangePlan(item.id)(event, expandedPlan !== item.id)
                  }
                >
                  <Typography
                    fontSize={16}
                    color={
                      expandedPlan === item.id
                        ? 'var(--color-button-background-alt)'
                        : 'var(--color-button-text-secondary)'
                    }
                  >
                    {item?.mp?.name}
                  </Typography>
                </Grid>
                <Grid size={{ xs: 12, sm: 6, md: 6 }}>
                  <Input
                    id={item.id}
                    name='name'
                    value={item?.name}
                    paddingRight={6.25}
                    handleOnBlur={(value: string) =>
                      handleChangeCustomName(
                        item.id,
                        UNDEFINED,
                        UNDEFINED,
                        'name',
                        value
                      )
                    }
                    placeHolder='Custom Plan Name'
                  />
                </Grid>
              </Grid>
            </AccordionSummary>
            {_map(item?.mb, (list: any, key: number) => {
              return (
                <NestedAccordion
                  key={key}
                  basedOn={item?.based_on}
                  oddNumber={index % 2 === 0}
                  expanded={expandedBlock}
                  handleChange={handleChangeBlock}
                  data={list}
                  handleChangeCustomName={handleChangeCustomName}
                />
              );
            })}
          </AccordionStyled>
        );
      })}
    </BoxStyled>
  );
};

export default CustomPlans;
