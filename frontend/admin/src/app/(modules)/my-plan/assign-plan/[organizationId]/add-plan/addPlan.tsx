'use client';

// Libraries
import * as Yup from 'yup';
import { useState, useEffect } from 'react';
import { useFormik } from 'formik';
import { useRouter } from 'next/navigation';
import Typography from '@mui/material/Typography';
import Box from '@mui/material/Box';
import Grid from '@mui/material/Grid';
import Stack from '@mui/material/Stack';
import moment from 'moment';
import _map from 'lodash/map';
import _find from 'lodash/find';
import _includes from 'lodash/includes';
import _size from 'lodash/size';

// Common Components
import SelectBox from '@/components/SelectBox';
import Input from '@/components/Input';
import DatePicker from '@/components/DatePicker';
import RadioGroupButtons from '@/components/RadioButton/groupButtons';
import Button from '@/components/Button';
import FocusError from '@/components/FocusError';
import { Form, StatusSectionStyled } from '@/styles/common';

// Utils
import {
  BUTTON_TYPE,
  BUTTON_VARIANT_TYPE,
  DATE_FORMATE,
  EMPTY_STRING,
  EMPTY_ARRAY,
  UNDEFINED,
  NULL,
} from '@common/constants/defaults';
import { useServerToast, useErrorToast } from '@/utils/serverError';
import { myPlans } from '@common/mocks/myPlans';
import { getMultipleSelectBoxIds } from '@common/helpers/defaults';
import {
  setDatePickerFormat,
  passDateFormatInRequest,
} from '@common/helpers/date';
import CustomPlans from './customPlans';

// Redux
import { useSelector, RootState } from '@/redux/store';

// API
import { useApiQueries } from '@/api';

