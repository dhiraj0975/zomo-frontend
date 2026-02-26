'use client';

// Libraries
import * as Yup from 'yup';
import { useState, useEffect, useRef } from 'react';
import { useFormik } from 'formik';
import { useRouter, useParams } from 'next/navigation';
import Box from '@mui/material/Box';
import Grid from '@mui/material/Grid';
import Stack from '@mui/material/Stack';
import Typography from '@mui/material/Typography';
import moment from 'moment';
import _size from 'lodash/size';
import _find from 'lodash/find';
import _debounce from 'lodash/debounce';
import _slice from 'lodash/slice';
import _includes from 'lodash/includes';

// Common Components
import Switch from '@/components/Switch';
import SelectBox from '@/components/SelectBox';
import Input from '@/components/Input';
import DatePicker from '@/components/DatePicker';
import RadioGroupButtons from '@/components/RadioButton/groupButtons';
import Button from '@/components/Button';
import FocusError from '@/components/FocusError';
import { Form, StatusSectionStyled } from '@/styles/common';
import LoadingScreen from '@/components/Loader';

// Hook
import useAuth from '@/contexts/useAuth';

// Utils
import ROLE from '@common/constants/roles';
import { modulesAccess } from '@/utils/allowRoles';
import withRole from '@/utils/withRole';
import {
  BUTTON_TYPE,
  BUTTON_VARIANT_TYPE,
  DATE_FORMATE,
  EMPTY_STRING,
  UNDEFINED,
  EMPTY_ARRAY,
  NULL,
} from '@common/constants/defaults';
import Meta from '@/utils/meta';
import { businessRuleAdd } from '@/utils/breadcrumbList';
import { useServerToast, useErrorToast } from '@/utils/serverError';
import { myPlans, modulesList } from '@common/mocks/myPlans';
import {
  setDatePickerFormat,
  passDateFormatInRequest,
} from '@common/helpers/date';
import { useBreadcrumb } from '@/utils/useBreadcrumb';

// Redux
import { useDispatch, useSelector, RootState } from '@/redux/store';
import {
  setOrganizationsList,
  setGlobalCoachOrganizationsList,
} from '@/redux/slices/commonSlice';
import { setBusinessRulesListRefetch } from '@/redux/slices/myPlanSlice';

// API
import { useApiQueries } from '@/api';

const businessRuleFieldsList = [
  { id: 25, name: 'Org Specific' },
  { id: 1, name: 'Height' },
  { id: 2, name: 'Weight' },
  { id: 3, name: 'BMI' },
  { id: 4, name: 'Systolic' },
  { id: 5, name: 'Diastolic' },
  { id: 6, name: 'Random Blood Glucose' },
  { id: 26, name: 'Fasting Blood Glucose' },
  { id: 7, name: 'A1C' },
  { id: 8, name: 'Total Cholesterol' },
  { id: 9, name: 'HDL Cholesterol' },
  { id: 10, name: 'LDL Cholesterol' },
  { id: 11, name: 'Triglycerides' },
  { id: 12, name: 'Waist Circumference' },
  { id: 13, name: 'HRA - Current Health' },
  { id: 14, name: 'HRA - Prevention' },
  { id: 15, name: 'HRA - Nutrition' },
  { id: 16, name: 'HRA - Exercise' },
  { id: 17, name: 'HRA - Emotional Health' },
  { id: 19, name: 'Tobacco Affidavit' },
  { id: 20, name: 'Physician form' },
  { id: 21, name: 'Dental form' },
  { id: 22, name: 'Optimetric form' },
  { id: 30, name: 'Online Health Assessment' },
];

