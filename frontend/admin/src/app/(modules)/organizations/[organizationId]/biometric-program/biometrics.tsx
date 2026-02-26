// Libraries
import { useState } from 'react';
import Box from '@mui/material/Box';
import Typography from '@mui/material/Typography';
import Collapse from '@mui/material/Collapse';
import styled from '@emotion/styled';
import Grid from '@mui/material/Grid';
import Divider from '@mui/material/Divider';
import _map from 'lodash/map';
import _size from 'lodash/size';
import _filter from 'lodash/filter';
import _isEmpty from 'lodash/isEmpty';
import _get from 'lodash/get';
import _find from 'lodash/find';

// Common Components
import Button from '@/components/Button';
import Input from '@/components/Input';
import DatePicker from '@/components/DatePicker';
import SelectBox from '@/components/SelectBox';
import ActionButton from '@/components/Table/actionButton';
import Label from '@/components/Input/label';
import { StatusSectionStyled } from '@/styles/common';

// Utils
import {
  BUTTON_TYPE,
  BUTTON_VARIANT_TYPE,
  EMPTY_STRING,
  EMPTY_ARRAY,
  NULL,
} from '@common/constants/defaults';
import { setDatePickerFormat } from '@common/helpers/date';
import { useServerToast } from '@/utils/serverError';

// Icons
import { DeleteIcon, DownIcon, UpIcon } from '@/images/table';

// API
import { useApiQueries } from '@/api';
import { endpoints } from '@/api/endpoints';

const Wrapper = styled(Box)`
  border-radius: 10px;
  border: 1px solid var(--color-common-border);
  margin-bottom: 20px;

  .sections {
    background-color: var(--color-white);
    border: 1px solid var(--color-common-border);
    border-radius: 10px;
    margin: 15px;
    margin-bottom: 20px;

    :last-of-type {
      margin-bottom: 15px;
    }
  }
`;

