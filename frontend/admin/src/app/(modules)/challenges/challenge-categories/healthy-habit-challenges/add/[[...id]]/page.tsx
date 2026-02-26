'use client';

// Libraries
import * as Yup from 'yup';
import { useState, useEffect } from 'react';
import { useFormik } from 'formik';
import { useRouter, useParams } from 'next/navigation';
import Typography from '@mui/material/Typography';
import styled from '@emotion/styled';
import Box from '@mui/material/Box';
import Grid from '@mui/material/Grid';
import _map from 'lodash/map';
import _size from 'lodash/size';
import _isEmpty from 'lodash/isEmpty';
import _find from 'lodash/find';
import _get from 'lodash/get';
import _forEach from 'lodash/forEach';
import _filter from 'lodash/filter';

// Common Components
import Tabs from '@/components/Tabs';
import SelectBox from '@/components/SelectBox';
import CheckBoxGroupButtons from '@/components/CheckBox/groupButtons';
import RadioGroupButtons from '@/components/RadioButton/groupButtons';
import Input from '@/components/Input';
import File from '@/components/Input/file';
import UploadedFileView from '@/components/UploadedFileView';
import TextFormatter from '@/components/TextFormatter';
import Button from '@/components/Button';
import FocusError from '@/components/FocusError';
import SingleButton from '@/components/CheckBox/singleButton';
import ChallengesIcon from '@/components/ChallengesIcon';
import { Form, StatusSectionStyled } from '@/styles/common';
import LoadingScreen from '@/components/Loader';
import InputComponent from './inputComponent';
import TextFormatterInputComponent from './textFormatterInputComponent';
import DayInputComponent from './dayInputComponent';
import DayTextFormatterInputComponent from './dayTextFormatterInputComponent';

// Utils
import { modulesAccess } from '@/utils/allowRoles';
import withRole from '@/utils/withRole';
import {
  BUTTON_TYPE,
  BUTTON_VARIANT_TYPE,
  EMPTY_ARRAY,
  EMPTY_STRING,
  UNDEFINED,
  SUPPORTED_IMAGE_EXTENSIONS,
  NULL,
} from '@common/constants/defaults';
import Meta from '@/utils/meta';
import { healthyHabitChallengeAdd } from '@/utils/breadcrumbList';
import { useServerToast, useErrorToast } from '@/utils/serverError';
import {
  challengeIcons,
  healthyHabitList,
  challengeCheckList,
} from '@common/mocks/challenges';
import { getMultipleSelectBoxIds } from '@common/helpers/defaults';
import { useBreadcrumb } from '@/utils/useBreadcrumb';

// Redux
import { useDispatch, useSelector, RootState } from '@/redux/store';
import { setOrganizationsList } from '@/redux/slices/commonSlice';
import { setHealthyHabitListRefetch } from '@/redux/slices/challengesSlice';

// API
import { useApiQueries } from '@/api';

const StyledBox = styled(Box)`
  border: 1px solid var(--color-table-border);
  background-color: var(--color-white);
  border-radius: 6px;
  padding: 15px;
  margin-bottom: 15px;

  .challenge-type-list {
    background-color: var(--color-background-body);
    border-radius: 6px;
    padding: 15px;
    margin-bottom: 15px;

    &:last-child {
      margin-bottom: 0;
    }
  }
`;