const AddRule = () => {
  const params = useParams<{ id: string[] }>();
  const ruleId = params?.id?.[0] ? parseInt(params.id[0]) : NULL;

  const { getOneQuery, getListQuery, addUpdateQuery } = useApiQueries();
  const dispatch = useDispatch();
  const { user, userRole }: any = useAuth();
  const { isLoading, organizationsList, tableFilter } = useSelector(
    (state: RootState) => state.commonReducer
  );

  const router = useRouter();
  const serverErrorToast = useServerToast();
  const successToast = useErrorToast('success');

  const isGlobalCoach = _includes([ROLE.GLOBAL_COACH], userRole);
  useBreadcrumb(
    'My Plan',
    businessRuleAdd(isGlobalCoach, ruleId ? 'Edit Rule' : 'Add Rule')
  );

  const [loading, setLoading] = useState(false);
  const [buttonLoading, setButtonLoading] = useState(false);
  const [status, setStatus] = useState(true);
  const [initialValues] = useState<any>({
    ruleName: EMPTY_STRING,
    field: NULL,
    organization: NULL,
    module: NULL,
    selectedModuleValue: NULL,
    eventBasedOn: myPlans?.eventBasedOn[0],
    ehaBasedOn: myPlans?.hraBasedOn[0],
    quizBasedOn: myPlans?.quizBasedOn[0],
    quizStartRange: EMPTY_STRING,
    quizEndRange: EMPTY_STRING,
    quizRange: EMPTY_STRING,
    progress: myPlans?.progress[0],
    basedOn: myPlans?.basedOn[0],
    hraBasedOn: myPlans?.hraBasedOn[0],
    tobaccoBasedOn: myPlans?.tobaccoBasedOn[0],
    physicianBasedOn: myPlans?.physicianBasedOn[0],
    progressRange: myPlans?.progressRange[0],
    startRange: EMPTY_STRING,
    endRange: EMPTY_STRING,
    range: EMPTY_STRING,
    customStartDate: NULL,
    customEndDate: NULL,
    gender: myPlans?.gender[0],
    age: myPlans?.age[0],
    ageOptions: myPlans?.ageOptions[0],
    areOptionStartRange: EMPTY_STRING,
    areOptionEndRange: EMPTY_STRING,
    areOptionRange: EMPTY_STRING,
  });

  const [moduleSelectLoading, setModuleSelectLoading] = useState(false);
  const [selectedModuleList, setSelectedModuleList] =
    useState<any>(EMPTY_ARRAY);

  const resetMultipleSelectBoxValues = () => {
    setSelectedModuleList(EMPTY_ARRAY);
    formik.setFieldValue('selectedModuleValue', NULL);
  };

  const delayedQuery = useRef(
    _debounce((organization: any, module: any) => {
      if (!module) return;
      getSelectedModuleList(organization, module);
    }, 1000)
  ).current;

  const getSelectedModuleList = async (organization: any, module: any) => {
    setModuleSelectLoading(true);
    try {
      const response: any = await getOneQuery(
        '/my-plan/business-rule/activity-get',
        {
          organization_id: organization?.id,
          module_id: module?.id,
        }
      );
      if (response?.data?.success) {
        setSelectedModuleList(response?.data?.data);
        return setModuleSelectLoading(false);
      }
      setModuleSelectLoading(false);
      serverErrorToast(response);
    } catch (error) {
      setModuleSelectLoading(false);
      return serverErrorToast(error);
    }
  };

  const setModuleWiseList = (moduleId: number, data: any) => {
    const moduleMap: Record<number, any> = {
      1: data?.event_list,
      2: data?.assessment_list,
      3: data?.activity_list,
      4: data?.challenge_list,
      5: data?.quick_link_list,
    };

    const value = moduleMap[moduleId] ?? data?.quiz_list ?? NULL;
    formik.setFieldValue('selectedModuleValue', value);
  };

  const setDefaultValue = async () => {
    setLoading(true);
    try {
      const response: any = await getOneQuery(
        '/my-plan/business-rule/get-one',
        {
          id: ruleId,
        }
      );
      if (response?.data?.success) {
        formik.setFieldValue(
          'ruleName',
          response?.data?.data?.name || EMPTY_STRING
        );
        formik.setFieldValue(
          'field',
          _find(businessRuleFieldsList, {
            id: response?.data?.data?.biometric_id,
          })
        );
        if (
          response?.data?.data?.biometric_id === businessRuleFieldsList[0]?.id
        ) {
          let findModule = _find(modulesList, {
            id: response?.data?.data?.module_id,
          });
          formik.setFieldValue(
            'organization',
            response?.data?.data?.company || NULL
          );
          formik.setFieldValue('module', findModule);
          getSelectedModuleList(response?.data?.data?.company, findModule);
          setModuleWiseList(
            response?.data?.data?.module_id,
            response?.data?.data
          );
        }
        if (response?.data?.data?.module_id === modulesList[1]?.id) {
          formik.setFieldValue(
            'eventBasedOn',
            _find(myPlans?.eventBasedOn, { value: response?.data?.data?.type })
          );
        }
        if (response?.data?.data?.module_id === modulesList[2]?.id) {
          formik.setFieldValue(
            'ehaBasedOn',
            _find(myPlans?.hraBasedOn, { value: response?.data?.data?.type })
          );
        }
        if (response?.data?.data?.module_id === modulesList[6]?.id) {
          formik.setFieldValue(
            'quizBasedOn',
            _find(myPlans?.quizBasedOn, { value: response?.data?.data?.type })
          );
          if (response?.data?.data?.type === 0) {
            formik.setFieldValue(
              'quizStartRange',
              response?.data?.data?.s_range === 0
                ? '0'
                : response?.data?.data?.s_range || EMPTY_STRING
            );
            formik.setFieldValue(
              'quizEndRange',
              response?.data?.data?.e_range === 0
                ? '0'
                : response?.data?.data?.e_range || EMPTY_STRING
            );
          } else {
            formik.setFieldValue(
              'quizRange',
              response?.data?.data?.s_range === 0
                ? '0'
                : response?.data?.data?.s_range || EMPTY_STRING
            );
          }
        }
        if (
          _includes(
            [1, 2, 3, 4, 5, 6, 26, 7, 8, 9, 10, 11, 12],
            response?.data?.data?.biometric_id
          )
        ) {
          formik.setFieldValue(
            'progress',
            _find(myPlans?.progress, { value: response?.data?.data?.progress })
          );
          if (response?.data?.data?.progress === 0) {
            formik.setFieldValue(
              'basedOn',
              _find(myPlans?.basedOn, { value: response?.data?.data?.type })
            );
            if (response?.data?.data?.type === 0) {
              formik.setFieldValue(
                'startRange',
                response?.data?.data?.s_range === 0
                  ? '0'
                  : response?.data?.data?.s_range || EMPTY_STRING
              );
              formik.setFieldValue(
                'endRange',
                response?.data?.data?.e_range === 0
                  ? '0'
                  : response?.data?.data?.e_range || EMPTY_STRING
              );
            } else {
              formik.setFieldValue(
                'range',
                response?.data?.data?.s_range === 0
                  ? '0'
                  : response?.data?.data?.s_range || EMPTY_STRING
              );
            }
          } else {
            formik.setFieldValue(
              'progressRange',
              _find(myPlans?.physicianBasedOn, {
                value: response?.data?.data?.progress_setting,
              })
            );
            if (response?.data?.data?.progress_setting === 2) {
              formik.setFieldValue(
                'customStartDate',
                setDatePickerFormat(response?.data?.data?.c_start_date)
              );
              formik.setFieldValue(
                'customEndDate',
                setDatePickerFormat(response?.data?.data?.c_end_date)
              );
            }
            formik.setFieldValue(
              'range',
              response?.data?.data?.s_range === 0
                ? '0'
                : response?.data?.data?.s_range || EMPTY_STRING
            );
          }
        }
        if (
          _includes([13, 14, 15, 16, 17], response?.data?.data?.biometric_id)
        ) {
          formik.setFieldValue(
            'hraBasedOn',
            _find(myPlans?.hraBasedOn, { value: response?.data?.data?.type })
          );
        }
        if (_includes([19], response?.data?.data?.biometric_id)) {
          formik.setFieldValue(
            'tobaccoBasedOn',
            _find(myPlans?.tobaccoBasedOn, {
              value: response?.data?.data?.type,
            })
          );
        }
        if (_includes([20], response?.data?.data?.biometric_id)) {
          formik.setFieldValue(
            'physicianBasedOn',
            _find(myPlans?.physicianBasedOn, {
              value: response?.data?.data?.type,
            })
          );
        }
        formik.setFieldValue(
          'gender',
          _find(myPlans?.gender, { value: response?.data?.data?.gender })
        );
        formik.setFieldValue(
          'age',
          _find(myPlans?.age, { value: response?.data?.data?.age })
        );
        if (response?.data?.data?.age === 1) {
          formik.setFieldValue(
            'ageOptions',
            _find(myPlans?.ageOptions, {
              value: response?.data?.data?.ageoption,
            })
          );
          if (response?.data?.data?.ageoption === 5) {
            formik.setFieldValue(
              'areOptionStartRange',
              response?.data?.data?.age_s_range === 0
                ? '0'
                : response?.data?.data?.age_s_range || EMPTY_STRING
            );
            formik.setFieldValue(
              'areOptionEndRange',
              response?.data?.data?.age_e_range === 0
                ? '0'
                : response?.data?.data?.age_e_range || EMPTY_STRING
            );
          } else {
            formik.setFieldValue(
              'areOptionRange',
              response?.data?.data?.age_s_range === 0
                ? '0'
                : response?.data?.data?.age_s_range || EMPTY_STRING
            );
          }
        }
        setStatus(response?.data?.data?.status ? true : false);
        return setLoading(false);
      }
      serverErrorToast(response);
    } catch (error: any) {
      setLoading(false);
      if (isGlobalCoach && error?.response?.data?.error)
        router.push(
          `/my-plan/business-rules${tableFilter?.businessRules || EMPTY_STRING}`
        );
      return serverErrorToast(error);
    }
  };

  useEffect(() => {
    if (ruleId) setDefaultValue();
  }, []);

  const validationSchema = Yup.object().shape({
    ruleName: Yup.string().required('Rule name is required.'),
    field: Yup.object().required('Field is required.'),
    organization: Yup.object().when('field', (condition, schema) =>
      condition[0]?.id === businessRuleFieldsList[0]?.id
        ? schema.required('Organization is required.')
        : schema.notRequired()
    ),
    module: Yup.object().when(['field', 'organization'], (condition, schema) =>
      condition[0]?.id === businessRuleFieldsList[0]?.id && condition[1]?.id
        ? schema.required('Module name is required.')
        : schema.notRequired()
    ),
    selectedModuleValue: Yup.object().when(
      ['field', 'module'],
      (condition, schema) =>
        condition[0]?.id === businessRuleFieldsList[0]?.id && condition[1]?.id
          ? schema.required(`${condition[1]?.name} is required.`)
          : schema.notRequired()
    ),
    customStartDate: Yup.date().when(
      ['field', 'progress', 'progressRange'],
      (condition, schema) =>
        _includes(
          [1, 2, 3, 4, 5, 6, 26, 7, 8, 9, 10, 11, 12],
          condition[0]?.id
        ) &&
        (condition[1]?.value === 1 || condition[1]?.value === 2) &&
        condition[2]?.value === 2
          ? schema.required('From date is required.')
          : schema.notRequired()
    ),
    customEndDate: Yup.date().when(
      ['field', 'progress', 'progressRange'],
      (condition, schema) =>
        _includes(
          [1, 2, 3, 4, 5, 6, 26, 7, 8, 9, 10, 11, 12],
          condition[0]?.id
        ) &&
        (condition[1]?.value === 1 || condition[1]?.value === 2) &&
        condition[2]?.value === 2
          ? schema.required('To date is required.')
          : schema.notRequired()
    ),
    quizStartRange: Yup.string().when(
      ['field', 'organization', 'module', 'selectedModuleValue', 'quizBasedOn'],
      (condition, schema) =>
        condition[0]?.id === businessRuleFieldsList[0]?.id &&
        condition[1]?.id &&
        condition[2]?.id === modulesList[6]?.id &&
        condition[3]?.id &&
        condition[4]?.value === 0
          ? schema.test(
              'is-less-than-end',
              'Start range must be less than or equal to end range.',
              function (value: any) {
                const { quizEndRange } = this.parent;
                const start = parseFloat(value);
                const end = parseFloat(quizEndRange);
                return !quizEndRange || start <= end;
              }
            )
          : schema.notRequired()
    ),
    quizEndRange: Yup.string().when(
      ['field', 'organization', 'module', 'selectedModuleValue', 'quizBasedOn'],
      (condition, schema) =>
        condition[0]?.id === businessRuleFieldsList[0]?.id &&
        condition[1]?.id &&
        condition[2]?.id === modulesList[6]?.id &&
        condition[3]?.id &&
        condition[4]?.value === 0
          ? schema.test(
              'is-greater-than-start',
              'End range must be greater than or equal to start range.',
              function (value: any) {
                const { quizStartRange } = this.parent;
                const end = parseFloat(value);
                const start = parseFloat(quizStartRange);
                return !quizStartRange || end >= start;
              }
            )
          : schema.notRequired()
    ),
    startRange: Yup.string().when(
      ['field', 'progress', 'basedOn'],
      (condition, schema) =>
        _includes(
          [1, 2, 3, 4, 5, 6, 26, 7, 8, 9, 10, 11, 12],
          condition[0]?.id
        ) &&
        condition[1]?.value === 0 &&
        condition[2]?.value === 0
          ? schema.test(
              'is-less-than-end',
              'Start range must be less than or equal to end range.',
              function (value: any) {
                const { endRange } = this.parent;
                const start = parseFloat(value);
                const end = parseFloat(endRange);
                return !endRange || start <= end;
              }
            )
          : schema.notRequired()
    ),
    endRange: Yup.string().when(
      ['field', 'progress', 'basedOn'],
      (condition, schema) =>
        _includes(
          [1, 2, 3, 4, 5, 6, 26, 7, 8, 9, 10, 11, 12],
          condition[0]?.id
        ) &&
        condition[1]?.value === 0 &&
        condition[2]?.value === 0
          ? schema.test(
              'is-greater-than-start',
              'End range must be greater than or equal to start range.',
              function (value: any) {
                const { startRange } = this.parent;
                const end = parseFloat(value);
                const start = parseFloat(startRange);
                return !startRange || end >= start;
              }
            )
          : schema.notRequired()
    ),
    areOptionStartRange: Yup.string().when(
      ['age', 'ageOptions'],
      (condition, schema) =>
        condition[0]?.value === 1 && condition[1]?.value === 5
          ? schema.test(
              'is-less-than-end',
              'Start range must be less than or equal to end range.',
              function (value: any) {
                const { areOptionEndRange } = this.parent;
                const start = parseFloat(value);
                const end = parseFloat(areOptionEndRange);
                return !areOptionEndRange || start <= end;
              }
            )
          : schema.notRequired()
    ),
    areOptionEndRange: Yup.string().when(
      ['age', 'ageOptions'],
      (condition, schema) =>
        condition[0]?.value === 1 && condition[1]?.value === 5
          ? schema.test(
              'is-greater-than-start',
              'End range must be greater than or equal to start range.',
              function (value: any) {
                const { areOptionStartRange } = this.parent;
                const end = parseFloat(value);
                const start = parseFloat(areOptionStartRange);
                return !areOptionStartRange || end >= start;
              }
            )
          : schema.notRequired()
    ),
  });

  const formik = useFormik({
    initialValues,
    validationSchema,
    onSubmit: async (values) => {
      setButtonLoading(true);
      try {
        let data: any = {};
        if (ruleId) data.id = ruleId;
        data.name = values?.ruleName;
        data.biometric_id = values?.field?.id;
        if (values?.field?.id === businessRuleFieldsList[0]?.id) {
          data.organization_id = values?.organization?.id;
        }
        if (
          values?.field?.id === businessRuleFieldsList[0]?.id &&
          values?.organization?.id
        ) {
          data.module_id = values?.module?.id;
        }
        if (
          values?.field?.id === businessRuleFieldsList[0]?.id &&
          values?.module?.id
        ) {
          data.activity_id = values?.selectedModuleValue?.id;
          if (
            values?.module?.id === modulesList[1]?.id &&
            values?.selectedModuleValue?.id
          ) {
            data.type = values?.eventBasedOn?.value;
          }
          if (
            values?.module?.id === modulesList[2]?.id &&
            values?.selectedModuleValue?.id
          ) {
            data.type = values?.ehaBasedOn?.value;
          }
          if (
            values?.module?.id === modulesList[6]?.id &&
            values?.selectedModuleValue?.id
          ) {
            data.type = values?.quizBasedOn?.value;

            if (values?.quizBasedOn?.value === 0) {
              data.s_range = values?.quizStartRange;
              data.e_range = values?.quizEndRange;
            } else {
              data.s_range = values?.quizRange;
            }
          }
        }
        if (
          _includes(
            [1, 2, 3, 4, 5, 6, 26, 7, 8, 9, 10, 11, 12],
            values?.field?.id
          )
        ) {
          data.progress = values?.progress?.value;
          if (values?.progress?.value === 0) {
            data.type = values?.basedOn?.value;
            if (values?.basedOn?.value === 0) {
              data.s_range = values?.startRange;
              data.e_range = values?.endRange;
            } else {
              data.s_range = values?.range;
            }
          } else {
            data.progress_setting = values?.progressRange?.value;
            if (values?.progressRange?.value === 2) {
              data.c_start_date = passDateFormatInRequest(
                values?.customStartDate
              );
              data.c_end_date = passDateFormatInRequest(values?.customEndDate);
            }
            data.s_range = values?.range;
          }
        }
        if (_includes([13, 14, 15, 16, 17], values?.field?.id)) {
          data.type = values?.hraBasedOn?.value;
        }
        if (_includes([19], values?.field?.id)) {
          data.type = values?.tobaccoBasedOn?.value;
        }
        if (_includes([20], values?.field?.id)) {
          data.type = values?.physicianBasedOn?.value;
        }
        data.gender = values?.gender?.value;
        data.age = values?.age?.value;
        if (values?.age?.value === 1) {
          data.ageoption = values?.ageOptions?.value;

          if (values?.ageOptions?.value === 5) {
            data.age_s_range = values?.areOptionStartRange;
            data.age_e_range = values?.areOptionEndRange;
          } else {
            data.age_s_range = values?.areOptionRange;
          }
        }
        data.status = status ? 1 : 0;
        const response: any = await addUpdateQuery(
          ruleId
            ? '/my-plan/business-rule/update'
            : '/my-plan/business-rule/create',
          data,
          ruleId ? 'put' : UNDEFINED
        );
        if (response?.data?.success) {
          successToast(
            ruleId
              ? 'Business rule has been updated successfully.'
              : 'Business rule has been created successfully.'
          );
          dispatch(setBusinessRulesListRefetch(true));
          return router.push(
            `/my-plan/business-rules${
              tableFilter?.businessRules || EMPTY_STRING
            }`
          );
        }
        setButtonLoading(false);
        serverErrorToast(response);
      } catch (error) {
        setButtonLoading(false);
        return serverErrorToast(error);
      }
    },
  });

  if (loading) return <LoadingScreen />;

  return (
    <Box>
      <Meta title={ruleId ? 'Edit Rule' : 'Add Rule'} description='' />
      <Form onSubmit={formik.handleSubmit} noValidate>
        <FocusError formik={formik} />
        <Grid container alignItems='center' spacing={2} marginBottom={2.5}>
          <Grid size={{ xs: 12, sm: 12, md: 4, lg: 4 }}>
            <Typography variant='h2'>{ruleId ? 'Edit' : 'Add'} Rule</Typography>
          </Grid>
          <Grid
            size={{ xs: 12, sm: 12, md: 8, lg: 8 }}
            gap={1.3}
            sx={StatusSectionStyled}
          >
            {ruleId && (
              <Stack
                direction='row'
                alignItems='center'
                spacing={1.3}
                className='cursor-pointer'
              >
                <Switch
                  defaultChecked={status}
                  onChange={() => setStatus(!status)}
                />
                <Typography color='var(--color-title)'>Status</Typography>
              </Stack>
            )}
            <Button
              type={BUTTON_TYPE.SUBMIT}
              variant={BUTTON_VARIANT_TYPE.CONTAINED}
              text={ruleId ? 'Update' : 'Create'}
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
                  `/my-plan/business-rules${
                    tableFilter?.businessRules || EMPTY_STRING
                  }`
                )
              }
              width={85}
            />
          </Grid>
        </Grid>
        <Box maxWidth={{ lg: '90%', xl: '80%' }}>
          <Input
            formik={formik}
            type='text'
            name='ruleName'
            label='Rule Name'
            marginBottom={15}
            required
          />
          <SelectBox
            list={businessRuleFieldsList}
            formik={formik}
            name='field'
            label='Select Field'
            placeHolder='Select Select Field'
            optionKey='name'
            marginBottom={15}
            required
          />
          {formik?.values?.field?.id === businessRuleFieldsList[0]?.id && (
            <Box>
              <Box>
                <SelectBox
                  list={organizationsList}
                  formik={formik}
                  name='organization'
                  label='Organization'
                  placeHolder='-Select Organization-'
                  onDropdownOpen={() => {
                    if (isGlobalCoach) {
                      dispatch(
                        setGlobalCoachOrganizationsList(user?.id, getListQuery)
                      );
                    } else {
                      dispatch(setOrganizationsList(getListQuery));
                    }
                  }}
                  onChange={() => {
                    formik.setFieldValue('module', NULL);
                    resetMultipleSelectBoxValues();
                  }}
                  optionKey='company_name'
                  loading={
                    isLoading ===
                    (isGlobalCoach
                      ? 'globalCoachOrganizations'
                      : 'organizations')
                  }
                  marginBottom={15}
                  required
                />
                {formik?.values?.organization?.id && (
                  <SelectBox
                    list={_slice(modulesList, 1, 7)}
                    formik={formik}
                    name='module'
                    label='Module Name'
                    placeHolder='-Select Module-'
                    onChange={(value: any) => {
                      resetMultipleSelectBoxValues();
                      delayedQuery(formik?.values?.organization, value);
                    }}
                    optionKey='name'
                    marginBottom={15}
                    required
                  />
                )}
                {formik?.values?.organization?.id &&
                  formik?.values?.module?.id && (
                    <Box>
                      <Box>
                        <SelectBox
                          list={selectedModuleList}
                          formik={formik}
                          name='selectedModuleValue'
                          label={`Select ${formik?.values?.module?.name}`}
                          placeHolder={`Select ${formik?.values?.module?.name}`}
                          groupBy={formik?.values?.module?.groupBy}
                          loading={moduleSelectLoading}
                          marginBottom={15}
                          required
                        />
                        {formik?.values?.module?.id === modulesList[1]?.id &&
                          formik?.values?.selectedModuleValue?.id && (
                            <RadioGroupButtons
                              label='Based On'
                              list={myPlans?.eventBasedOn}
                              checked={formik?.values?.eventBasedOn}
                              onClick={(value: any) =>
                                formik.setFieldValue('eventBasedOn', value)
                              }
                              marginBottom={2}
                            />
                          )}
                        {formik?.values?.module?.id === modulesList[2]?.id &&
                          formik?.values?.selectedModuleValue?.id && (
                            <RadioGroupButtons
                              label='Based On'
                              list={myPlans?.hraBasedOn}
                              checked={formik?.values?.ehaBasedOn}
                              onClick={(value: any) =>
                                formik.setFieldValue('ehaBasedOn', value)
                              }
                              marginBottom={2}
                            />
                          )}
                        {formik?.values?.module?.id === modulesList[6]?.id &&
                          formik?.values?.selectedModuleValue?.id && (
                            <Box>
                              <RadioGroupButtons
                                label='Based On'
                                list={myPlans?.quizBasedOn}
                                checked={formik?.values?.quizBasedOn}
                                onClick={(value: any) =>
                                  formik.setFieldValue('quizBasedOn', value)
                                }
                                marginBottom={2}
                              />
                              {formik?.values?.quizBasedOn?.value === 0 ? (
                                <Grid container columnSpacing={2.5}>
                                  <Grid size={{ xs: 12, sm: 6, md: 6 }}>
                                    <Input
                                      formik={formik}
                                      type='number'
                                      name='quizStartRange'
                                      label='Start Range'
                                      marginBottom={15}
                                    />
                                  </Grid>
                                  <Grid size={{ xs: 12, sm: 6, md: 6 }}>
                                    <Input
                                      formik={formik}
                                      type='number'
                                      name='quizEndRange'
                                      label='End Range'
                                      marginBottom={15}
                                    />
                                  </Grid>
                                </Grid>
                              ) : (
                                <Input
                                  formik={formik}
                                  type='number'
                                  name='quizRange'
                                  label='Value'
                                  marginBottom={15}
                                />
                              )}
                            </Box>
                          )}
                      </Box>
                    </Box>
                  )}
              </Box>
            </Box>
          )}
          {_includes(
            [1, 2, 3, 4, 5, 6, 26, 7, 8, 9, 10, 11, 12],
            formik?.values?.field?.id
          ) && (
            <Box>
              <RadioGroupButtons
                label='Progress'
                list={myPlans?.progress}
                checked={formik?.values?.progress}
                onClick={(value: any) =>
                  formik.setFieldValue('progress', value)
                }
                marginBottom={2}
              />
              {formik?.values?.progress?.value === 0 ? (
                <Box>
                  <RadioGroupButtons
                    label='Based On'
                    list={myPlans?.basedOn}
                    checked={formik?.values?.basedOn}
                    onClick={(value: any) =>
                      formik.setFieldValue('basedOn', value)
                    }
                    marginBottom={2}
                  />
                  {formik?.values?.basedOn?.value === 0 ? (
                    <Grid container columnSpacing={2.5}>
                      <Grid size={{ xs: 12, sm: 6, md: 6 }}>
                        <Input
                          formik={formik}
                          type='number'
                          name='startRange'
                          label='Start Range'
                          marginBottom={15}
                        />
                      </Grid>
                      <Grid size={{ xs: 12, sm: 6, md: 6 }}>
                        <Input
                          formik={formik}
                          type='number'
                          name='endRange'
                          label='End Range'
                          marginBottom={15}
                        />
                      </Grid>
                    </Grid>
                  ) : (
                    <Input
                      formik={formik}
                      type='number'
                      name='range'
                      label='Value'
                      marginBottom={15}
                    />
                  )}
                </Box>
              ) : (
                <Box>
                  <RadioGroupButtons
                    label='Progress Range'
                    list={myPlans?.progressRange}
                    checked={formik?.values?.progressRange}
                    onClick={(value: any) =>
                      formik.setFieldValue('progressRange', value)
                    }
                    marginBottom={2}
                  />
                  {formik?.values?.progressRange?.value === 2 && (
                    <Grid container columnSpacing={2.5}>
                      <Grid size={{ xs: 12, sm: 6, md: 6 }}>
                        <DatePicker
                          formik={formik}
                          name='customStartDate'
                          label='Custom Start Date'
                          maxDate={setDatePickerFormat(
                            formik?.values?.customEndDate
                          )}
                          marginBottom={15}
                          required
                        />
                      </Grid>
                      <Grid size={{ xs: 12, sm: 6, md: 6 }}>
                        <DatePicker
                          formik={formik}
                          name='customEndDate'
                          label='Custom End Date'
                          minDate={setDatePickerFormat(
                            formik?.values?.customStartDate
                          )}
                          marginBottom={15}
                          required
                        />
                      </Grid>
                    </Grid>
                  )}
                  <Input
                    formik={formik}
                    type='number'
                    name='range'
                    label='Value'
                    marginBottom={15}
                  />
                </Box>
              )}
            </Box>
          )}
          {_includes([13, 14, 15, 16, 17], formik?.values?.field?.id) && (
            <RadioGroupButtons
              label='Based On'
              list={myPlans?.hraBasedOn}
              checked={formik?.values?.hraBasedOn}
              onClick={(value: any) =>
                formik.setFieldValue('hraBasedOn', value)
              }
              marginBottom={2}
            />
          )}
          {_includes([19], formik?.values?.field?.id) && (
            <RadioGroupButtons
              label='Based On'
              list={myPlans?.tobaccoBasedOn}
              checked={formik?.values?.tobaccoBasedOn}
              onClick={(value: any) =>
                formik.setFieldValue('tobaccoBasedOn', value)
              }
              marginBottom={2}
            />
          )}
          {_includes([20], formik?.values?.field?.id) && (
            <RadioGroupButtons
              label='Based On'
              list={myPlans?.physicianBasedOn}
              checked={formik?.values?.physicianBasedOn}
              onClick={(value: any) =>
                formik.setFieldValue('physicianBasedOn', value)
              }
              marginBottom={2}
            />
          )}
          <RadioGroupButtons
            label='Gender'
            list={myPlans?.gender}
            checked={formik?.values?.gender}
            onClick={(value: any) => formik.setFieldValue('gender', value)}
            marginBottom={2}
          />
          <RadioGroupButtons
            label='Age'
            list={myPlans?.age}
            checked={formik?.values?.age}
            onClick={(value: any) => formik.setFieldValue('age', value)}
            marginBottom={2}
          />
          {formik?.values?.age?.value === 1 && (
            <Box>
              <RadioGroupButtons
                label='Age Options'
                list={myPlans?.ageOptions}
                checked={formik?.values?.ageOptions}
                onClick={(value: any) =>
                  formik.setFieldValue('ageOptions', value)
                }
                marginBottom={2}
              />
              {formik?.values?.ageOptions?.value === 5 ? (
                <Grid container spacing={{ xs: 2, sm: 2.5, md: 2.5 }}>
                  <Grid size={{ xs: 12, sm: 6, md: 6 }}>
                    <Input
                      formik={formik}
                      type='number'
                      name='areOptionStartRange'
                      label='Start Range'
                    />
                  </Grid>
                  <Grid size={{ xs: 12, sm: 6, md: 6 }}>
                    <Input
                      formik={formik}
                      type='number'
                      name='areOptionEndRange'
                      label='End Range'
                    />
                  </Grid>
                </Grid>
              ) : (
                <Input
                  formik={formik}
                  type='number'
                  name='areOptionRange'
                  label='Value'
                />
              )}
            </Box>
          )}
        </Box>
      </Form>
    </Box>
  );
};

export default withRole(AddRule, modulesAccess?.myPlan?.businessRules?.add);
