// Libraries
import { useState } from 'react';
import Box from '@mui/material/Box';
import TableBody from '@mui/material/TableBody';
import TableCell from '@mui/material/TableCell';
import TableHead from '@mui/material/TableHead';
import TableRow from '@mui/material/TableRow';
import Stack from '@mui/material/Stack';
import Grid from '@mui/material/Grid';
import Collapse from '@mui/material/Collapse';
import Typography from '@mui/material/Typography';
import styled from '@emotion/styled';
import _map from 'lodash/map';
import _find from 'lodash/find';
import _filter from 'lodash/filter';
import _includes from 'lodash/includes';
import _isEmpty from 'lodash/isEmpty';
import _get from 'lodash/get';

// Common Components
import Switch from '@/components/Switch';
import Button from '@/components/Button';
import SingleButton from '@/components/CheckBox/singleButton';
import TextFormatter from '@/components/TextFormatter';
import SelectBox from '@/components/SelectBox';
import TableContainer from '@/components/Table';
import Input from '@/components/Input';
import CheckBoxGroupButtons from '@/components/CheckBox/groupButtons';
import { StatusSectionStyled } from '@/styles/common';
import ActionButton from '@/components/Table/actionButton';
import PlanInputComponent from './planInputComponent';
import CashInputComponent from './cashInputComponent';
import OtherInputComponent from './otherInputComponent';

// Utils
import { BUTTON_VARIANT_TYPE, EMPTY_STRING } from '@common/constants/defaults';
import {
  campaignPlanRewardColumns,
  campaignCashRewardColumns,
  campaignOtherRewardColumns,
} from '@/utils/tableColumns';
import { windowOpen } from '@common/helpers/defaults';
import { eligibilitySettingList } from '@common/mocks/defaults';
import { organizationAdminEngagementTabSettingsList } from '@common/mocks/organizations';
import { campaignCheckList } from '../../mockData';

// Icons
import { DeleteIcon, DownIcon, UpIcon } from '@/images/table';

const BoxStyled = styled(Box)`
  .reward {
    background-color: var(--color-white);
    border: 1px solid var(--color-table-border);
    padding: 16px;
    border-radius: 6px;
  }
`;