const AddHealthyHabitChallenge = () => {
  const params = useParams<{ id: string[] }>();
  const healthyHabitChallengeId = params?.id?.[0]
    ? parseInt(params.id[0])
    : NULL;

  const { getListQuery, getOneQuery, addUpdateQuery } = useApiQueries();

  useBreadcrumb(
    'Challenges',
    healthyHabitChallengeAdd(
      healthyHabitChallengeId
        ? 'Edit Healthy Habit Challenge'
        : 'Add Healthy Habit Challenge'
    )
  );
  const router = useRouter();
  const serverErrorToast = useServerToast();
  const successToast = useErrorToast('success');
  const errorToast = useErrorToast('error');

  const dispatch = useDispatch();
  const { isLoading, organizationsList, tableFilter } = useSelector(
    (state: RootState) => state.commonReducer
  );

  const [activeWeek, setActiveWeek] = useState(0);
  const [activeDay, setActiveDay] = useState(0);

  const [loading, setLoading] = useState(false);
  const [buttonLoading, setButtonLoading] = useState(false);
  const [iconLoading, setIconLoading] = useState(true);
  const [logoLoading, setLogoLoading] = useState(true);
  const [activitiesListLoading, setActivitiesListLoading] = useState(false);
  const [activitiesList, setActivitiesList] = useState(EMPTY_ARRAY);
  const [requirementBased, setRequirementBased] = useState(false);
  const [initialValues] = useState<any>({
    challengeName: EMPTY_STRING,
    challengeDescription: EMPTY_STRING,
    healthyHabit: healthyHabitList[0],
    numberOfWeeks: EMPTY_STRING,
    requiredNumberOfWeeks: EMPTY_STRING,
    requiredNumberOfDays: EMPTY_STRING,
    organizations: EMPTY_ARRAY,
    selectDefaultIcon: challengeIcons[0],
    selectDefaultLogo: challengeIcons[0],
    weeks: EMPTY_ARRAY,
  });

  const getActivityList = async () => {
    setActivitiesListLoading(true);
    try {
      const response: any = await getListQuery('/activity/list', {
        org_id: 0,
        status: 1,
      });
      if (response?.data?.success) {
        setActivitiesList(response?.data?.data);
        return setActivitiesListLoading(false);
      }
      setActivitiesListLoading(false);
      serverErrorToast(response);
    } catch (error) {
      setActivitiesListLoading(false);
      return serverErrorToast(error);
    }
  };

  const setDefaultValue = async () => {
    setLoading(true);
    try {
      const response: any = await getOneQuery('/challenge/challenge/get-one', {
        id: healthyHabitChallengeId,
      });
      if (response?.data?.success) {
        formik.setFieldValue(
          'challengeName',
          response?.data?.data?.challenge_name || EMPTY_STRING
        );
        formik.setFieldValue(
          'challengeDescription',
          response?.data?.data?.challenge_desc || EMPTY_STRING
        );
        formik.setFieldValue(
          'healthyHabit',
          _find(healthyHabitList, {
            id: response?.data?.data?.bio_challenge_type,
          }) || healthyHabitList[0]
        );
        setRequirementBased(
          response?.data?.data?.requirementbased === 1 ? true : false
        );
        formik.setFieldValue(
          'numberOfWeeks',
          response?.data?.data?.weektimeframe || EMPTY_STRING
        );
        formik.setFieldValue(
          'requiredNumberOfWeeks',
          response?.data?.data?.numberofweek || EMPTY_STRING
        );
        formik.setFieldValue(
          'requiredNumberOfDays',
          response?.data?.data?.numberofday || EMPTY_STRING
        );
        formik.setFieldValue(
          'weeks',
          _map(response?.data?.data?.weeks, (item: any) => {
            return {
              id: item?.id,
              tabManual: item?.tabmanual || EMPTY_STRING,
              manual: item?.manual_activity || EMPTY_STRING,
              manualDescription: item?.manual_desc || EMPTY_STRING,
              weekCheckList: [
                {
                  key: 'numeric',
                  name: 'Numeric',
                  isCheck: item?.m_field ? 1 : 0,
                },
                {
                  key: 'short_text',
                  name: 'Short Text',
                  isCheck: item?.m_short ? 1 : 0,
                },
                {
                  key: 'long_text',
                  name: 'Long Text',
                  isCheck: item?.m_long ? 1 : 0,
                },
                {
                  key: 'yesno',
                  name: 'Yes/No',
                  isCheck: item?.m_yesno ? 1 : 0,
                },
                {
                  key: 'check',
                  name: 'Check',
                  isCheck: item?.m_check === '1' ? 1 : 0,
                },
              ],
              numeric:
                _find(challengeCheckList.numeric, { value: item?.m_numeric }) ||
                NULL,
              field: item?.m_field || EMPTY_STRING,
              shortText: item?.m_short || EMPTY_STRING,
              longText: item?.m_long || EMPTY_STRING,
              yesNo:
                _find(challengeCheckList.yesNo, { value: item?.m_yesno }) ||
                NULL,
              image: item?.logofile
                ? {
                    file: NULL,
                    uploadedFileView: `${item?.logofile}?${Date.now()}`,
                  }
                : NULL,
              activity: item?.activity || NULL,
              days: _map(item.days, (dayItem: any) => ({
                id: dayItem?.id,
                manualLink: dayItem?.manuallink || EMPTY_STRING,
                manual: dayItem?.manual_activity || EMPTY_STRING,
                manualDescription: dayItem?.manual_desc || EMPTY_STRING,
                checkList: [
                  {
                    key: 'numeric',
                    name: 'Numeric',
                    isCheck: dayItem?.m_field ? 1 : 0,
                  },
                  {
                    key: 'short_text',
                    name: 'Short Text',
                    isCheck: dayItem?.m_short ? 1 : 0,
                  },
                  {
                    key: 'long_text',
                    name: 'Long Text',
                    isCheck: dayItem?.m_long ? 1 : 0,
                  },
                  {
                    key: 'yesno',
                    name: 'Yes/No',
                    isCheck: dayItem?.m_yesno ? 1 : 0,
                  },
                  {
                    key: 'check',
                    name: 'Check',
                    isCheck: dayItem?.m_check === '1' ? 1 : 0,
                  },
                ],
                numeric:
                  _find(challengeCheckList.numeric, {
                    value: dayItem?.m_numeric,
                  }) || NULL,
                field: dayItem?.m_field || EMPTY_STRING,
                shortText: dayItem?.m_short || EMPTY_STRING,
                longText: dayItem?.m_long || EMPTY_STRING,
                yesNo:
                  _find(challengeCheckList.yesNo, {
                    value: dayItem?.m_yesno,
                  }) || NULL,
                image: dayItem?.logofile
                  ? {
                      file: NULL,
                      uploadedFileView: `${dayItem?.logofile}?${Date.now()}`,
                    }
                  : NULL,
                activity: dayItem?.activity || NULL,
              })),
            };
          })
        );
        if (parseInt(response?.data?.data?.icon)) {
          formik.setFieldValue(
            'selectDefaultIcon',
            _find(challengeIcons, {
              id: parseInt(response?.data?.data?.icon),
            }) || NULL
          );
        } else {
          formik.setFieldValue(
            'selectDefaultIcon',
            response?.data?.data?.icon
              ? {
                  file: NULL,
                  uploadedFileView: `${
                    response?.data?.data?.icon
                  }?${Date.now()}`,
                }
              : NULL
          );
        }
        if (parseInt(response?.data?.data?.logo)) {
          formik.setFieldValue(
            'selectDefaultLogo',
            _find(challengeIcons, {
              id: parseInt(response?.data?.data?.logo),
            }) || NULL
          );
        } else {
          formik.setFieldValue(
            'selectDefaultLogo',
            response?.data?.data?.logo
              ? {
                  file: NULL,
                  uploadedFileView: `${
                    response?.data?.data?.logo
                  }?${Date.now()}`,
                }
              : NULL
          );
        }
        setLoading(false);
        return;
      }
      serverErrorToast(response);
    } catch (error) {
      setLoading(false);
      return serverErrorToast(error);
    }
  };

  useEffect(() => {
    if (healthyHabitChallengeId) setDefaultValue();
  }, []);

  const validationSchema = Yup.object().shape({
    challengeName: Yup.string().required('Challenge name is required.'),
    challengeDescription: Yup.string().required(
      'Challenge description type is required.'
    ),
    numberOfWeeks: Yup.string().when('healthyHabit', (condition, schema) =>
      condition[0]?.id === 'Normal'
        ? schema.required('Number of weeks is required.')
        : schema.notRequired()
    ),
    requiredNumberOfWeeks: Yup.string().when(
      'healthyHabit',
      (condition, schema) =>
        condition[0]?.id === 'Normal' && requirementBased
          ? schema.required('Required number of weeks is required.')
          : schema.notRequired()
    ),
    requiredNumberOfDays: Yup.string().when(
      'healthyHabit',
      (condition, schema) =>
        condition[0]?.id === 'Normal' && requirementBased
          ? schema.required('Required number of days is required.')
          : schema.notRequired()
    ),
    weeks: Yup.array().of(
      Yup.object().shape({
        tabManual: Yup.string().required('Tab title is required.'),
      })
    ),
  });

  const formik = useFormik({
    initialValues,
    validationSchema,
    onSubmit: async (values) => {
      setButtonLoading(true);
      try {
        let data: any = new FormData();
        if (healthyHabitChallengeId) data.append('id', healthyHabitChallengeId);
        data.append('challenge_type', 'H');
        data.append('challenge_name', values?.challengeName);
        data.append('challenge_desc', values?.challengeDescription);
        if (values?.healthyHabit?.id !== 'Normal')
          data.append('bio_challenge_type', values?.healthyHabit?.id);
        if (values?.healthyHabit?.id === 'Normal') {
          data.append('requirementbased', requirementBased ? 1 : 0);
          data.append('weektimeframe', values?.numberOfWeeks);
        }
        if (requirementBased) {
          data.append('numberofweek', values?.requiredNumberOfWeeks);
          data.append('numberofday', values?.requiredNumberOfDays);
        }
        if (getMultipleSelectBoxIds(values?.organizations)) {
          data.append(
            'company_id',
            getMultipleSelectBoxIds(values?.organizations)
          );
        }
        _forEach(values?.weeks, (item: any, weekIndex: any) => {
          if (item.image?.file) {
            data.append(`week[${weekIndex}].logofile`, item.image.file);
          }
          _forEach(item.days, (dayItem: any, dayIndex: any) => {
            if (dayItem.image?.file) {
              data.append(
                `week[${weekIndex}].days[${dayIndex}].logofile`,
                dayItem.image.file
              );
            }
          });
        });
        data.append(
          'weeks',
          JSON.stringify(
            _map(values?.weeks, (item: any) => ({
              id: healthyHabitChallengeId ? item?.id || UNDEFINED : UNDEFINED,
              tabmanual: item.tabManual,
              manual_activity: item.manual,
              manual_desc: item.manualDescription,
              m_numeric: item.weekCheckList[0]?.isCheck
                ? item.numeric?.value
                : EMPTY_STRING,
              m_field: item.weekCheckList[0]?.isCheck
                ? item.field
                : EMPTY_STRING,
              m_short: item.weekCheckList[1]?.isCheck
                ? item.shortText
                : EMPTY_STRING,
              m_long: item.weekCheckList[2]?.isCheck
                ? item.longText
                : EMPTY_STRING,
              m_yesno: item.weekCheckList[3]?.isCheck
                ? item.yesNo?.value
                : EMPTY_STRING,
              m_check: item.weekCheckList[4]?.isCheck,
              activity_id: item.activity?.id || 0,
              days: _map(item.days, (dayItem: any) => ({
                id: healthyHabitChallengeId
                  ? dayItem?.id || UNDEFINED
                  : UNDEFINED,
                manual_activity: dayItem.manual,
                manuallink: dayItem.manualLink,
                manual_desc: dayItem.manualDescription,
                m_numeric: dayItem.checkList[0]?.isCheck
                  ? dayItem.numeric?.value
                  : EMPTY_STRING,
                m_field: dayItem.checkList[0]?.isCheck
                  ? dayItem.field
                  : EMPTY_STRING,
                m_short: dayItem.checkList[1]?.isCheck
                  ? dayItem.shortText
                  : EMPTY_STRING,
                m_long: dayItem.checkList[2]?.isCheck
                  ? dayItem.longText
                  : EMPTY_STRING,
                m_yesno: dayItem.checkList[3]?.isCheck
                  ? dayItem.yesNo?.value
                  : EMPTY_STRING,
                m_check: dayItem.checkList[4]?.isCheck,
                activity_id: dayItem.activity?.id || 0,
              })),
            }))
          )
        );
        if (values?.selectDefaultIcon?.id)
          data.append('icon', values?.selectDefaultIcon?.id);
        if (values?.selectDefaultIcon?.file)
          data.append('icon', values?.selectDefaultIcon?.file);
        if (values?.selectDefaultLogo?.id)
          data.append('logo', values?.selectDefaultLogo?.id);
        if (values?.selectDefaultLogo?.file)
          data.append('logo', values?.selectDefaultLogo?.file);
        const response: any = await addUpdateQuery(
          healthyHabitChallengeId
            ? '/challenge/challenge/update'
            : '/challenge/challenge/create',
          data,
          healthyHabitChallengeId ? 'put' : UNDEFINED
        );
        if (response?.data?.success) {
          successToast(
            healthyHabitChallengeId
              ? 'Healthy habit challenge has been updated successfully.'
              : 'Healthy habit challenge has been created successfully.'
          );
          dispatch(setHealthyHabitListRefetch(true));
          return router.push(
            `/challenges/challenge-categories/healthy-habit-challenges${
              tableFilter?.healthyHabitChallenges || EMPTY_STRING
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

  const addWeek = (listSize: number) => {
    if (!formik?.values?.numberOfWeeks)
      return errorToast('Please enter number of weeks first.');
    handleTabChangeWeek(listSize);
    formik.setFieldValue('weeks', [
      ...formik?.values?.weeks,
      {
        tabManual: EMPTY_STRING,
        manual: EMPTY_STRING,
        manualDescription: EMPTY_STRING,
        weekCheckList: [
          {
            key: 'numeric',
            name: 'Numeric',
            isCheck: 0,
          },
          {
            key: 'short_text',
            name: 'Short Text',
            isCheck: 0,
          },
          {
            key: 'long_text',
            name: 'Long Text',
            isCheck: 0,
          },
          {
            key: 'yesno',
            name: 'Yes/No',
            isCheck: 0,
          },
          {
            key: 'check',
            name: 'Check',
            isCheck: 0,
          },
        ],
        numeric: challengeCheckList.numeric,
        field: EMPTY_STRING,
        shortText: EMPTY_STRING,
        longText: EMPTY_STRING,
        yesNo: NULL,
        activity: NULL,
        image: NULL,
        days: EMPTY_ARRAY,
      },
    ]);
  };

  const handleTabChangeWeek = (value: number) => {
    setActiveWeek(value);
    setActiveDay(0);
  };

  const deleteWeek = (index: number) => {
    if (_size(formik?.values?.weeks) - 1 === activeWeek && activeWeek !== 0) {
      setActiveWeek(activeWeek - 1);
    }
    formik.setFieldValue(
      'weeks',
      _filter(formik?.values?.weeks, (item: any, key: number) => key !== index)
    );
  };

  const addDay = (index: number, listSize: number) => {
    setActiveDay(listSize);
    formik.setFieldValue(`weeks[${index}].days`, [
      ...formik?.values?.weeks[index]?.days,
      {
        manual: EMPTY_STRING,
        manualLink: EMPTY_STRING,
        manualDescription: EMPTY_STRING,
        checkList: [
          {
            key: 'numeric',
            name: 'Numeric',
            isCheck: 0,
          },
          {
            key: 'short_text',
            name: 'Short Text',
            isCheck: 0,
          },
          {
            key: 'long_text',
            name: 'Long Text',
            isCheck: 0,
          },
          {
            key: 'yesno',
            name: 'Yes/No',
            isCheck: 0,
          },
          {
            key: 'check',
            name: 'Check',
            isCheck: 0,
          },
        ],
        numeric: challengeCheckList.numeric,
        field: EMPTY_STRING,
        shortText: EMPTY_STRING,
        longText: EMPTY_STRING,
        yesNo: NULL,
        activity: NULL,
        image: NULL,
      },
    ]);
  };

  const handleTabChangeDay = (value: number) => {
    setActiveDay(value);
  };

  const deleteDay = (index: number, dayIndex: number) => {
    if (
      _size(formik?.values?.weeks[index]?.days) - 1 === activeDay &&
      activeDay !== 0
    ) {
      setActiveDay(activeDay - 1);
    }
    formik.setFieldValue(
      `weeks[${index}].days`,
      _filter(
        formik?.values?.weeks[index]?.days,
        (item: any, key: number) => key !== dayIndex
      )
    );
  };

  if (loading) return <LoadingScreen />;

  return (
    <Box>
      <Meta
        title={
          healthyHabitChallengeId
            ? 'Edit Healthy Habit Challenge'
            : 'Add Healthy Habit Challenge'
        }
        description=''
      />
      <Form onSubmit={formik.handleSubmit} noValidate>
        <FocusError formik={formik} />
        <Grid container alignItems='center' spacing={2} marginBottom={2.5}>
          <Grid size={{ xs: 12, sm: 12, md: 9, lg: 9 }}>
            <Typography variant='h2'>
              {healthyHabitChallengeId ? 'Edit' : 'Add'} Healthy Habit Challenge
            </Typography>
          </Grid>
          <Grid
            size={{ xs: 12, sm: 12, md: 3, lg: 3 }}
            gap={1.3}
            sx={StatusSectionStyled}
          >
            <Button
              type={BUTTON_TYPE.SUBMIT}
              variant={BUTTON_VARIANT_TYPE.CONTAINED}
              text={healthyHabitChallengeId ? 'Update' : 'Create'}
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
                  `/challenges/challenge-categories/healthy-habit-challenges${
                    tableFilter?.healthyHabitChallenges || EMPTY_STRING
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
            name='challengeName'
            label='Challenge Name'
            marginBottom={15}
            required
          />
          <TextFormatter
            formik={formik}
            name='challengeDescription'
            label='Challenge Description'
            marginBottom={2}
            required
          />
          <SelectBox
            list={healthyHabitList}
            formik={formik}
            name='healthyHabit'
            label='Healthy Habit'
            optionKey='title'
            marginBottom={15}
            disabled={healthyHabitChallengeId}
            disableClearable
          />
          {formik?.values?.healthyHabit?.id === 'Normal' && (
            <Box>
              <SingleButton
                title='Requirement based?'
                checked={requirementBased}
                onClick={() => setRequirementBased(!requirementBased)}
                marginBottom={2}
              />
              <Input
                formik={formik}
                type='number'
                name='numberOfWeeks'
                label='Number Of Weeks'
                marginBottom={15}
                required
              />
              {requirementBased && (
                <Box>
                  <Input
                    formik={formik}
                    type='number'
                    name='requiredNumberOfWeeks'
                    label='Required Week For Challenge Completion'
                    marginBottom={15}
                    required
                  />
                  <Input
                    formik={formik}
                    type='number'
                    name='requiredNumberOfDays'
                    label='Required Days For Week Completion'
                    marginBottom={15}
                    required
                  />
                </Box>
              )}
            </Box>
          )}
          {!healthyHabitChallengeId && (
            <SelectBox
              list={organizationsList}
              formik={formik}
              name='organizations'
              label='Invite Organizations'
              placeHolder='-Select Organizations-'
              onDropdownOpen={() =>
                dispatch(setOrganizationsList(getListQuery))
              }
              optionKey='company_name'
              loading={isLoading === 'organizations'}
              marginBottom={15}
              multiple
            />
          )}
          {formik?.values?.healthyHabit?.id === 'Normal' && (
            <StyledBox>
              <Grid
                container
                spacing={2}
                alignItems='center'
                marginBottom={_size(formik?.values?.weeks) > 0 ? 2 : 0}
              >
                <Grid size={{ xs: 12, sm: 12, md: 2, lg: 2 }}>
                  <Button
                    variant={BUTTON_VARIANT_TYPE.CONTAINED}
                    text='Add Week'
                    onClick={() => addWeek(_size(formik?.values?.weeks))}
                    width={106}
                    disabled={
                      parseInt(formik?.values?.numberOfWeeks) ===
                      _size(formik?.values?.weeks)
                    }
                  />
                </Grid>
                <Grid size={{ xs: 12, sm: 12, md: 10, lg: 10 }}>
                  <Tabs
                    list={_map(formik?.values?.weeks, (list, index) => {
                      return `Week ${index + 1}`;
                    })}
                    activeTab={activeWeek}
                    handleTabChange={handleTabChangeWeek}
                  />
                </Grid>
              </Grid>
              {_map(
                formik?.values?.weeks,
                (list: any, index: number) =>
                  activeWeek === index && (
                    <Box key={index} className='challenge-type-list'>
                      <Grid
                        container
                        spacing={{ xs: 2, sm: 2.5, md: 2.5 }}
                        alignItems='center'
                        marginBottom={2}
                      >
                        <Grid size={{ xs: 12, sm: 6, md: 6 }}>
                          <Typography
                            fontSize={18}
                            fontWeight={600}
                            color='var(--color-button-background-alt)'
                          >
                            {`Week ${index + 1}`}
                          </Typography>
                        </Grid>
                        <Grid
                          size={{ xs: 12, sm: 6, md: 6 }}
                          gap={1.3}
                          sx={StatusSectionStyled}
                        >
                          <Button
                            variant={BUTTON_VARIANT_TYPE.CONTAINED}
                            text='Add Day'
                            onClick={() =>
                              addDay(
                                index,
                                _size(formik?.values?.weeks[index].days)
                              )
                            }
                            width={94}
                          />
                          <Button
                            variant={BUTTON_VARIANT_TYPE.CONTAINED}
                            text='Delete'
                            backgroundColor='var(--color-text-error)'
                            borderColor='var(--color-text-error)'
                            onClick={() => deleteWeek(index)}
                            width={75}
                          />
                        </Grid>
                      </Grid>
                      <Grid container spacing={{ xs: 2, sm: 2.5, md: 2.5 }}>
                        <Grid size={{ xs: 12, sm: 6, md: 6 }}>
                          <InputComponent
                            formik={formik}
                            index={index}
                            name={`weeks[${index}].tabManual`}
                            label='Tab Title'
                            fieldKey='tabManual'
                            fieldTouched={
                              !_isEmpty(formik?.touched) &&
                              _get(
                                formik?.touched?.weeks,
                                `[${index}].tabManual`
                              )
                            }
                            fieldError={
                              !_isEmpty(formik?.errors) &&
                              _get(
                                formik?.errors?.weeks,
                                `[${index}].tabManual`
                              )
                            }
                            required
                            marginBottom={15}
                          />
                        </Grid>
                        <Grid size={{ xs: 12, sm: 6, md: 6 }}>
                          <InputComponent
                            formik={formik}
                            index={index}
                            name={`weeks[${index}].manual`}
                            label='Manual'
                            fieldKey='manual'
                            fieldTouched={
                              !_isEmpty(formik?.touched) &&
                              _get(formik?.touched?.weeks, `[${index}].manual`)
                            }
                            fieldError={
                              !_isEmpty(formik?.errors) &&
                              _get(formik?.errors?.weeks, `[${index}].manual`)
                            }
                            marginBottom={15}
                          />
                        </Grid>
                      </Grid>
                      <TextFormatterInputComponent
                        formik={formik}
                        index={index}
                        name={`weeks[${index}].manualDescription`}
                        label='Manual Description'
                        fieldKey='manualDescription'
                        marginBottom={2}
                      />
                      <CheckBoxGroupButtons
                        list={formik?.values?.weeks[index]?.weekCheckList}
                        onClick={(newList: any) =>
                          formik.setFieldValue(
                            `weeks[${index}].weekCheckList`,
                            newList
                          )
                        }
                        marginBottom={2}
                        flexDirection
                      />
                      {formik?.values?.weeks[index]?.weekCheckList[0]
                        ?.isCheck === 1 && (
                        <Box>
                          <RadioGroupButtons
                            list={challengeCheckList?.numeric}
                            checked={formik?.values?.weeks[index]?.numeric}
                            onClick={(value: any) =>
                              formik.setFieldValue(
                                `weeks[${index}].numeric`,
                                value
                              )
                            }
                            marginBottom={2}
                          />
                          <InputComponent
                            formik={formik}
                            index={index}
                            name={`weeks[${index}].field`}
                            label='Field'
                            fieldKey='field'
                            marginBottom={15}
                          />
                        </Box>
                      )}
                      {formik?.values?.weeks[index]?.weekCheckList[1]
                        ?.isCheck === 1 && (
                        <InputComponent
                          formik={formik}
                          index={index}
                          name={`weeks[${index}].shortText`}
                          label='Short Text'
                          fieldKey='shortText'
                          marginBottom={15}
                        />
                      )}
                      {formik?.values?.weeks[index]?.weekCheckList[2]
                        ?.isCheck === 1 && (
                        <InputComponent
                          formik={formik}
                          index={index}
                          name={`weeks[${index}].longText`}
                          type='textarea'
                          label='Long Text'
                          fieldKey='longText'
                          marginBottom={15}
                        />
                      )}
                      {formik?.values?.weeks[index]?.weekCheckList[3]
                        ?.isCheck === 1 && (
                        <RadioGroupButtons
                          list={challengeCheckList?.yesNo}
                          checked={formik?.values?.weeks[index]?.yesNo}
                          onClick={(value: any) =>
                            formik.setFieldValue(`weeks[${index}].yesNo`, value)
                          }
                          marginBottom={2}
                        />
                      )}
                      <Typography
                        className='text-decoration'
                        fontSize={12}
                        marginBottom={2}
                      >
                        OR
                      </Typography>
                      <SelectBox
                        list={activitiesList}
                        formik={formik}
                        name={`weeks[${index}].activity`}
                        value={formik?.values?.weeks[index]?.activity}
                        label='Select Activity'
                        placeHolder='-Select Activity-'
                        onDropdownOpen={getActivityList}
                        optionKey='activity_name'
                        loading={activitiesListLoading}
                        fieldTouched={
                          !_isEmpty(formik?.touched) &&
                          _get(formik?.touched?.weeks, `[${index}].activity`)
                        }
                        fieldError={
                          !_isEmpty(formik?.errors) &&
                          _get(formik?.errors?.weeks, `[${index}].activity`)
                        }
                        marginBottom={15}
                      />
                      <File
                        formik={formik}
                        name={`weeks[${index}].image`}
                        value={formik?.values?.weeks[index]?.image}
                        acceptFile={SUPPORTED_IMAGE_EXTENSIONS}
                        message='(Maximum file size: 2 MB :: Type : JPG, PNG, or JPEG only)'
                        fileSize={2}
                        fieldTouched={
                          !_isEmpty(formik?.touched) &&
                          _get(formik?.errors?.weeks, `[${index}].image`)
                        }
                        fieldError={
                          !_isEmpty(formik?.errors) &&
                          _get(formik?.errors?.weeks, `[${index}].image`)
                        }
                      />
                      <UploadedFileView
                        show={
                          formik?.values?.weeks[index]?.image?.fileView ||
                          formik?.values?.weeks[index]?.image?.uploadedFileView
                        }
                        src={
                          formik?.values?.weeks[index]?.image?.fileView ||
                          formik?.values?.weeks[index]?.image?.uploadedFileView
                        }
                        alt='Challenge Logo'
                        loading={logoLoading}
                        setLoading={setLogoLoading}
                        onClick={() =>
                          formik.setFieldValue(`weeks[${index}].image`, NULL)
                        }
                        marginTop={15}
                      />
                      <Box
                        marginLeft={3}
                        marginTop={
                          _size(formik?.values?.weeks[index].days) > 0 ? 2 : 0
                        }
                      >
                        {_size(formik?.values?.weeks[index].days) > 0 && (
                          <Tabs
                            list={_map(
                              formik?.values?.weeks[index].days,
                              (list, index) => {
                                return `Day ${index + 1}`;
                              }
                            )}
                            activeTab={activeDay}
                            handleTabChange={handleTabChangeDay}
                          />
                        )}
                        {_map(
                          formik?.values?.weeks[index].days,
                          (item: any, key: number) =>
                            activeDay === key && (
                              <Box key={key}>
                                <Grid
                                  container
                                  spacing={{ xs: 2, sm: 2.5, md: 2.5 }}
                                  alignItems='center'
                                  paddingTop={2}
                                  marginBottom={2}
                                >
                                  <Grid size={{ xs: 12, sm: 6, md: 6 }}>
                                    <Typography
                                      fontSize={18}
                                      fontWeight={600}
                                      color='var(--color-button-background-alt)'
                                    >
                                      {`Day ${key + 1}`}
                                    </Typography>
                                  </Grid>
                                  <Grid
                                    size={{ xs: 12, sm: 6, md: 6 }}
                                    display='flex'
                                    justifyContent='flex-end'
                                  >
                                    <Button
                                      variant={BUTTON_VARIANT_TYPE.CONTAINED}
                                      text='Delete'
                                      backgroundColor='var(--color-text-error)'
                                      borderColor='var(--color-text-error)'
                                      onClick={() => deleteDay(index, key)}
                                      width={75}
                                    />
                                  </Grid>
                                </Grid>
                                <Grid
                                  container
                                  spacing={{ xs: 2, sm: 2.5, md: 2.5 }}
                                >
                                  <Grid size={{ xs: 12, sm: 6, md: 6 }}>
                                    <DayInputComponent
                                      formik={formik}
                                      index={index}
                                      name={`weeks[${index}].days[${key}].manual`}
                                      label='Manual'
                                      fieldKey='manual'
                                      dayIndex={key}
                                      fieldTouched={
                                        !_isEmpty(formik?.touched) &&
                                        _get(
                                          formik?.touched?.weeks,
                                          `[${index}].days[${key}].manual`
                                        )
                                      }
                                      fieldError={
                                        !_isEmpty(formik?.errors) &&
                                        _get(
                                          formik?.errors?.weeks,
                                          `[${index}].days[${key}].manual`
                                        )
                                      }
                                      marginBottom={15}
                                    />
                                  </Grid>
                                  <Grid size={{ xs: 12, sm: 6, md: 6 }}>
                                    <DayInputComponent
                                      formik={formik}
                                      index={index}
                                      name={`weeks[${index}].days[${key}].manualLink`}
                                      label='Manual Link'
                                      fieldKey='manualLink'
                                      dayIndex={key}
                                      fieldTouched={
                                        !_isEmpty(formik?.touched) &&
                                        _get(
                                          formik?.touched?.weeks,
                                          `[${index}].days[${key}].manualLink`
                                        )
                                      }
                                      fieldError={
                                        !_isEmpty(formik?.errors) &&
                                        _get(
                                          formik?.errors?.weeks,
                                          `[${index}].days[${key}].manualLink`
                                        )
                                      }
                                      marginBottom={15}
                                      link
                                    />
                                  </Grid>
                                </Grid>
                                <DayTextFormatterInputComponent
                                  formik={formik}
                                  index={index}
                                  name={`weeks[${index}].days[${key}].manualDescription`}
                                  label='Manual Description'
                                  fieldKey='manualDescription'
                                  dayIndex={key}
                                  marginBottom={2}
                                />
                                <CheckBoxGroupButtons
                                  list={
                                    formik?.values?.weeks[index]?.days[key]
                                      ?.checkList
                                  }
                                  onClick={(newList: any) =>
                                    formik.setFieldValue(
                                      `weeks[${index}].days[${key}].checkList`,
                                      newList
                                    )
                                  }
                                  marginBottom={2}
                                  flexDirection
                                />
                                {formik?.values?.weeks[index]?.days[key]
                                  ?.checkList[0]?.isCheck === 1 && (
                                  <Box>
                                    <RadioGroupButtons
                                      list={challengeCheckList?.numeric}
                                      checked={
                                        formik?.values?.weeks[index]?.days[key]
                                          ?.numeric
                                      }
                                      onClick={(value: any) =>
                                        formik.setFieldValue(
                                          `weeks[${index}].days[${key}].numeric`,
                                          value
                                        )
                                      }
                                      marginBottom={2}
                                    />
                                    <DayInputComponent
                                      formik={formik}
                                      index={index}
                                      name={`weeks[${index}].days[${key}].field`}
                                      label='Field'
                                      fieldKey='field'
                                      dayIndex={key}
                                      marginBottom={15}
                                    />
                                  </Box>
                                )}
                                {formik?.values?.weeks[index]?.days[key]
                                  ?.checkList[1]?.isCheck === 1 && (
                                  <DayInputComponent
                                    formik={formik}
                                    index={index}
                                    name={`weeks[${index}].days[${key}].shortText`}
                                    label='Short Text'
                                    fieldKey='shortText'
                                    dayIndex={key}
                                    marginBottom={15}
                                  />
                                )}
                                {formik?.values?.weeks[index]?.days[key]
                                  ?.checkList[2]?.isCheck === 1 && (
                                  <DayInputComponent
                                    formik={formik}
                                    index={index}
                                    name={`weeks[${index}].days[${key}].longText`}
                                    type='textarea'
                                    label='Long Text'
                                    fieldKey='longText'
                                    dayIndex={key}
                                    marginBottom={15}
                                  />
                                )}
                                {formik?.values?.weeks[index]?.days[key]
                                  ?.checkList[3]?.isCheck === 1 && (
                                  <RadioGroupButtons
                                    list={challengeCheckList?.yesNo}
                                    checked={
                                      formik?.values?.weeks[index]?.days[key]
                                        ?.yesNo
                                    }
                                    onClick={(value: any) =>
                                      formik.setFieldValue(
                                        `weeks[${index}].days[${key}].yesNo`,
                                        value
                                      )
                                    }
                                    marginBottom={2}
                                  />
                                )}
                                <Typography
                                  className='text-decoration'
                                  fontSize={12}
                                  marginBottom={2}
                                >
                                  OR
                                </Typography>
                                <SelectBox
                                  list={activitiesList}
                                  formik={formik}
                                  name={`weeks[${index}].days[${key}].activity`}
                                  value={
                                    formik?.values?.weeks[index]?.days[key]
                                      ?.activity
                                  }
                                  label='Select Activity'
                                  placeHolder='-Select Activity-'
                                  optionKey='activity_name'
                                  loading={activitiesListLoading}
                                  fieldTouched={
                                    !_isEmpty(formik?.touched) &&
                                    _get(
                                      formik?.touched?.weeks,
                                      `[${index}].days[${key}].activity`
                                    )
                                  }
                                  fieldError={
                                    !_isEmpty(formik?.errors) &&
                                    _get(
                                      formik?.errors?.weeks,
                                      `[${index}].days[${key}].activity`
                                    )
                                  }
                                  marginBottom={15}
                                />
                                <File
                                  formik={formik}
                                  name={`weeks[${index}].days[${key}].image`}
                                  value={
                                    formik?.values?.weeks[index]?.days[key]
                                      ?.image
                                  }
                                  acceptFile={SUPPORTED_IMAGE_EXTENSIONS}
                                  message='(Maximum file size: 2 MB :: Type : JPG, PNG, or JPEG only)'
                                  fileSize={2}
                                  fieldTouched={
                                    !_isEmpty(formik?.touched) &&
                                    _get(
                                      formik?.errors?.weeks,
                                      `[${index}].days[${key}].image`
                                    )
                                  }
                                  fieldError={
                                    !_isEmpty(formik?.errors) &&
                                    _get(
                                      formik?.errors?.weeks,
                                      `[${index}].days[${key}].image`
                                    )
                                  }
                                />
                                <UploadedFileView
                                  show={
                                    formik?.values?.weeks[index]?.days[key]
                                      ?.image?.fileView ||
                                    formik?.values?.weeks[index]?.days[key]
                                      ?.image?.uploadedFileView
                                  }
                                  src={
                                    formik?.values?.weeks[index]?.days[key]
                                      ?.image?.fileView ||
                                    formik?.values?.weeks[index]?.days[key]
                                      ?.image?.uploadedFileView
                                  }
                                  alt='Challenge Logo'
                                  loading={logoLoading}
                                  setLoading={setLogoLoading}
                                  onClick={() =>
                                    formik.setFieldValue(
                                      `weeks[${index}].days[${key}].image`,
                                      NULL
                                    )
                                  }
                                  marginTop={15}
                                />
                              </Box>
                            )
                        )}
                      </Box>
                    </Box>
                  )
              )}
            </StyledBox>
          )}
          <Typography marginBottom={1.125}>Select A Default Icon</Typography>
          <Grid container alignItems='center' spacing={2.5} marginBottom={3}>
            <Grid size={{ xs: 12, sm: 12, md: 5.5, lg: 5.5 }}>
              <ChallengesIcon
                iconId={formik?.values?.selectDefaultIcon?.id}
                onClick={(list: any) =>
                  formik.setFieldValue('selectDefaultIcon', list)
                }
              />
            </Grid>
            <Grid size={{ xs: 12, sm: 12, md: 1, lg: 1 }}>
              <Typography
                className='text-decoration'
                fontSize={12}
                textAlign='center'
              >
                OR
              </Typography>
            </Grid>
            <Grid size={{ xs: 12, sm: 12, md: 5.5, lg: 5.5 }}>
              <File
                formik={formik}
                name='selectDefaultIcon'
                acceptFile={SUPPORTED_IMAGE_EXTENSIONS}
                message='(Maximum file size: 2 MB :: Type : JPG, PNG, or JPEG only)'
                fileSize={2}
              />
              <UploadedFileView
                show={
                  formik?.values?.selectDefaultIcon?.fileView ||
                  formik?.values?.selectDefaultIcon?.uploadedFileView
                }
                src={
                  formik?.values?.selectDefaultIcon?.fileView ||
                  formik?.values?.selectDefaultIcon?.uploadedFileView
                }
                alt='Challenge Icon'
                loading={iconLoading}
                setLoading={setIconLoading}
                onClick={() =>
                  formik.setFieldValue('selectDefaultIcon', challengeIcons[0])
                }
                marginTop={15}
              />
            </Grid>
          </Grid>
          <Typography marginBottom={1.125}>Select A Default Logo</Typography>
          <Grid container alignItems='center' spacing={2.5}>
            <Grid size={{ xs: 12, sm: 12, md: 5.5, lg: 5.5 }}>
              <ChallengesIcon
                iconId={formik?.values?.selectDefaultLogo?.id}
                onClick={(list: any) =>
                  formik.setFieldValue('selectDefaultLogo', list)
                }
              />
            </Grid>
            <Grid size={{ xs: 12, sm: 12, md: 1, lg: 1 }}>
              <Typography
                className='text-decoration'
                fontSize={12}
                textAlign='center'
              >
                OR
              </Typography>
            </Grid>
            <Grid size={{ xs: 12, sm: 12, md: 5.5, lg: 5.5 }}>
              <File
                formik={formik}
                name='selectDefaultLogo'
                acceptFile={SUPPORTED_IMAGE_EXTENSIONS}
                message='(Maximum file size: 2 MB :: Type : JPG, PNG, or JPEG only)'
                fileSize={2}
              />
              <UploadedFileView
                show={
                  formik?.values?.selectDefaultLogo?.fileView ||
                  formik?.values?.selectDefaultLogo?.uploadedFileView
                }
                src={
                  formik?.values?.selectDefaultLogo?.fileView ||
                  formik?.values?.selectDefaultLogo?.uploadedFileView
                }
                alt='Challenge Logo'
                loading={logoLoading}
                setLoading={setLogoLoading}
                onClick={() =>
                  formik.setFieldValue('selectDefaultLogo', challengeIcons[0])
                }
                marginTop={15}
              />
            </Grid>
          </Grid>
        </Box>
      </Form>
    </Box>
  );
};

export default withRole(
  AddHealthyHabitChallenge,
  modulesAccess?.challenges?.challengeCategories?.healthyHabitChallenges?.add
);
