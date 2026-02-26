'use client';

// Libraries
import * as Yup from 'yup';
import { useState, useEffect } from 'react';
import { useFormik } from 'formik';
import { useRouter } from 'next/navigation';
import Typography from '@mui/material/Typography';
import Box from '@mui/material/Box';
import Grid from '@mui/material/Grid';
import moment from 'moment';
import _includes from 'lodash/includes';

// Common Components
import SelectBox from '@/components/SelectBox';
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
  EMPTY_ARRAY,
  EMPTY_STRING,
  UNDEFINED,
  NULL,
} from '@common/constants/defaults';
import { useServerToast, useErrorToast } from '@/utils/serverError';
import {
  setDatePickerFormat,
  passDateFormatInRequest,
} from '@common/helpers/date';
import { myPlans } from '@common/mocks/myPlans';

// Redux
import { useSelector, RootState } from '@/redux/store';

// API
import { useApiQueries } from '@/api';

const AddBusinessRule = ({ organizationId, planId, refresh }: any) => {
  const { tableFilter } = useSelector(
    (state: RootState) => state.commonReducer
  );

  const { getOneQuery, addUpdateQuery } = useApiQueries();
  const router = useRouter();
  const serverErrorToast = useServerToast();
  const successToast = useErrorToast('success');

  const [buttonLoading, setButtonLoading] = useState(false);
  const [planDetails, setPlanDetails] = useState<any>(NULL);
  const [businessRulesListLoading, setBusinessRulesListLoading] =
    useState(false);
  const [businessRulesList, setBusinessRulesList] = useState(EMPTY_ARRAY);
  const [modulesList, setModulesList] = useState(EMPTY_ARRAY);
  const [activitiesList, setActivitiesList] = useState(EMPTY_ARRAY);
  const [initialValues] = useState<any>({
    ruleAssignment: NULL,
    module: NULL,
    activity: NULL,
    andOr: myPlans?.assignPlan?.andOr[0],
    progressRange: myPlans?.assignPlan?.progressRange[0],
    customStartDate: NULL,
    customEndDate: NULL,
  });

  const getPlanDetails = async () => {
    try {
      const response: any = await getOneQuery('/my-plan/plans/get-one', {
        id: planId,
      });
      if (response?.data?.success) {
        setPlanDetails(response?.data?.data);
        return;
      }
      serverErrorToast(response);
    } catch (error) {
      return serverErrorToast(error);
    }
  };

  const getBusinessRuleList = async () => {
    setBusinessRulesListLoading(true);
    try {
      const response: any = await getOneQuery('/my-plan/business-rule/list', {
        organization_id: organizationId,
      });
      if (response?.data?.success) {
        setBusinessRulesList(response?.data?.data);
        return setBusinessRulesListLoading(false);
      }
      setBusinessRulesListLoading(false);
      serverErrorToast(response);
    } catch (error) {
      setBusinessRulesListLoading(false);
      return serverErrorToast(error);
    }
  };

  useEffect(() => {
    getPlanDetails();
  }, []);

  const validationSchema = Yup.object().shape({
    ruleAssignment: Yup.object().required('Rule assignment is required.'),
    module: Yup.object().when(['ruleAssignment'], (condition, schema) =>
      condition[0]?.id === 0
        ? schema.required('Module name is required.')
        : schema.notRequired()
    ),
    activity: Yup.object().when(
      ['ruleAssignment', 'module'],
      (condition, schema) =>
        condition[0]?.id === 0 && condition[1]?.id
          ? schema.required('Rule is required.')
          : schema.notRequired()
    ),
    customStartDate: Yup.date().when('displayBasedOn', (condition, schema) => {
      if (condition[0]?.value === 3) {
        return schema.required('Start date is required.');
      } else if (condition[0]?.value === 2) {
        return schema.required('Start date is required.');
      }
      return schema.notRequired();
    }),
    customEndDate: Yup.date().when('displayBasedOn', (condition, schema) => {
      if (condition[0]?.value === 4) {
        return schema.required('End date is required.');
      } else if (condition[0]?.value === 2) {
        return schema.required('End date is required.');
      }
      return schema.notRequired();
    }),
  });

  const formik = useFormik({
    initialValues,
    validationSchema,
    onSubmit: async (values) => {
      setButtonLoading(true);
      try {
        let data: any = {};
        data.org_id = organizationId;
        data.plan_id = planId;
        data.rule_id = values?.ruleAssignment?.id;
        if (values?.ruleAssignment?.id === 0) {
          data.module_id = values?.module?.id;
          if (values?.module?.id) data.activity_id = values?.activity?.id;
        }
        data.optional = values?.andOr?.value;
        data.recommended_base = values?.progressRange?.value;
        if (_includes([2, 3], values?.progressRange?.value)) {
          data.bstart_date = passDateFormatInRequest(values?.customStartDate);
        }
        if (_includes([2, 4], values?.progressRange?.value)) {
          data.bend_date = passDateFormatInRequest(values?.customEndDate);
        }
        const response: any = await addUpdateQuery(
          '/my-plan/assign-rule/create',
          data
        );
        if (response?.data?.success) {
          formik.resetForm();
          refresh();
          successToast('Business rule has been assigned successfully.');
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
      <Grid container alignItems='center' spacing={2} marginBottom={2.5}>
        <Grid size={{ xs: 12, sm: 12, md: 4, lg: 4 }}>
          <Typography variant='h2'>
            Assigned Business Rules - {planDetails?.name}
          </Typography>
        </Grid>
        <Grid
          size={{ xs: 12, sm: 12, md: 8, lg: 8 }}
          gap={1.3}
          sx={StatusSectionStyled}
        >
          <Button
            type={BUTTON_TYPE.SUBMIT}
            variant={BUTTON_VARIANT_TYPE.CONTAINED}
            text='Assign'
            backgroundColor='var(--color-button-background-alt)'
            borderColor='var(--color-button-background-alt)'
            loading={buttonLoading}
            width={85}
          />
          <Button
            variant={BUTTON_VARIANT_TYPE.CONTAINED}
            text='Cancel'
            backgroundColor='var(--color-button-background-secondary)'
            textColor='var(--color-button-text-secondary)'
            borderColor='var(--color-button-background-secondary)'
            onClick={() =>
              router.push(
                `/my-plan/assign-plan/${organizationId}/view-plan${
                  tableFilter?.allAssignedPlansTable || EMPTY_STRING
                }`
              )
            }
            width={85}
          />
        </Grid>
      </Grid>
      <Box maxWidth={{ lg: '90%', xl: '80%' }}>
        <SelectBox
          list={businessRulesList}
          formik={formik}
          name='ruleAssignment'
          label='Rule Assignment'
          placeHolder='Search for a rule assignments...'
          inputOnChange={getBusinessRuleList}
          onChange={(value: any) => {
            setModulesList(value?.module_list || EMPTY_ARRAY);
            formik.setFieldValue('module', NULL);
          }}
          optionKey='name'
          loading={businessRulesListLoading}
          marginBottom={15}
          required
        />
        {formik?.values?.ruleAssignment?.id === 0 && (
          <Box>
            <SelectBox
              list={modulesList}
              formik={formik}
              name='module'
              label='Select Module'
              placeHolder='Select Module'
              onChange={(value: any) => {
                setActivitiesList(value?.rule_type || EMPTY_ARRAY);
                formik.setFieldValue('activity', NULL);
              }}
              optionKey='name'
              marginBottom={15}
              required
            />
            {formik?.values?.module?.id && (
              <Box>
                <SelectBox
                  list={activitiesList}
                  formik={formik}
                  name='activity'
                  label='Select Activity'
                  placeHolder='Select Activity'
                  optionKey='name'
                  marginBottom={15}
                  required
                />
              </Box>
            )}
          </Box>
        )}
        <RadioGroupButtons
          label='Option Type'
          list={myPlans?.assignPlan?.andOr}
          checked={formik?.values?.andOr}
          onClick={(value: any) => formik.setFieldValue('andOr', value)}
          marginBottom={2}
        />
        <RadioGroupButtons
          label='Progress Range'
          list={myPlans?.assignPlan?.progressRange}
          checked={formik?.values?.progressRange}
          onClick={(value: any) => formik.setFieldValue('progressRange', value)}
          marginBottom={
            _includes([2, 3, 4], formik?.values?.progressRange?.value) ? 2 : 0
          }
        />
        {_includes([2, 3, 4], formik?.values?.progressRange?.value) && (
          <Grid container columnSpacing={2.5}>
            {_includes([2, 3], formik?.values?.progressRange?.value) && (
              <Grid
                size={{
                  xs: 12,
                  sm: _includes([3, 4], formik?.values?.progressRange?.value)
                    ? 12
                    : 6,
                  md: _includes([3, 4], formik?.values?.progressRange?.value)
                    ? 12
                    : 6,
                }}
              >
                <DatePicker
                  formik={formik}
                  name='customStartDate'
                  label='Start Date'
                  maxDate={
                    formik?.values?.progressRange?.value === 2
                      ? setDatePickerFormat(formik?.values?.customEndDate)
                      : NULL
                  }
                  required
                />
              </Grid>
            )}
            {_includes([2, 4], formik?.values?.progressRange?.value) && (
              <Grid
                size={{
                  xs: 12,
                  sm: _includes([3, 4], formik?.values?.progressRange?.value)
                    ? 12
                    : 6,
                  md: _includes([3, 4], formik?.values?.progressRange?.value)
                    ? 12
                    : 6,
                }}
              >
                <DatePicker
                  formik={formik}
                  name='customEndDate'
                  label='End Date'
                  minDate={
                    formik?.values?.progressRange?.value === 2
                      ? setDatePickerFormat(formik?.values?.customStartDate)
                      : NULL
                  }
                  required
                />
              </Grid>
            )}
          </Grid>
        )}
      </Box>
    </Form>
  );
};

export default AddBusinessRule;