const Reward = ({
  formik,
  selectedAll,
  selected,
  handleSelectAllClick,
  handleSelectSingleClick,
}: any) => {
  const [openCollapsibleRow, setOpenCollapsibleRow] = useState(false);

  const addCash = () => {
    formik.setFieldValue('cashes', [
      {
        customName: EMPTY_STRING,
        pointsRequiredByUser: EMPTY_STRING,
        pointsRequiredBySpouse: EMPTY_STRING,
        cashAmountForUser: EMPTY_STRING,
        cashAmountForSpouse: EMPTY_STRING,
        noMaxLimit: false,
        considerRequirements: false,
        order: EMPTY_STRING,
      },
      ...formik.values.cashes,
    ]);
  };

  const deleteCash = (index: number) => {
    formik.setFieldValue(
      'cashes',
      _filter(formik?.values?.cashes, (item: any, key: number) => key !== index)
    );
  };

  const addOther = () => {
    formik.setFieldValue('others', [
      {
        customName: EMPTY_STRING,
        pointsRequired: EMPTY_STRING,
        noMaxLimit: false,
        considerRequirements: false,
        order: EMPTY_STRING,
      },
      ...formik.values.others,
    ]);
  };

  const deleteOther = (index: number) => {
    formik.setFieldValue(
      'others',
      _filter(formik?.values?.others, (item: any, key: number) => key !== index)
    );
  };

  return (
    <BoxStyled>
      <Box maxWidth={{ lg: '90%', xl: '80%' }}>
        <Input
          formik={formik}
          type='text'
          name='rewardName'
          label='Reward Name'
          marginBottom={15}
          required
        />
        <Input
          formik={formik}
          type='number'
          name='rewardOrder'
          label='Reward Order'
          marginBottom={15}
          required
        />
        <CheckBoxGroupButtons
          list={formik?.values?.rewardCheckList}
          onClick={(newList: any) =>
            formik.setFieldValue('rewardCheckList', newList)
          }
          keys={[campaignCheckList?.rewardCheckList?.[0]?.key]}
          conditionalContent={
            <Input
              formik={formik}
              type='number'
              name='hireDateCount'
              placeHolder='Shift based on number of days'
            />
          }
          marginBottom={2}
        />
        <SelectBox
          list={eligibilitySettingList}
          formik={formik}
          name='eligibilitySetting'
          placeHolder='-Select Eligibility Setting-'
          label='Eligibility Setting'
          optionKey='name'
          marginBottom={15}
          disableClearable
        />
        <SelectBox
          list={organizationAdminEngagementTabSettingsList}
          formik={formik}
          name='organizationAdminEngagementTabSettings'
          label='Organization Admin Engagement Tab Settings'
          placeHolder='-Select Organization Admin Engagement Tab Settings-'
          optionKey='name'
          marginBottom={15}
          disableClearable
          multiple
        />
        <TextFormatter
          formik={formik}
          name='rewardDescription'
          label='Reward Description'
          marginBottom={4}
        />
      </Box>
      <Box className='reward' marginBottom={3.75}>
        <Box
          className='flex-justify-space-between-align'
          marginBottom={openCollapsibleRow ? 2.5 : 0}
        >
          <SingleButton
            title='Insurance Discount'
            checked={selectedAll}
            onClick={() => handleSelectAllClick(selectedAll, 'insuranceId')}
          />
          <Box className='flex-justify-align' gap={2.5}>
            {openCollapsibleRow && (
              <Button
                variant={BUTTON_VARIANT_TYPE.CONTAINED}
                text='Add Plan'
                onClick={() => windowOpen('/campaign/insurance-plan-list/add')}
                width={105}
              />
            )}
            <ActionButton
              icon={openCollapsibleRow ? <UpIcon /> : <DownIcon />}
              title={openCollapsibleRow ? 'Collapse' : 'Expand'}
              onClick={() => setOpenCollapsibleRow(!openCollapsibleRow)}
            />
          </Box>
        </Box>
        <Collapse in={openCollapsibleRow} timeout='auto' unmountOnExit>
          <Box>
            <TableContainer>
              <TableHead>
                <TableRow>
                  <TableCell />
                  {_map(
                    campaignPlanRewardColumns,
                    (column: any, index: number) => {
                      const minWidthStyle = {
                        minWidth: column?.minWidth,
                      };
                      return (
                        <TableCell
                          key={index}
                          align={column?.align}
                          width={column?.width}
                          sx={minWidthStyle}
                        >
                          {column.title}
                        </TableCell>
                      );
                    }
                  )}
                </TableRow>
              </TableHead>
              <TableBody>
                {_map(formik?.values?.plans, (list: any, index: number) => (
                  <TableRow key={index}>
                    <TableCell>
                      <SingleButton
                        checked={_includes(selected, list?.insuranceId)}
                        onClick={() =>
                          handleSelectSingleClick(list?.insuranceId)
                        }
                      />
                    </TableCell>
                    <TableCell>{list?.title}</TableCell>
                    <TableCell>
                      <PlanInputComponent
                        formik={formik}
                        type='text'
                        index={index}
                        name={`plans[${index}].customName`}
                        placeHolder='Custom Name'
                        fieldKey='customName'
                        width={200}
                      />
                    </TableCell>
                    <TableCell>
                      <PlanInputComponent
                        formik={formik}
                        type='number'
                        index={index}
                        name={`plans[${index}].wellnessPlanSavings`}
                        placeHolder='$100'
                        fieldKey='wellnessPlanSavings'
                        fieldTouched={
                          _includes(selected, list?.insuranceId) &&
                          !_isEmpty(formik?.touched) &&
                          _get(
                            formik?.touched?.plans,
                            `[${index}].wellnessPlanSavings`
                          )
                        }
                        fieldError={
                          _includes(selected, list?.insuranceId) &&
                          !_isEmpty(formik?.errors) &&
                          _get(
                            formik?.errors?.plans,
                            `[${index}].wellnessPlanSavings`
                          )
                        }
                        required
                      />
                    </TableCell>
                    <TableCell>
                      <PlanInputComponent
                        formik={formik}
                        type='number'
                        index={index}
                        name={`plans[${index}].spouseSavings`}
                        placeHolder='$200'
                        fieldKey='spouseSavings'
                        fieldTouched={
                          _includes(selected, list?.insuranceId) &&
                          !_isEmpty(formik?.touched) &&
                          _get(
                            formik?.touched?.plans,
                            `[${index}].spouseSavings`
                          )
                        }
                        fieldError={
                          _includes(selected, list?.insuranceId) &&
                          !_isEmpty(formik?.errors) &&
                          _get(
                            formik?.errors?.plans,
                            `[${index}].spouseSavings`
                          )
                        }
                        required
                      />
                    </TableCell>
                    <TableCell>
                      <PlanInputComponent
                        formik={formik}
                        type='number'
                        index={index}
                        name={`plans[${index}].pointsRequiredByUser`}
                        placeHolder='100'
                        fieldKey='pointsRequiredByUser'
                        fieldTouched={
                          _includes(selected, list?.insuranceId) &&
                          !_isEmpty(formik?.touched) &&
                          _get(
                            formik?.touched?.plans,
                            `[${index}].pointsRequiredByUser`
                          )
                        }
                        fieldError={
                          _includes(selected, list?.insuranceId) &&
                          !_isEmpty(formik?.errors) &&
                          _get(
                            formik?.errors?.plans,
                            `[${index}].pointsRequiredByUser`
                          )
                        }
                        required
                      />
                    </TableCell>
                    <TableCell>
                      <PlanInputComponent
                        formik={formik}
                        type='number'
                        index={index}
                        name={`plans[${index}].pointsRequiredBySpouse`}
                        placeHolder='200'
                        fieldKey='pointsRequiredBySpouse'
                        fieldTouched={
                          _includes(selected, list?.insuranceId) &&
                          !_isEmpty(formik?.touched) &&
                          _get(
                            formik?.touched?.plans,
                            `[${index}].pointsRequiredBySpouse`
                          )
                        }
                        fieldError={
                          _includes(selected, list?.insuranceId) &&
                          !_isEmpty(formik?.errors) &&
                          _get(
                            formik?.errors?.plans,
                            `[${index}].pointsRequiredBySpouse`
                          )
                        }
                        required
                      />
                    </TableCell>
                    <TableCell>
                      <Stack
                        direction='row'
                        justifyContent='center'
                        alignItems='center'
                      >
                        <Switch
                          defaultChecked={
                            formik?.values?.plans[index]?.noMaxLimit
                          }
                          onChange={() =>
                            formik.setFieldValue(
                              `plans[${index}].noMaxLimit`,
                              !formik?.values?.plans[index]?.noMaxLimit
                            )
                          }
                        />
                      </Stack>
                    </TableCell>
                    <TableCell>
                      <Stack
                        direction='row'
                        justifyContent='center'
                        alignItems='center'
                      >
                        <Switch
                          defaultChecked={
                            formik?.values?.plans[index]?.considerRequirements
                          }
                          onChange={() =>
                            formik.setFieldValue(
                              `plans[${index}].considerRequirements`,
                              !formik?.values?.plans[index]
                                ?.considerRequirements
                            )
                          }
                        />
                      </Stack>
                    </TableCell>
                    <TableCell>
                      <PlanInputComponent
                        formik={formik}
                        type='number'
                        index={index}
                        name={`plans[${index}].order`}
                        placeHolder='Order'
                        fieldKey='order'
                        width={70}
                        fieldTouched={
                          _includes(selected, list?.insuranceId) &&
                          !_isEmpty(formik?.touched) &&
                          _get(formik?.touched?.plans, `[${index}].order`)
                        }
                        fieldError={
                          _includes(selected, list?.insuranceId) &&
                          !_isEmpty(formik?.errors) &&
                          _get(formik?.errors?.plans, `[${index}].order`)
                        }
                        required
                      />
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </TableContainer>
          </Box>
        </Collapse>
      </Box>
      <Box className='reward' marginBottom={3.75}>
        <Grid container alignItems='center' spacing={2} marginBottom={2.5}>
          <Grid size={{ xs: 12, sm: 12, md: 4, lg: 4 }}>
            <Typography variant='h2'>Cash</Typography>
          </Grid>
          <Grid
            size={{ xs: 12, sm: 12, md: 8, lg: 8 }}
            gap={1.3}
            sx={StatusSectionStyled}
          >
            <Button
              variant={BUTTON_VARIANT_TYPE.CONTAINED}
              text='Add Cash'
              onClick={addCash}
              width={105}
            />
          </Grid>
        </Grid>
        <TableContainer>
          <TableHead>
            <TableRow>
              {_map(campaignCashRewardColumns, (column: any, index: number) => (
                <TableCell key={index} align={column?.align}>
                  {column.title}
                </TableCell>
              ))}
            </TableRow>
          </TableHead>
          <TableBody>
            {_map(formik?.values?.cashes, (list: any, index: number) => (
              <TableRow key={index}>
                <TableCell>
                  <CashInputComponent
                    formik={formik}
                    type='text'
                    index={index}
                    name={`cashes[${index}].customName`}
                    placeHolder='Custom Name'
                    fieldKey='customName'
                    width={200}
                    fieldTouched={
                      !_isEmpty(formik?.touched) &&
                      _get(formik?.touched?.cashes, `[${index}].customName`)
                    }
                    fieldError={
                      !_isEmpty(formik?.errors) &&
                      _get(formik?.errors?.cashes, `[${index}].customName`)
                    }
                    required
                  />
                </TableCell>
                <TableCell>
                  <CashInputComponent
                    formik={formik}
                    type='number'
                    index={index}
                    name={`cashes[${index}].pointsRequiredByUser`}
                    placeHolder='Points Required by User'
                    fieldKey='pointsRequiredByUser'
                    fieldTouched={
                      !_isEmpty(formik?.touched) &&
                      _get(
                        formik?.touched?.cashes,
                        `[${index}].pointsRequiredByUser`
                      )
                    }
                    fieldError={
                      !_isEmpty(formik?.errors) &&
                      _get(
                        formik?.errors?.cashes,
                        `[${index}].pointsRequiredByUser`
                      )
                    }
                    required
                  />
                </TableCell>
                <TableCell>
                  <CashInputComponent
                    formik={formik}
                    type='number'
                    index={index}
                    name={`cashes[${index}].pointsRequiredBySpouse`}
                    placeHolder='Points Required by Spouse'
                    fieldKey='pointsRequiredBySpouse'
                    fieldTouched={
                      !_isEmpty(formik?.touched) &&
                      _get(
                        formik?.touched?.cashes,
                        `[${index}].pointsRequiredBySpouse`
                      )
                    }
                    fieldError={
                      !_isEmpty(formik?.errors) &&
                      _get(
                        formik?.errors?.cashes,
                        `[${index}].pointsRequiredBySpouse`
                      )
                    }
                    required
                  />
                </TableCell>
                <TableCell>
                  <CashInputComponent
                    formik={formik}
                    type='number'
                    index={index}
                    name={`cashes[${index}].cashAmountForUser`}
                    placeHolder='Cash Amount For User'
                    fieldKey='cashAmountForUser'
                    fieldTouched={
                      !_isEmpty(formik?.touched) &&
                      _get(
                        formik?.touched?.cashes,
                        `[${index}].cashAmountForUser`
                      )
                    }
                    fieldError={
                      !_isEmpty(formik?.errors) &&
                      _get(
                        formik?.errors?.cashes,
                        `[${index}].cashAmountForUser`
                      )
                    }
                    required
                  />
                </TableCell>
                <TableCell>
                  <CashInputComponent
                    formik={formik}
                    type='number'
                    index={index}
                    name={`cashes[${index}].cashAmountForSpouse`}
                    placeHolder='Cash Amount For Spouse'
                    fieldKey='cashAmountForSpouse'
                    fieldTouched={
                      !_isEmpty(formik?.touched) &&
                      _get(
                        formik?.touched?.cashes,
                        `[${index}].cashAmountForSpouse`
                      )
                    }
                    fieldError={
                      !_isEmpty(formik?.errors) &&
                      _get(
                        formik?.errors?.cashes,
                        `[${index}].cashAmountForSpouse`
                      )
                    }
                    required
                  />
                </TableCell>
                <TableCell>
                  <Stack
                    direction='row'
                    justifyContent='center'
                    alignItems='center'
                  >
                    <Switch
                      defaultChecked={formik?.values?.cashes[index]?.noMaxLimit}
                      onChange={() =>
                        formik.setFieldValue(
                          `cashes[${index}].noMaxLimit`,
                          !formik?.values?.cashes[index]?.noMaxLimit
                        )
                      }
                    />
                  </Stack>
                </TableCell>
                <TableCell>
                  <Stack
                    direction='row'
                    justifyContent='center'
                    alignItems='center'
                  >
                    <Switch
                      defaultChecked={
                        formik?.values?.cashes[index]?.considerRequirements
                      }
                      onChange={() =>
                        formik.setFieldValue(
                          `cashes[${index}].considerRequirements`,
                          !formik?.values?.cashes[index]?.considerRequirements
                        )
                      }
                    />
                  </Stack>
                </TableCell>
                <TableCell>
                  <CashInputComponent
                    formik={formik}
                    type='number'
                    index={index}
                    name={`cashes[${index}].order`}
                    placeHolder='Order'
                    fieldKey='order'
                    width={70}
                    fieldTouched={
                      !_isEmpty(formik?.touched) &&
                      _get(formik?.touched?.cashes, `[${index}].order`)
                    }
                    fieldError={
                      !_isEmpty(formik?.errors) &&
                      _get(formik?.errors?.cashes, `[${index}].order`)
                    }
                    required
                  />
                </TableCell>
                <TableCell>
                  <ActionButton
                    icon={<DeleteIcon />}
                    title='Delete'
                    onClick={() => deleteCash(index)}
                  />
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </TableContainer>
      </Box>
      <Box className='reward'>
        <Grid container alignItems='center' spacing={2} marginBottom={2.5}>
          <Grid size={{ xs: 12, sm: 12, md: 4, lg: 4 }}>
            <Typography variant='h2'>Other</Typography>
          </Grid>
          <Grid
            size={{ xs: 12, sm: 12, md: 8, lg: 8 }}
            gap={1.3}
            sx={StatusSectionStyled}
          >
            <Button
              variant={BUTTON_VARIANT_TYPE.CONTAINED}
              text='Add Other'
              onClick={addOther}
              width={105}
            />
          </Grid>
        </Grid>
        <TableContainer>
          <TableHead>
            <TableRow>
              {_map(
                campaignOtherRewardColumns,
                (column: any, index: number) => (
                  <TableCell key={index} align={column?.align}>
                    {column.title}
                  </TableCell>
                )
              )}
            </TableRow>
          </TableHead>
          <TableBody>
            {_map(formik?.values?.others, (list: any, index: number) => (
              <TableRow key={index}>
                <TableCell>
                  <OtherInputComponent
                    formik={formik}
                    type='text'
                    index={index}
                    name={`others[${index}].customName`}
                    placeHolder='Custom Name'
                    fieldKey='customName'
                    width={200}
                    fieldTouched={
                      !_isEmpty(formik?.touched) &&
                      _get(formik?.touched?.others, `[${index}].customName`)
                    }
                    fieldError={
                      !_isEmpty(formik?.errors) &&
                      _get(formik?.errors?.others, `[${index}].customName`)
                    }
                    required
                  />
                </TableCell>
                <TableCell>
                  <OtherInputComponent
                    formik={formik}
                    type='number'
                    index={index}
                    name={`others[${index}].pointsRequired`}
                    placeHolder='Points Required'
                    fieldKey='pointsRequired'
                    fieldTouched={
                      !_isEmpty(formik?.touched) &&
                      _get(formik?.touched?.others, `[${index}].pointsRequired`)
                    }
                    fieldError={
                      !_isEmpty(formik?.errors) &&
                      _get(formik?.errors?.others, `[${index}].pointsRequired`)
                    }
                    required
                  />
                </TableCell>
                <TableCell>
                  <Stack
                    direction='row'
                    justifyContent='center'
                    alignItems='center'
                  >
                    <Switch
                      defaultChecked={formik?.values?.others[index]?.noMaxLimit}
                      onChange={() =>
                        formik.setFieldValue(
                          `others[${index}].noMaxLimit`,
                          !formik?.values?.others[index]?.noMaxLimit
                        )
                      }
                    />
                  </Stack>
                </TableCell>
                <TableCell>
                  <Stack
                    direction='row'
                    justifyContent='center'
                    alignItems='center'
                  >
                    <Switch
                      defaultChecked={
                        formik?.values?.others[index]?.considerRequirements
                      }
                      onChange={() =>
                        formik.setFieldValue(
                          `others[${index}].considerRequirements`,
                          !formik?.values?.others[index]?.considerRequirements
                        )
                      }
                    />
                  </Stack>
                </TableCell>
                <TableCell>
                  <OtherInputComponent
                    formik={formik}
                    index={index}
                    type='number'
                    name={`others[${index}].order`}
                    placeHolder='Order'
                    fieldKey='order'
                    width={70}
                    fieldTouched={
                      !_isEmpty(formik?.touched) &&
                      _get(formik?.touched?.others, `[${index}].order`)
                    }
                    fieldError={
                      !_isEmpty(formik?.errors) &&
                      _get(formik?.errors?.others, `[${index}].order`)
                    }
                    required
                  />
                </TableCell>
                <TableCell>
                  <ActionButton
                    icon={<DeleteIcon />}
                    title='Delete'
                    onClick={() => deleteOther(index)}
                  />
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </TableContainer>
      </Box>
    </BoxStyled>
  );
};

export default Reward;