const Biometrics = ({
  organizationId,
  formik,
  typeList,
  optionalList,
  setOptionalList,
}: any) => {
  const { getListQuery, getOneQuery } = useApiQueries();

  const serverErrorToast = useServerToast();

  const [buttonLoading, setButtonLoading] = useState(false);
  const [biometricListLoading, setBiometricListLoading] = useState(false);
  const [biometricList, setBiometricList] = useState(EMPTY_ARRAY);
  const [openCollapsibleRow, setOpenCollapsibleRow] = useState(1);

  const setFieldValue = (data: any) => {
    const uniqueId = _size(formik?.values?.biometrics) + 1;
    setOpenCollapsibleRow(uniqueId);
    const updatedValues = {
      uniqueId: uniqueId,
      biometric: data?.id,
      title: data?.biometric ? `Biometrics - ${data?.biometric}` : EMPTY_STRING,
      selectAlternative: NULL,
      type: NULL,
      test1: {
        startDate: NULL,
        endDate: NULL,
      },
      test2: {
        startDate: NULL,
        endDate: NULL,
      },
      acceptableRangesForMan: {
        startRange: EMPTY_STRING,
        endRange: EMPTY_STRING,
      },
      acceptableRangesForWoman: {
        startRange: EMPTY_STRING,
        endRange: EMPTY_STRING,
      },
      rangesForGraph: {
        low: {
          minValue: data?.graph_low_start || EMPTY_STRING,
          maxValue: data?.graph_low_end || EMPTY_STRING,
        },
        medium: {
          minValue: data?.graph_mod_start || EMPTY_STRING,
          maxValue: data?.graph_mod_end || EMPTY_STRING,
        },
        high: {
          minValue: data?.graph_high_start || EMPTY_STRING,
          maxValue: data?.graph_high_end || EMPTY_STRING,
        },
        veryHigh: {
          minValue: data?.graph_vhigh_start || EMPTY_STRING,
          maxValue: data?.graph_vhigh_end || EMPTY_STRING,
        },
      },
    };
    formik.setFieldValue(`biometrics`, [
      ...formik.values.biometrics,
      updatedValues,
    ]);
  };

  const getDetails = async (id: number) => {
    setButtonLoading(true);
    try {
      const response: any = await getOneQuery(
        endpoints?.organizations?.biometric?.getOne,
        {
          id,
          org_id: organizationId,
        }
      );
      if (response?.data?.success) {
        setFieldValue(response?.data?.data);
        setButtonLoading(false);
        return;
      }
      serverErrorToast(response);
    } catch (error) {
      setButtonLoading(false);
      return serverErrorToast(error);
    }
  };

  const deleteBiometric = async (id: number) => {
    try {
      const response: any = await getOneQuery(
        endpoints?.organizations?.biometric?.settingDelete,
        { id }
      );
      if (response?.data?.success) return;
      serverErrorToast(response);
    } catch (error) {
      return serverErrorToast(error);
    }
  };

  const getBiometric = async () => {
    setBiometricListLoading(true);
    try {
      const response: any = await getListQuery(
        endpoints?.organizations?.biometric?.list,
        {
          org_id: organizationId,
          type: 'report',
        }
      );
      if (response?.data?.success) {
        setBiometricList(response?.data?.data);
        return setBiometricListLoading(false);
      }
      setBiometricListLoading(false);
      serverErrorToast(response);
    } catch (error) {
      setBiometricListLoading(false);
      return serverErrorToast(error);
    }
  };

  return (
    <Wrapper>
      <Grid
        container
        alignItems='center'
        spacing={2}
        sx={{
          borderBottom:
            _size(formik?.values?.biometrics) > 0
              ? '1px solid var(--color-common-border)'
              : 'none',
          padding: '7px 16px',
        }}
      >
        <Grid size={{ xs: 12, sm: 12, md: 4, lg: 4 }}>
          <Typography
            variant='body1'
            fontSize={16}
            color='var(--color-button-background-alt)'
          >
            Biometric
          </Typography>
        </Grid>
        <Grid
          size={{ xs: 12, sm: 12, md: 8, lg: 8 }}
          gap={1.3}
          sx={StatusSectionStyled}
        >
          <SelectBox
            list={biometricList}
            formik={formik}
            name='selectBiometric'
            placeHolder='-Select Biometric-'
            onDropdownOpen={getBiometric}
            optionKey='biometric'
            loading={biometricListLoading}
            width={300}
            height={42}
          />
          <Button
            type={BUTTON_TYPE.SUBMIT}
            variant={BUTTON_VARIANT_TYPE.CONTAINED}
            text='Add Biometrics'
            backgroundColor='var(--color-button-background-alt)'
            borderColor='var(--color-button-background-alt)'
            loading={buttonLoading}
            onClick={() => {
              const foundId = _find(
                optionalList,
                (item: any) => item?.id === formik?.values?.selectBiometric?.id
              );
              if (foundId) return;
              setOptionalList([
                ...optionalList,
                formik?.values?.selectBiometric,
              ]);
              getDetails(formik?.values?.selectBiometric?.id);
            }}
            width={134}
          />
        </Grid>
      </Grid>
      <Box>
        {_map(formik?.values?.biometrics, (item: any, index: number) => (
          <Box className='sections' key={index}>
            <Grid
              container
              alignItems='center'
              spacing={2}
              sx={{
                borderBottom:
                  item?.uniqueId === openCollapsibleRow
                    ? '1px solid var(--color-common-border)'
                    : 'none',
                padding: '7px 16px',
              }}
            >
              <Grid size={{ xs: 12, sm: 12, md: 4, lg: 4 }}>
                <Typography
                  variant='body1'
                  fontSize={16}
                  color='var(--color-button-background-alt)'
                >
                  {item?.title}
                </Typography>
              </Grid>
              <Grid
                size={{ xs: 12, sm: 12, md: 8, lg: 8 }}
                gap={1.3}
                sx={StatusSectionStyled}
              >
                <SelectBox
                  list={_filter(
                    optionalList,
                    (data: any) => data?.id !== item?.biometric
                  )}
                  formik={formik}
                  name={`biometrics[${index}].selectAlternative`}
                  value={formik?.values?.biometrics[index]?.selectAlternative}
                  placeHolder='-Select Alternative-'
                  optionKey='biometric'
                  backgroundColor='var(--color-white)'
                  width={300}
                  height={42}
                />
                <SelectBox
                  list={typeList}
                  formik={formik}
                  name={`biometrics[${index}].type`}
                  value={formik?.values?.biometrics[index]?.type}
                  placeHolder='-Select Type-'
                  optionKey='title'
                  backgroundColor='var(--color-white)'
                  width={150}
                  height={42}
                />
                <ActionButton
                  icon={<DeleteIcon />}
                  title='Delete'
                  onClick={() => {
                    if (item?.id) {
                      deleteBiometric(item?.id);
                    }
                    formik.setFieldValue(
                      'biometrics',
                      _filter(
                        formik?.values?.biometrics,
                        (_item: any, _index: number) => index !== _index
                      )
                    );
                  }}
                />
                <ActionButton
                  icon={
                    item?.uniqueId === openCollapsibleRow ? (
                      <UpIcon />
                    ) : (
                      <DownIcon />
                    )
                  }
                  title={
                    item?.uniqueId === openCollapsibleRow
                      ? 'Collapse'
                      : 'Expand'
                  }
                  onClick={() =>
                    setOpenCollapsibleRow(
                      openCollapsibleRow === item?.uniqueId
                        ? false
                        : item?.uniqueId
                    )
                  }
                />
              </Grid>
            </Grid>
            <Collapse
              in={item?.uniqueId === openCollapsibleRow}
              timeout='auto'
              unmountOnExit
            >
              <Box padding={2}>
                <Grid container spacing={2}>
                  <Grid size={{ xs: 12, sm: 11.8, md: 5.8 }}>
                    <Typography
                      variant='body1'
                      color='var(--color-button-background-alt)'
                      marginBottom={2}
                    >
                      Test 1
                    </Typography>
                    <Grid container spacing={2} marginBottom={3}>
                      <Grid size={{ xs: 12, sm: 6, md: 6 }}>
                        <DatePicker
                          formik={formik}
                          name={`biometrics[${index}].test1.startDate`}
                          value={
                            formik?.values?.biometrics[index]?.test1?.startDate
                          }
                          label='Start Date'
                          maxDate={setDatePickerFormat(
                            formik?.values?.biometrics[index]?.test1?.endDate
                          )}
                          required
                          fieldTouched={
                            !_isEmpty(formik?.touched) &&
                            _get(
                              formik?.touched?.biometrics,
                              `[${index}].test1.startDate`
                            )
                          }
                          fieldError={
                            !_isEmpty(formik?.errors) &&
                            _get(
                              formik?.errors?.biometrics,
                              `[${index}].test1.startDate`
                            )
                          }
                        />
                      </Grid>
                      <Grid size={{ xs: 12, sm: 6, md: 6 }}>
                        <DatePicker
                          formik={formik}
                          name={`biometrics[${index}].test1.endDate`}
                          value={
                            formik?.values?.biometrics[index]?.test1?.endDate
                          }
                          label='End Date'
                          minDate={setDatePickerFormat(
                            formik?.values?.biometrics[index]?.test1?.startDate
                          )}
                          required
                          fieldTouched={
                            !_isEmpty(formik?.touched) &&
                            _get(
                              formik?.touched?.biometrics,
                              `[${index}].test1.endDate`
                            )
                          }
                          fieldError={
                            !_isEmpty(formik?.errors) &&
                            _get(
                              formik?.errors?.biometrics,
                              `[${index}].test1.endDate`
                            )
                          }
                        />
                      </Grid>
                    </Grid>
                    <Typography
                      variant='body1'
                      color='var(--color-button-background-alt)'
                      marginBottom={2}
                    >
                      Acceptable Ranges for Man
                    </Typography>
                    <Grid container spacing={2} marginBottom={3}>
                      <Grid size={{ xs: 12, sm: 6, md: 6 }}>
                        <Input
                          formik={formik}
                          type='number'
                          name={`biometrics[${index}].acceptableRangesForMan.startRange`}
                          value={
                            formik?.values?.biometrics[index]
                              ?.acceptableRangesForMan?.startRange
                          }
                          label='Start Range'
                          backgroundColor='var(--color-white)'
                          required
                          fieldTouched={
                            !_isEmpty(formik?.touched) &&
                            _get(
                              formik?.touched?.biometrics,
                              `[${index}].acceptableRangesForMan.startRange`
                            )
                          }
                          fieldError={
                            !_isEmpty(formik?.errors) &&
                            _get(
                              formik?.errors?.biometrics,
                              `[${index}].acceptableRangesForMan.startRange`
                            )
                          }
                        />
                      </Grid>
                      <Grid size={{ xs: 12, sm: 6, md: 6 }}>
                        <Input
                          formik={formik}
                          type='number'
                          name={`biometrics[${index}].acceptableRangesForMan.endRange`}
                          value={
                            formik?.values?.biometrics[index]
                              ?.acceptableRangesForMan?.endRange
                          }
                          label='End Range'
                          backgroundColor='var(--color-white)'
                          required
                          fieldTouched={
                            !_isEmpty(formik?.touched) &&
                            _get(
                              formik?.touched?.biometrics,
                              `[${index}].acceptableRangesForMan.endRange`
                            )
                          }
                          fieldError={
                            !_isEmpty(formik?.errors) &&
                            _get(
                              formik?.errors?.biometrics,
                              `[${index}].acceptableRangesForMan.endRange`
                            )
                          }
                        />
                      </Grid>
                    </Grid>
                    <Typography
                      variant='body1'
                      color='var(--color-button-background-alt)'
                      marginBottom={2}
                    >
                      Acceptable Ranges for Woman
                    </Typography>
                    <Grid container spacing={2}>
                      <Grid size={{ xs: 12, sm: 6, md: 6 }}>
                        <Input
                          formik={formik}
                          type='number'
                          name={`biometrics[${index}].acceptableRangesForWoman.startRange`}
                          value={
                            formik?.values?.biometrics[index]
                              ?.acceptableRangesForWoman?.startRange
                          }
                          label='Start Range'
                          backgroundColor='var(--color-white)'
                          required
                          fieldTouched={
                            !_isEmpty(formik?.touched) &&
                            _get(
                              formik?.touched?.biometrics,
                              `[${index}].acceptableRangesForWoman.startRange`
                            )
                          }
                          fieldError={
                            !_isEmpty(formik?.errors) &&
                            _get(
                              formik?.errors?.biometrics,
                              `[${index}].acceptableRangesForWoman.startRange`
                            )
                          }
                        />
                      </Grid>
                      <Grid size={{ xs: 12, sm: 6, md: 6 }}>
                        <Input
                          formik={formik}
                          type='number'
                          name={`biometrics[${index}].acceptableRangesForWoman.endRange`}
                          value={
                            formik?.values?.biometrics[index]
                              ?.acceptableRangesForWoman?.endRange
                          }
                          label='End Range'
                          backgroundColor='var(--color-white)'
                          required
                          fieldTouched={
                            !_isEmpty(formik?.touched) &&
                            _get(
                              formik?.touched?.biometrics,
                              `[${index}].acceptableRangesForWoman.endRange`
                            )
                          }
                          fieldError={
                            !_isEmpty(formik?.errors) &&
                            _get(
                              formik?.errors?.biometrics,
                              `[${index}].acceptableRangesForWoman.endRange`
                            )
                          }
                        />
                      </Grid>
                    </Grid>
                  </Grid>
                  <Grid
                    size={{ xs: 12, sm: 0.4, md: 0.4 }}
                    display='flex'
                    justifyContent='center'
                  >
                    <Divider
                      orientation='vertical'
                      sx={{ height: '100%' }}
                      flexItem
                    />
                  </Grid>
                  <Grid size={{ xs: 12, sm: 11.8, md: 5.8 }}>
                    <Typography
                      variant='body1'
                      color='var(--color-button-background-alt)'
                      marginBottom={2}
                    >
                      Test 2
                    </Typography>
                    <Grid container spacing={2} marginBottom={3}>
                      <Grid size={{ xs: 12, sm: 6, md: 6 }}>
                        <DatePicker
                          formik={formik}
                          name={`biometrics[${index}].test2.startDate`}
                          value={
                            formik?.values?.biometrics[index]?.test2?.startDate
                          }
                          label='Start Date'
                          maxDate={setDatePickerFormat(
                            formik?.values?.biometrics[index]?.test2?.endDate
                          )}
                          required
                          fieldTouched={
                            !_isEmpty(formik?.touched) &&
                            _get(
                              formik?.touched?.biometrics,
                              `[${index}].test2.startDate`
                            )
                          }
                          fieldError={
                            !_isEmpty(formik?.errors) &&
                            _get(
                              formik?.errors?.biometrics,
                              `[${index}].test2.startDate`
                            )
                          }
                        />
                      </Grid>
                      <Grid size={{ xs: 12, sm: 6, md: 6 }}>
                        <DatePicker
                          formik={formik}
                          name={`biometrics[${index}].test2.endDate`}
                          value={
                            formik?.values?.biometrics[index]?.test2?.endDate
                          }
                          label='End Date'
                          minDate={setDatePickerFormat(
                            formik?.values?.biometrics[index]?.test2?.startDate
                          )}
                          required
                          fieldTouched={
                            !_isEmpty(formik?.touched) &&
                            _get(
                              formik?.touched?.biometrics,
                              `[${index}].test2.endDate`
                            )
                          }
                          fieldError={
                            !_isEmpty(formik?.errors) &&
                            _get(
                              formik?.errors?.biometrics,
                              `[${index}].test2.endDate`
                            )
                          }
                        />
                      </Grid>
                    </Grid>
                    <Typography
                      variant='body1'
                      color='var(--color-button-background-alt)'
                      marginBottom={2}
                    >
                      Ranges for Graph
                    </Typography>
                    <Grid container spacing={2} marginBottom={2}>
                      <Grid size={{ xs: 12, sm: 2, md: 2 }}>
                        <Box whiteSpace='nowrap' marginTop={1.5} width={100}>
                          <Label labelName='Low' required />
                        </Box>
                      </Grid>
                      <Grid size={{ xs: 12, sm: 5, md: 5 }}>
                        <Input
                          formik={formik}
                          type='number'
                          name={`biometrics[${index}].rangesForGraph.low.minValue`}
                          value={
                            formik?.values?.biometrics[index]?.rangesForGraph
                              ?.low?.minValue
                          }
                          backgroundColor='var(--color-white)'
                          placeHolder='Min Value'
                          fieldTouched={
                            !_isEmpty(formik?.touched) &&
                            _get(
                              formik?.touched?.biometrics,
                              `[${index}].rangesForGraph.low.minValue`
                            )
                          }
                          fieldError={
                            !_isEmpty(formik?.errors) &&
                            _get(
                              formik?.errors?.biometrics,
                              `[${index}].rangesForGraph.low.minValue`
                            )
                          }
                        />
                      </Grid>
                      <Grid size={{ xs: 12, sm: 5, md: 5 }}>
                        <Input
                          formik={formik}
                          type='number'
                          name={`biometrics[${index}].rangesForGraph.low.maxValue`}
                          value={
                            formik?.values?.biometrics[index]?.rangesForGraph
                              ?.low?.maxValue
                          }
                          backgroundColor='var(--color-white)'
                          placeHolder='Max Value'
                          fieldTouched={
                            !_isEmpty(formik?.touched) &&
                            _get(
                              formik?.touched?.biometrics,
                              `[${index}].rangesForGraph.low.maxValue`
                            )
                          }
                          fieldError={
                            !_isEmpty(formik?.errors) &&
                            _get(
                              formik?.errors?.biometrics,
                              `[${index}].rangesForGraph.low.maxValue`
                            )
                          }
                        />
                      </Grid>
                    </Grid>
                    <Grid container spacing={2} marginBottom={2}>
                      <Grid size={{ xs: 12, sm: 2, md: 2 }}>
                        <Box whiteSpace='nowrap' marginTop={1.5} width={100}>
                          <Label labelName='Medium' required />
                        </Box>
                      </Grid>
                      <Grid size={{ xs: 12, sm: 5, md: 5 }}>
                        <Input
                          formik={formik}
                          type='number'
                          name={`biometrics[${index}].rangesForGraph.medium.minValue`}
                          value={
                            formik?.values?.biometrics[index]?.rangesForGraph
                              ?.medium?.minValue
                          }
                          backgroundColor='var(--color-white)'
                          placeHolder='Min Value'
                          fieldTouched={
                            !_isEmpty(formik?.touched) &&
                            _get(
                              formik?.touched?.biometrics,
                              `[${index}].rangesForGraph.medium.minValue`
                            )
                          }
                          fieldError={
                            !_isEmpty(formik?.errors) &&
                            _get(
                              formik?.errors?.biometrics,
                              `[${index}].rangesForGraph.medium.minValue`
                            )
                          }
                        />
                      </Grid>
                      <Grid size={{ xs: 12, sm: 5, md: 5 }}>
                        <Input
                          formik={formik}
                          type='number'
                          name={`biometrics[${index}].rangesForGraph.medium.maxValue`}
                          value={
                            formik?.values?.biometrics[index]?.rangesForGraph
                              ?.medium?.maxValue
                          }
                          backgroundColor='var(--color-white)'
                          placeHolder='Max Value'
                          fieldTouched={
                            !_isEmpty(formik?.touched) &&
                            _get(
                              formik?.touched?.biometrics,
                              `[${index}].rangesForGraph.medium.maxValue`
                            )
                          }
                          fieldError={
                            !_isEmpty(formik?.errors) &&
                            _get(
                              formik?.errors?.biometrics,
                              `[${index}].rangesForGraph.medium.maxValue`
                            )
                          }
                        />
                      </Grid>
                    </Grid>
                    <Grid container spacing={2} marginBottom={2}>
                      <Grid size={{ xs: 12, sm: 2, md: 2 }}>
                        <Box whiteSpace='nowrap' marginTop={1.5} width={100}>
                          <Label labelName='High' required />
                        </Box>
                      </Grid>
                      <Grid size={{ xs: 12, sm: 5, md: 5 }}>
                        <Input
                          formik={formik}
                          type='number'
                          name={`biometrics[${index}].rangesForGraph.high.minValue`}
                          value={
                            formik?.values?.biometrics[index]?.rangesForGraph
                              ?.high?.minValue
                          }
                          backgroundColor='var(--color-white)'
                          placeHolder='Min Value'
                          fieldTouched={
                            !_isEmpty(formik?.touched) &&
                            _get(
                              formik?.touched?.biometrics,
                              `[${index}].rangesForGraph.high.minValue`
                            )
                          }
                          fieldError={
                            !_isEmpty(formik?.errors) &&
                            _get(
                              formik?.errors?.biometrics,
                              `[${index}].rangesForGraph.high.minValue`
                            )
                          }
                        />
                      </Grid>
                      <Grid size={{ xs: 12, sm: 5, md: 5 }}>
                        <Input
                          formik={formik}
                          type='number'
                          name={`biometrics[${index}].rangesForGraph.high.maxValue`}
                          value={
                            formik?.values?.biometrics[index]?.rangesForGraph
                              ?.high?.maxValue
                          }
                          backgroundColor='var(--color-white)'
                          placeHolder='Max Value'
                          fieldTouched={
                            !_isEmpty(formik?.touched) &&
                            _get(
                              formik?.touched?.biometrics,
                              `[${index}].rangesForGraph.high.maxValue`
                            )
                          }
                          fieldError={
                            !_isEmpty(formik?.errors) &&
                            _get(
                              formik?.errors?.biometrics,
                              `[${index}].rangesForGraph.high.maxValue`
                            )
                          }
                        />
                      </Grid>
                    </Grid>
                    <Grid container spacing={2}>
                      <Grid size={{ xs: 12, sm: 2, md: 2 }}>
                        <Box whiteSpace='nowrap' marginTop={1.5} width={100}>
                          <Label labelName=' Very High' required />
                        </Box>
                      </Grid>
                      <Grid size={{ xs: 12, sm: 5, md: 5 }}>
                        <Input
                          formik={formik}
                          type='number'
                          name={`biometrics[${index}].rangesForGraph.veryHigh.minValue`}
                          value={
                            formik?.values?.biometrics[index]?.rangesForGraph
                              ?.veryHigh?.minValue
                          }
                          backgroundColor='var(--color-white)'
                          placeHolder='Min Value'
                          fieldTouched={
                            !_isEmpty(formik?.touched) &&
                            _get(
                              formik?.touched?.biometrics,
                              `[${index}].rangesForGraph.veryHigh.minValue`
                            )
                          }
                          fieldError={
                            !_isEmpty(formik?.errors) &&
                            _get(
                              formik?.errors?.biometrics,
                              `[${index}].rangesForGraph.veryHigh.minValue`
                            )
                          }
                        />
                      </Grid>
                      <Grid size={{ xs: 12, sm: 5, md: 5 }}>
                        <Input
                          formik={formik}
                          type='number'
                          name={`biometrics[${index}].rangesForGraph.veryHigh.maxValue`}
                          value={
                            formik?.values?.biometrics[index]?.rangesForGraph
                              ?.veryHigh?.maxValue
                          }
                          backgroundColor='var(--color-white)'
                          placeHolder='Max Value'
                          fieldTouched={
                            !_isEmpty(formik?.touched) &&
                            _get(
                              formik?.touched?.biometrics,
                              `[${index}].rangesForGraph.veryHigh.maxValue`
                            )
                          }
                          fieldError={
                            !_isEmpty(formik?.errors) &&
                            _get(
                              formik?.errors?.biometrics,
                              `[${index}].rangesForGraph.veryHigh.maxValue`
                            )
                          }
                        />
                      </Grid>
                    </Grid>
                  </Grid>
                </Grid>
              </Box>
            </Collapse>
          </Box>
        ))}
      </Box>
    </Wrapper>
  );
};

export default Biometrics;