const AddPlan = ({
  organizationId,
  createPlanId,
  setCreatePlanId,
  editDetails,
  setEditDetails,
  refresh,
}: any) => {
  const { tableFilter } = useSelector(
    (state: RootState) => state.commonReducer
  );

  const { getListQuery, addUpdateQuery } = useApiQueries();
  const router = useRouter();
  const serverErrorToast = useServerToast();
  const successToast = useErrorToast('success');

  const [buttonLoading, setButtonLoading] = useState(false);
  const [plansListLoading, setPlansListLoading] = useState(false);
  const [plansList, setPlansList] = useState(EMPTY_ARRAY);
  const [customNamesList, setCustomNamesList] = useState(EMPTY_ARRAY);
  const [errorMessage, setErrorMessage] = useState(EMPTY_ARRAY);
  const [initialValues] = useState<any>({
    planAssignments: EMPTY_ARRAY,
    basedOn: myPlans?.assignPlan?.basedOn[0],
    startDate: NULL,
    endDate: NULL,
    frequencyBasedOn: myPlans?.assignPlan?.frequencyBasedOn[0],
    howManyActivities: EMPTY_STRING,
    completionBasedOn: myPlans?.assignPlan?.completionBasedOn[0],
    displayBlock: myPlans?.assignPlan?.displayBlock[1],
    displayPlanTo: myPlans?.assignPlan?.displayPlanTo[0],
    displayPlanToHealth: myPlans?.assignPlan?.displayPlanToHealth[0],
    displayPlanToHealthSource:
      myPlans?.assignPlan?.displayPlanToHealthSource[0],
    activityCompletionForPlan:
      myPlans?.assignPlan?.activityCompletionForPlan[0],
    requiredCompletionActivityForPlan: EMPTY_STRING,
    joinPlanBasedOn: myPlans?.assignPlan?.joinPlanBasedOn[0],
  });

  const getPlansList = async (searchValue: string) => {
    if (!searchValue) return;
    setPlansListLoading(true);
    try {
      const response: any = await getListQuery('/my-plan/plans/list', {
        search_str: searchValue,
      });
      if (response?.data?.success) {
        setPlansList(response?.data?.data);
        return setPlansListLoading(false);
      }
      setPlansListLoading(false);
      serverErrorToast(response);
    } catch (error) {
      setPlansListLoading(false);
      return serverErrorToast(error);
    }
  };

  const getCustomNamesList = async (createPlanId: number) => {
    setButtonLoading(true);
    setCreatePlanId(createPlanId);
    try {
      const response: any = await getListQuery('/my-plan/assign-plan/list', {
        id: createPlanId,
        org_id: organizationId,
      });
      if (response?.data?.success) {
        setCreatePlanId(true);
        setCustomNamesList(response?.data?.data);
        return setButtonLoading(false);
      }
      setButtonLoading(false);
      serverErrorToast(response);
    } catch (error) {
      setButtonLoading(false);
      return serverErrorToast(error);
    }
  };

  const setDefaultValue = async () => {
    formik.setFieldValue(
      'basedOn',
      _find(myPlans?.assignPlan?.basedOn, { value: editDetails?.based_on })
    );
    formik.setFieldValue(
      'startDate',
      _includes([1], editDetails?.based_on)
        ? setDatePickerFormat(editDetails?.startdate)
        : NULL
    );
    formik.setFieldValue(
      'endDate',
      _includes([1, 2], editDetails?.based_on)
        ? setDatePickerFormat(editDetails?.enddate)
        : NULL
    );
    formik.setFieldValue(
      'frequencyBasedOn',
      _find(myPlans?.assignPlan?.frequencyBasedOn, {
        value: editDetails?.frequency_base,
      })
    );
    formik.setFieldValue(
      'howManyActivities',
      editDetails?.f_range || EMPTY_STRING
    );
    formik.setFieldValue(
      'completionBasedOn',
      _find(myPlans?.assignPlan?.completionBasedOn, {
        value: editDetails?.completion_base,
      })
    );
    formik.setFieldValue(
      'displayBlock',
      _find(myPlans?.assignPlan?.displayBlock, {
        value: editDetails?.display_block,
      })
    );
    formik.setFieldValue(
      'displayPlanTo',
      _find(myPlans?.assignPlan?.displayPlanTo, {
        value: editDetails?.display_plan_to,
      })
    );
    formik.setFieldValue(
      'displayPlanToHealth',
      _find(myPlans?.assignPlan?.displayPlanToHealth, {
        value: editDetails?.display_plan_to_health,
      })
    );
    formik.setFieldValue(
      'displayPlanToHealthSource',
      _find(myPlans?.assignPlan?.displayPlanToHealthSource, {
        value: editDetails?.display_plan_to_health_source,
      })
    );
    formik.setFieldValue(
      'activityCompletionForPlan',
      _find(myPlans?.assignPlan?.activityCompletionForPlan, {
        value: editDetails?.completion_on,
      })
    );
    formik.setFieldValue(
      'requiredCompletionActivityForPlan',
      editDetails?.c_range || EMPTY_STRING
    );
    formik.setFieldValue(
      'joinPlanBasedOn',
      _find(myPlans?.assignPlan?.joinPlanBasedOn, {
        value: editDetails?.join_based_on,
      })
    );
  };

  useEffect(() => {
    if (editDetails) {
      setDefaultValue();
    } else {
      formik.resetForm();
    }
  }, [editDetails]);

  const validationSchema = Yup.object().shape({
    planAssignments: Yup.array().when('$condition', (condition, schema) =>
      !editDetails
        ? schema
            .required('Plan assignment is required.')
            .min(1, 'Please select at least one plan assignment.')
        : schema.notRequired()
    ),
    startDate: Yup.date().when('basedOn', (condition, schema) =>
      condition[0]?.value === 1
        ? schema.required('Start date is required.')
        : schema.notRequired()
    ),
    endDate: Yup.date().when('basedOn', (condition, schema) => {
      if (condition[0]?.value === 2) {
        return schema.required('End date is required.');
      } else if (condition[0]?.value === 1) {
        return schema.required('End date is required.');
      }
      return schema.notRequired();
    }),
    howManyActivities: Yup.string().when('basedOn', (condition, schema) =>
      condition[0]?.value === 3
        ? schema.required('Please fill out this field.')
        : schema.notRequired()
    ),
    requiredCompletionActivityForPlan: Yup.string().when(
      'activityCompletionForPlan',
      (condition, schema) =>
        condition[0]?.value === 1
          ? schema.required('Please fill out this field.')
          : schema.notRequired()
    ),
  });

  const formik = useFormik({
    initialValues,
    validationSchema: !createPlanId && validationSchema,
    onSubmit: async (values) => {
      setButtonLoading(true);
      setErrorMessage(EMPTY_ARRAY);
      try {
        let data: any = {};
        if (!createPlanId) {
          if (editDetails) data.id = editDetails?.id;
          data.org_id = organizationId;
          data.plan_step = 1;
          data.plan_id = !editDetails
            ? getMultipleSelectBoxIds(values?.planAssignments)
            : `${editDetails?.plan_id}`;
          data.based_on = values?.basedOn?.value;
          if (values?.basedOn?.value === 1 || values?.basedOn?.value === 2) {
            if (values?.basedOn?.value === 1) {
              data.startdate = passDateFormatInRequest(values?.startDate);
            }
            data.enddate = passDateFormatInRequest(values?.endDate);
          }
          if (values?.basedOn?.value === 3) {
            data.frequency_base = values?.frequencyBasedOn?.value;
            data.f_range = values?.howManyActivities;
          }
          data.completion_base = values?.completionBasedOn?.value;
          data.display_block = values?.displayBlock?.value;
          data.display_plan_to = values?.displayPlanTo?.value;
          data.display_plan_to_health = values?.displayPlanToHealth?.value;
          if (values?.displayPlanToHealth?.value === 1) {
            data.display_plan_to_health_source =
              values?.displayPlanToHealthSource?.value;
          }
          data.completion_on = values?.activityCompletionForPlan?.value;
          if (values?.activityCompletionForPlan?.value === 1) {
            data.c_range = values?.requiredCompletionActivityForPlan;
          }
          data.join_based_on = values?.joinPlanBasedOn?.value;
        } else {
          data = {
            plan_step: 2,
            data: JSON.stringify(customNamesList),
          };
        }
        const response: any = await addUpdateQuery(
          editDetails
            ? '/my-plan/assign-plan/update'
            : '/my-plan/assign-plan/create',
          data,
          editDetails ? 'put' : UNDEFINED
        );
        if (response?.data?.success) {
          formik.resetForm();
          if (!createPlanId) {
            getCustomNamesList(response?.data?.data?.id || editDetails?.id);
          } else {
            refresh();
            setCreatePlanId(NULL);
            setCustomNamesList(EMPTY_ARRAY);
            setEditDetails(NULL);
            successToast(
              editDetails
                ? 'Plan has been updated successfully.'
                : 'Plan has been created successfully.'
            );
          }
          return setButtonLoading(false);
        }
        if (_size(response?.data?.data?.error_message) > 0) {
          setErrorMessage(response?.data?.data?.error_message);
          if (!createPlanId && response?.data?.data?.id) {
            getCustomNamesList(response?.data?.data?.id || editDetails?.id);
          }
          return setButtonLoading(false);
        }
        setButtonLoading(false);
        serverErrorToast(response);
      } catch (error) {
        setButtonLoading(false);
        return serverErrorToast(error);
      }
    },
  });

  return (
    <Form onSubmit={formik.handleSubmit} noValidate>
      <FocusError formik={formik} />
      {_size(errorMessage) > 0 && (
        <Box marginBottom={2.5}>
          {_map(errorMessage, (error: string, index: number) => (
            <Typography
              key={index}
              fontSize={16}
              color='var(--color-text-error)'
            >
              {error}
            </Typography>
          ))}
        </Box>
      )}
      <Grid container alignItems='center' spacing={2} marginBottom={2.5}>
        <Grid size={{ xs: 12, sm: 12, md: 4, lg: 4 }}>
          <Typography variant='h2'>Assign Plans</Typography>
        </Grid>
        <Grid
          size={{ xs: 12, sm: 12, md: 8, lg: 8 }}
          gap={1.3}
          sx={StatusSectionStyled}
        >
          <Button
            type={BUTTON_TYPE.SUBMIT}
            variant={BUTTON_VARIANT_TYPE.CONTAINED}
            text={createPlanId ? 'Save' : 'Next'}
            backgroundColor='var(--color-button-background-alt)'
            borderColor='var(--color-button-background-alt)'
            loading={buttonLoading}
            width={85}
          />
          <Button
            variant={BUTTON_VARIANT_TYPE.CONTAINED}
            text={editDetails && !createPlanId ? 'Reset' : 'Cancel'}
            backgroundColor='var(--color-button-background-secondary)'
            textColor='var(--color-button-text-secondary)'
            borderColor='var(--color-button-background-secondary)'
            onClick={() => {
              setErrorMessage(EMPTY_ARRAY);
              if (editDetails && !createPlanId) {
                formik.resetForm();
                setEditDetails(NULL);
              } else if (createPlanId) {
                refresh();
                setCreatePlanId(NULL);
                setCustomNamesList(EMPTY_ARRAY);
                setEditDetails(NULL);
              } else {
                router.push(
                  `/my-plan/assign-plan${
                    tableFilter?.managerOrganization || EMPTY_STRING
                  }`
                );
              }
            }}
            width={85}
          />
        </Grid>
      </Grid>
      {!createPlanId ? (
        <Box maxWidth={{ lg: '90%', xl: '80%' }}>
          {editDetails ? (
            <Stack direction='row' spacing={2} marginBottom={2}>
              <Box minWidth={88}>
                <Typography
                  fontSize={16}
                  whiteSpace='nowrap'
                  color='var(--color-button-background-alt)'
                >
                  Plan Name :
                </Typography>
              </Box>
              <Box width='100%'>
                <Typography>{editDetails?.mp?.name}</Typography>
              </Box>
            </Stack>
          ) : (
            <SelectBox
              list={plansList}
              formik={formik}
              name='planAssignments'
              label='Plan Assignments'
              placeHolder='Search for a plan assignments...'
              inputOnChange={getPlansList}
              optionKey='name'
              loading={plansListLoading}
              marginBottom={15}
              reFetchSearchList
              multiple
              required
            />
          )}
          <RadioGroupButtons
            label='Based On'
            list={myPlans?.assignPlan?.basedOn}
            checked={formik?.values?.basedOn}
            onClick={(value: any) => formik.setFieldValue('basedOn', value)}
            marginBottom={2}
          />
          {(formik?.values?.basedOn?.value === 1 ||
            formik?.values?.basedOn?.value === 2) && (
            <Grid container columnSpacing={2.5}>
              {formik?.values?.basedOn?.value === 1 && (
                <Grid size={{ xs: 12, sm: 6, md: 6 }}>
                  <DatePicker
                    formik={formik}
                    name='startDate'
                    label='Start Date'
                    maxDate={setDatePickerFormat(formik?.values?.endDate)}
                    marginBottom={15}
                    disableClearable
                    required
                  />
                </Grid>
              )}
              <Grid
                size={{
                  xs: 12,
                  sm: formik?.values?.basedOn?.value === 1 ? 6 : 12,
                  md: formik?.values?.basedOn?.value === 1 ? 6 : 12,
                }}
              >
                <DatePicker
                  formik={formik}
                  name='endDate'
                  label='End Date'
                  minDate={
                    formik?.values?.basedOn?.value === 2
                      ? setDatePickerFormat(formik?.values?.startDate)
                      : NULL
                  }
                  marginBottom={15}
                  disableClearable
                  required
                />
              </Grid>
            </Grid>
          )}
          {formik?.values?.basedOn?.value === 3 && (
            <Box>
              <RadioGroupButtons
                label='Frequency Based On'
                list={myPlans?.assignPlan?.frequencyBasedOn}
                checked={formik?.values?.frequencyBasedOn}
                onClick={(value: any) =>
                  formik.setFieldValue('frequencyBasedOn', value)
                }
                marginBottom={2}
              />
              <Input
                formik={formik}
                type='number'
                name='howManyActivities'
                label='How many activities?'
                marginBottom={15}
                required
              />
            </Box>
          )}
          <RadioGroupButtons
            label='Completion Based On'
            list={myPlans?.assignPlan?.completionBasedOn}
            checked={formik?.values?.completionBasedOn}
            onClick={(value: any) =>
              formik.setFieldValue('completionBasedOn', value)
            }
            marginBottom={2}
          />
          <RadioGroupButtons
            label='Display Block'
            list={myPlans?.assignPlan?.displayBlock}
            checked={formik?.values?.displayBlock}
            onClick={(value: any) =>
              formik.setFieldValue('displayBlock', value)
            }
            marginBottom={2}
          />
          <RadioGroupButtons
            label='Display Plan To'
            list={myPlans?.assignPlan?.displayPlanTo}
            checked={formik?.values?.displayPlanTo}
            onClick={(value: any) =>
              formik.setFieldValue('displayPlanTo', value)
            }
            marginBottom={2}
          />
          <RadioGroupButtons
            label='Display Plan To Health'
            list={myPlans?.assignPlan?.displayPlanToHealth}
            checked={formik?.values?.displayPlanToHealth}
            onClick={(value: any) =>
              formik.setFieldValue('displayPlanToHealth', value)
            }
            marginBottom={2}
          />
          {formik?.values?.displayPlanToHealth?.value === 1 && (
            <RadioGroupButtons
              label='Display Plan To Health Source'
              list={myPlans?.assignPlan?.displayPlanToHealthSource}
              checked={formik?.values?.displayPlanToHealthSource}
              onClick={(value: any) =>
                formik.setFieldValue('displayPlanToHealthSource', value)
              }
              marginBottom={2}
            />
          )}
          <RadioGroupButtons
            label='Activity Completion For Plan'
            list={myPlans?.assignPlan?.activityCompletionForPlan}
            checked={formik?.values?.activityCompletionForPlan}
            onClick={(value: any) =>
              formik.setFieldValue('activityCompletionForPlan', value)
            }
            marginBottom={2}
          />
          {formik?.values?.activityCompletionForPlan?.value === 1 && (
            <Input
              formik={formik}
              type='number'
              name='requiredCompletionActivityForPlan'
              label='Required completion activity for plan'
              marginBottom={15}
              required
            />
          )}
          <RadioGroupButtons
            label='Join Plan Based On'
            list={myPlans?.assignPlan?.joinPlanBasedOn}
            checked={formik?.values?.joinPlanBasedOn}
            onClick={(value: any) =>
              formik.setFieldValue('joinPlanBasedOn', value)
            }
            marginBottom={2}
          />
        </Box>
      ) : (
        <CustomPlans
          customNamesList={customNamesList}
          setCustomNamesList={setCustomNamesList}
        />
      )}
    </Form>
  );
};

export default AddPlan;
