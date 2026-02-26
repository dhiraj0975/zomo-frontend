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
import _filter from 'lodash/filter';
import _includes from 'lodash/includes';

// Common Components
import Tabs from '@/components/Tabs';
import SelectBox from '@/components/SelectBox';
import Input from '@/components/Input';
import File from '@/components/Input/file';
import UploadedFileView from '@/components/UploadedFileView';
import TextFormatter from '@/components/TextFormatter';
import Button from '@/components/Button';
import FocusError from '@/components/FocusError';
import ChallengesIcon from '@/components/ChallengesIcon';
import { Form, StatusSectionStyled } from '@/styles/common';
import LoadingScreen from '@/components/Loader';
import OlympicsWeekInput from './olympicsWeekInputComponent';
import OlympicsDayInput from './olympicsDayInputComponent';
import FitnessInputComponent from './fitnessInputComponent';
import FitnessTextFormatterInputComponent from './fitnessTextFormatterInputComponent';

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
  ACTIVITY_CHALLENGES_TYPE,
  NULL,
} from '@common/constants/defaults';
import Meta from '@/utils/meta';
import { activityChallengeAdd } from '@/utils/breadcrumbList';
import { useServerToast, useErrorToast } from '@/utils/serverError';
import {
  challengeIcons,
  activityChallengeTypeList,
} from '@common/mocks/challenges';
import { getMultipleSelectBoxIds } from '@common/helpers/defaults';
import { useBreadcrumb } from '@/utils/useBreadcrumb';

// Redux
import { useDispatch, useSelector, RootState } from '@/redux/store';
import { setOrganizationsList } from '@/redux/slices/commonSlice';
import { setActivitiesListRefetch } from '@/redux/slices/challengesSlice';

// API
import { useApiQueries } from '@/api';

const activityTypeList = [
  { id: 'Most Steps Wins', title: 'Most Steps Wins' },
  { id: 'Daily Goal', title: 'Daily Goal' },
];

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

const AddActivityChallenge = () => {
  const params = useParams<{ id: string[] }>();
  const activityChallengeId = params?.id?.[0] ? parseInt(params.id[0]) : NULL;

  const { getOneQuery, addUpdateQuery, getListQuery } = useApiQueries();

  useBreadcrumb(
    'Challenges',
    activityChallengeAdd(
      activityChallengeId ? 'Edit Activity Challenge' : 'Add Activity Challenge'
    )
  );
  const router = useRouter();
  const serverErrorToast = useServerToast();
  const successToast = useErrorToast('success');

  const dispatch = useDispatch();
  const { isLoading, organizationsList, tableFilter } = useSelector(
    (state: RootState) => state.commonReducer
  );

  const [activeOlympicsChallengeTypeWeek, setActiveOlympicsChallengeTypeWeek] =
    useState(0);
  const [activeOlympicsChallengeTypeDay, setActiveOlympicsChallengeTypeDay] =
    useState(0);
  const [activeFitnessChallengeType, setActiveFitnessChallengeType] =
    useState(0);

  const [loading, setLoading] = useState(false);
  const [buttonLoading, setButtonLoading] = useState(false);
  const [iconLoading, setIconLoading] = useState(true);
  const [logoLoading, setLogoLoading] = useState(true);
  const [activitiesListLoading, setActivitiesListLoading] = useState(false);
  const [activitiesList, setActivitiesList] = useState(EMPTY_ARRAY);
  const [initialValues] = useState<any>({
    challengeName: EMPTY_STRING,
    challengeDescription: EMPTY_STRING,
    organizations: EMPTY_ARRAY,
    activityType: NULL,
    numberOfStep: EMPTY_STRING,
    suggestion: EMPTY_STRING,
    challengeType: NULL,
    selectDefaultIcon: challengeIcons[0],
    selectDefaultLogo: challengeIcons[0],
    olympicsChallengeType: EMPTY_ARRAY,
    fitnessChallengeType: EMPTY_ARRAY,
  });

  const getActivityList = async () => {
    setActivitiesListLoading(true);
    try {
      const response: any = await getListQuery(
        '/challenge/challenge-activity/list',
        {
          status: 1,
        }
      );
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
        id: activityChallengeId,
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
          'activityType',
          _find(activityTypeList, {
            id: response?.data?.data?.stepactivity_type,
          }) || NULL
        );
        formik.setFieldValue(
          'numberOfStep',
          response?.data?.data?.numberofsteps || EMPTY_STRING
        );
        formik.setFieldValue(
          'suggestion',
          response?.data?.data?.activity_desc || EMPTY_STRING
        );
        formik.setFieldValue(
          'challengeType',
          _find(activityChallengeTypeList, {
            id: response?.data?.data?.bio_challenge_type,
          }) || NULL
        );
        formik.setFieldValue(
          'olympicsChallengeType',
          _map(response?.data?.data?.weeks, (item: any) => {
            return {
              id: item?.id,
              activityType: item?.activity || NULL,
              numberOfMinute: item?.m_numeric || EMPTY_STRING,
              days: _map(item?.days, (dayItem: any) => {
                return {
                  id: dayItem?.id,
                  activityType: dayItem?.activity || NULL,
                  numberOfMinute: dayItem?.m_numeric || EMPTY_STRING,
                };
              }),
            };
          })
        );
        formik.setFieldValue(
          'fitnessChallengeType',
          _map(response?.data?.data?.fitness, (item: any) => {
            return {
              id: item?.id,
              alphabet: item?.alphabet || EMPTY_STRING,
              activityName: item?.activity_name || EMPTY_STRING,
              suggestion: item?.suggestion || EMPTY_STRING,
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
    getActivityList();
    if (activityChallengeId) setDefaultValue();
  }, []);

  const validationSchema = Yup.object().shape({
    challengeName: Yup.string().required('Challenge name is required.'),
    challengeDescription: Yup.string().required(
      'Challenge description type is required.'
    ),
    olympicsChallengeType: Yup.array().when(
      'challengeType',
      (condition, schema) =>
        condition[0]?.id === ACTIVITY_CHALLENGES_TYPE.OLYMPICS
          ? Yup.array().of(
              Yup.object().shape({
                activityType: Yup.object().required(
                  'Activity type is required.'
                ),
                numberOfMinute: Yup.string().required(
                  'Number of minute is required.'
                ),
                days: Yup.array().of(
                  Yup.object().shape({
                    activityType: Yup.object().required(
                      'Activity type is required.'
                    ),
                    numberOfMinute: Yup.string().required(
                      'Number of minute is required.'
                    ),
                  })
                ),
              })
            )
          : schema.notRequired()
    ),
    fitnessChallengeType: Yup.array().when(
      'challengeType',
      (condition, schema) =>
        condition[0]?.id === ACTIVITY_CHALLENGES_TYPE.FITNESS
          ? Yup.array().of(
              Yup.object().shape({
                alphabet: Yup.string().required('Alphabet is required.'),
                activityName: Yup.string().required(
                  'Activity name is required.'
                ),
              })
            )
          : schema.notRequired()
    ),
  });

  const formik: any = useFormik({
    initialValues,
    validationSchema,
    onSubmit: async (values) => {
      setButtonLoading(true);
      try {
        let data: any = new FormData();
        if (activityChallengeId) data.append('id', activityChallengeId);
        data.append('challenge_type', 'A');
        data.append('challenge_name', values?.challengeName);
        data.append('challenge_desc', values?.challengeDescription);
        if (getMultipleSelectBoxIds(values?.organizations)) {
          data.append(
            'company_id',
            getMultipleSelectBoxIds(values?.organizations)
          );
        }
        data.append(
          'stepactivity_type',
          values?.activityType?.id || EMPTY_STRING
        );
        data.append('numberofsteps', values?.numberOfStep);
        data.append('activity_desc', values?.suggestion);
        data.append('activity_id', values?.challengeType?.activityId || 11);
        if (values?.challengeType?.id)
          data.append('bio_challenge_type', values?.challengeType?.id);
        if (values?.challengeType?.id === ACTIVITY_CHALLENGES_TYPE.OLYMPICS) {
          data.append('weektimeframe', _size(values?.olympicsChallengeType));
          data.append(
            'weeks',
            JSON.stringify(
              _map(values?.olympicsChallengeType, (item: any) => ({
                id: activityChallengeId ? item?.id || UNDEFINED : UNDEFINED,
                activity_id: item.activityType?.id,
                m_numeric: item.numberOfMinute,
                days: _map(item.days, (dayItem: any) => ({
                  id: activityChallengeId
                    ? dayItem?.id || UNDEFINED
                    : UNDEFINED,
                  activity_id: dayItem.activityType?.id,
                  m_numeric: dayItem.numberOfMinute,
                })),
              }))
            )
          );
        }
        if (values?.challengeType?.id === ACTIVITY_CHALLENGES_TYPE.FITNESS) {
          data.append(
            'fitness',
            JSON.stringify(
              _map(values?.fitnessChallengeType, (item: any) => ({
                id: activityChallengeId ? item?.id || UNDEFINED : UNDEFINED,
                alphabet: item.alphabet,
                activity_name: item.activityName,
                suggestion: item.suggestion,
              }))
            )
          );
        }
        if (values?.selectDefaultIcon?.id)
          data.append('icon', values?.selectDefaultIcon?.id);
        if (values?.selectDefaultIcon?.file)
          data.append('icon', values?.selectDefaultIcon?.file);
        if (values?.selectDefaultLogo?.id)
          data.append('logo', values?.selectDefaultLogo?.id);
        if (values?.selectDefaultLogo?.file)
          data.append('logo', values?.selectDefaultLogo?.file);
        const response: any = await addUpdateQuery(
          activityChallengeId
            ? '/challenge/challenge/update'
            : '/challenge/challenge/create',
          data,
          activityChallengeId ? 'put' : UNDEFINED
        );
        if (response?.data?.success) {
          successToast(
            activityChallengeId
              ? 'Activity challenge has been updated successfully.'
              : 'Activity challenge has been created successfully.'
          );
          dispatch(setActivitiesListRefetch(true));
          return router.push(
            `/challenges/challenge-categories/activity-challenges${
              tableFilter?.activityChallenges || EMPTY_STRING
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

  const addOlympicsChallengeTypeWeek = (listSize: number) => {
    handleTabChangeOlympicsChallengeTypeWeek(listSize);
    formik.setFieldValue('olympicsChallengeType', [
      ...formik?.values?.olympicsChallengeType,
      {
        activityType: NULL,
        numberOfMinute: EMPTY_STRING,
        days: EMPTY_ARRAY,
      },
    ]);
  };

  const handleTabChangeOlympicsChallengeTypeWeek = (value: number) => {
    setActiveOlympicsChallengeTypeWeek(value);
    setActiveOlympicsChallengeTypeDay(0);
  };

  const deleteOlympicsChallengeTypeWeek = (index: number) => {
    if (
      _size(formik?.values?.olympicsChallengeType) - 1 ===
        activeOlympicsChallengeTypeWeek &&
      activeOlympicsChallengeTypeWeek !== 0
    ) {
      setActiveOlympicsChallengeTypeWeek(activeOlympicsChallengeTypeWeek - 1);
    }
    formik.setFieldValue(
      'olympicsChallengeType',
      _filter(
        formik?.values?.olympicsChallengeType,
        (item: any, key: number) => key !== index
      )
    );
  };

  const addOlympicsChallengeTypeDay = (index: number, listSize: number) => {
    handleTabChangeOlympicsChallengeTypeDay(listSize);
    formik.setFieldValue(`olympicsChallengeType[${index}].days`, [
      ...formik?.values?.olympicsChallengeType[index]?.days,
      {
        activityType: NULL,
        numberOfMinute: EMPTY_STRING,
      },
    ]);
  };

  const handleTabChangeOlympicsChallengeTypeDay = (value: number) => {
    setActiveOlympicsChallengeTypeDay(value);
  };

  const deleteOlympicsChallengeTypeDay = (index: number, dayIndex: number) => {
    if (
      _size(formik?.values?.olympicsChallengeType[index]?.days) - 1 ===
        activeOlympicsChallengeTypeDay &&
      activeOlympicsChallengeTypeDay !== 0
    ) {
      setActiveOlympicsChallengeTypeDay(activeOlympicsChallengeTypeDay - 1);
    }
    formik.setFieldValue(
      `olympicsChallengeType[${index}].days`,
      _filter(
        formik?.values?.olympicsChallengeType[index]?.days,
        (item: any, key: number) => key !== dayIndex
      )
    );
  };

  const addFitnessChallengeType = (listSize: number) => {
    handleTabChangeFitnessChallengeType(listSize);
    formik.setFieldValue('fitnessChallengeType', [
      ...formik?.values?.fitnessChallengeType,
      {
        alphabet: EMPTY_STRING,
        activityName: EMPTY_STRING,
        suggestion: EMPTY_STRING,
      },
    ]);
  };

  const handleTabChangeFitnessChallengeType = (value: number) => {
    setActiveFitnessChallengeType(value);
  };

  const deleteFitnessChallengeType = (index: number) => {
    if (
      _size(formik?.values?.fitnessChallengeType) - 1 ===
        activeFitnessChallengeType &&
      activeFitnessChallengeType !== 0
    ) {
      setActiveFitnessChallengeType(activeFitnessChallengeType - 1);
    }
    formik.setFieldValue(
      'fitnessChallengeType',
      _filter(
        formik?.values?.fitnessChallengeType,
        (item: any, key: number) => key !== index
      )
    );
  };

  if (loading) return <LoadingScreen />;

  return (
    <Box>
      <Meta
        title={
          activityChallengeId
            ? 'Edit Activity Challenge'
            : 'Add Activity Challenge'
        }
        description=''
      />
      <Form onSubmit={formik.handleSubmit} noValidate>
        <FocusError formik={formik} />
        <Grid container alignItems='center' spacing={2} marginBottom={2.5}>
          <Grid size={{ xs: 12, sm: 12, md: 9, lg: 9 }}>
            <Typography variant='h2'>
              {activityChallengeId ? 'Edit' : 'Add'} Activity Challenge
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
              text={activityChallengeId ? 'Update' : 'Create'}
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
                  `/challenges/challenge-categories/activity-challenges${
                    tableFilter?.activityChallenges || EMPTY_STRING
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
          {!activityChallengeId && (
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
          <SelectBox
            list={activityChallengeTypeList}
            formik={formik}
            name='challengeType'
            label='Select Challenge Type'
            placeHolder='-Select Challenge Type-'
            optionKey='title'
            disabled={activityChallengeId}
            marginBottom={15}
          />
          {(_includes(
            [
              ACTIVITY_CHALLENGES_TYPE.FOOTBALL_STEP,
              ACTIVITY_CHALLENGES_TYPE.TREK_STEP,
              ACTIVITY_CHALLENGES_TYPE.MOVE_MORE,
              ACTIVITY_CHALLENGES_TYPE.RELAY_RACE,
              ACTIVITY_CHALLENGES_TYPE.MILE_LAYOUT,
              ACTIVITY_CHALLENGES_TYPE.RANDOM_ACTS_OF_KINDNESS,
            ],
            formik?.values?.challengeType?.id
          ) ||
            !formik?.values?.challengeType) && (
            <SelectBox
              list={activityTypeList}
              formik={formik}
              name='activityType'
              label='Select Activity Type'
              placeHolder='-Select Activity Type-'
              optionKey='title'
              marginBottom={15}
            />
          )}
          {(_includes(
            [
              ACTIVITY_CHALLENGES_TYPE.FOOTBALL_STEP,
              ACTIVITY_CHALLENGES_TYPE.TREK_STEP,
              ACTIVITY_CHALLENGES_TYPE.HYDRATE,
              ACTIVITY_CHALLENGES_TYPE.MOVE_MORE,
              ACTIVITY_CHALLENGES_TYPE.RELAY_RACE,
              ACTIVITY_CHALLENGES_TYPE.MILE_LAYOUT,
              ACTIVITY_CHALLENGES_TYPE.SLEEP_TRACKING,
              ACTIVITY_CHALLENGES_TYPE.RANDOM_ACTS_OF_KINDNESS,
            ],
            formik?.values?.challengeType?.id
          ) ||
            !formik?.values?.challengeType) && (
            <Input
              formik={formik}
              type='number'
              name='numberOfStep'
              label={
                formik?.values?.challengeType?.id ===
                  ACTIVITY_CHALLENGES_TYPE.HYDRATE ||
                formik?.values?.challengeType?.id ===
                  ACTIVITY_CHALLENGES_TYPE.SLEEP_TRACKING
                  ? 'Select Time Frame For Completing The Activity'
                  : 'Number Of Step'
              }
              marginBottom={15}
            />
          )}
          {(_includes(
            [
              ACTIVITY_CHALLENGES_TYPE.FOOTBALL_STEP,
              ACTIVITY_CHALLENGES_TYPE.TREK_STEP,
              ACTIVITY_CHALLENGES_TYPE.HYDRATE,
              ACTIVITY_CHALLENGES_TYPE.MOVE_MORE,
              ACTIVITY_CHALLENGES_TYPE.RELAY_RACE,
              ACTIVITY_CHALLENGES_TYPE.MILE_LAYOUT,
              ACTIVITY_CHALLENGES_TYPE.SLEEP_TRACKING,
              ACTIVITY_CHALLENGES_TYPE.RANDOM_ACTS_OF_KINDNESS,
            ],
            formik?.values?.challengeType?.id
          ) ||
            !formik?.values?.challengeType) && (
            <TextFormatter
              formik={formik}
              name='suggestion'
              label='Activity Description'
              marginBottom={2}
            />
          )}
          {formik?.values?.challengeType?.id ===
            ACTIVITY_CHALLENGES_TYPE.OLYMPICS && (
            <StyledBox>
              <Grid
                container
                spacing={2}
                alignItems='center'
                marginBottom={
                  _size(formik?.values?.olympicsChallengeType) > 0 ? 2 : 0
                }
              >
                <Grid size={{ xs: 12, sm: 12, md: 2, lg: 2 }}>
                  <Button
                    variant={BUTTON_VARIANT_TYPE.CONTAINED}
                    text='Add Week'
                    onClick={() =>
                      addOlympicsChallengeTypeWeek(
                        _size(formik?.values?.olympicsChallengeType)
                      )
                    }
                    width={106}
                  />
                </Grid>
                <Grid size={{ xs: 12, sm: 12, md: 10, lg: 10 }}>
                  <Tabs
                    list={_map(
                      formik?.values?.olympicsChallengeType,
                      (list, index) => {
                        return `Week ${index + 1}`;
                      }
                    )}
                    activeTab={activeOlympicsChallengeTypeWeek}
                    handleTabChange={handleTabChangeOlympicsChallengeTypeWeek}
                  />
                </Grid>
              </Grid>
              {_map(
                formik?.values?.olympicsChallengeType,
                (list: any, index: number) =>
                  activeOlympicsChallengeTypeWeek === index && (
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
                              addOlympicsChallengeTypeDay(
                                index,
                                _size(
                                  formik?.values?.olympicsChallengeType[index]
                                    .days
                                )
                              )
                            }
                            width={94}
                          />
                          <Button
                            variant={BUTTON_VARIANT_TYPE.CONTAINED}
                            text='Delete'
                            backgroundColor='var(--color-text-error)'
                            borderColor='var(--color-text-error)'
                            onClick={() =>
                              deleteOlympicsChallengeTypeWeek(index)
                            }
                            width={75}
                          />
                        </Grid>
                      </Grid>
                      <Grid container spacing={{ xs: 2, sm: 2.5, md: 2.5 }}>
                        <Grid size={{ xs: 12, sm: 6, md: 6 }}>
                          <SelectBox
                            list={activitiesList}
                            formik={formik}
                            name={`olympicsChallengeType[${index}].activityType`}
                            value={
                              formik?.values?.olympicsChallengeType[index]
                                ?.activityType
                            }
                            label='Select Activity Type'
                            placeHolder='-Select Activity Type-'
                            optionKey='activity_name'
                            loading={activitiesListLoading}
                            fieldTouched={
                              !_isEmpty(formik?.touched) &&
                              _get(
                                formik?.touched?.olympicsChallengeType,
                                `[${index}].activityType`
                              )
                            }
                            fieldError={
                              !_isEmpty(formik?.errors) &&
                              _get(
                                formik?.errors?.olympicsChallengeType,
                                `[${index}].activityType`
                              )
                            }
                            required
                          />
                        </Grid>
                        <Grid size={{ xs: 12, sm: 6, md: 6 }}>
                          <OlympicsWeekInput
                            formik={formik}
                            index={index}
                            name={`olympicsChallengeType[${index}].numberOfMinute`}
                            fieldTouched={
                              !_isEmpty(formik?.touched) &&
                              _get(
                                formik?.touched?.olympicsChallengeType,
                                `[${index}].numberOfMinute`
                              )
                            }
                            fieldError={
                              !_isEmpty(formik?.errors) &&
                              _get(
                                formik?.errors?.olympicsChallengeType,
                                `[${index}].numberOfMinute`
                              )
                            }
                            required
                          />
                        </Grid>
                      </Grid>
                      <Box
                        marginLeft={3}
                        marginTop={
                          _size(
                            formik?.values?.olympicsChallengeType[index].days
                          ) > 0
                            ? 2
                            : 0
                        }
                      >
                        {_size(
                          formik?.values?.olympicsChallengeType[index].days
                        ) > 0 && (
                          <Tabs
                            list={_map(
                              formik?.values?.olympicsChallengeType[index].days,
                              (list, index) => {
                                return `Day ${index + 1}`;
                              }
                            )}
                            activeTab={activeOlympicsChallengeTypeDay}
                            handleTabChange={
                              handleTabChangeOlympicsChallengeTypeDay
                            }
                          />
                        )}
                        {_map(
                          formik?.values?.olympicsChallengeType[index].days,
                          (item: any, key: number) =>
                            activeOlympicsChallengeTypeDay === key && (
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
                                      onClick={() =>
                                        deleteOlympicsChallengeTypeDay(
                                          index,
                                          key
                                        )
                                      }
                                      width={75}
                                    />
                                  </Grid>
                                </Grid>
                                <Grid
                                  container
                                  spacing={{ xs: 2, sm: 2.5, md: 2.5 }}
                                >
                                  <Grid size={{ xs: 12, sm: 6, md: 6 }}>
                                    <SelectBox
                                      list={activitiesList}
                                      formik={formik}
                                      name={`olympicsChallengeType[${index}].days[${key}].activityType`}
                                      value={
                                        formik?.values?.olympicsChallengeType[
                                          index
                                        ].days[key]?.activityType
                                      }
                                      label='Select Activity Type'
                                      placeHolder='-Select Activity Type-'
                                      optionKey='activity_name'
                                      loading={activitiesListLoading}
                                      fieldTouched={
                                        !_isEmpty(formik?.touched) &&
                                        _get(
                                          formik?.touched
                                            ?.olympicsChallengeType,
                                          `[${index}].days[${key}].activityType`
                                        )
                                      }
                                      fieldError={
                                        !_isEmpty(formik?.errors) &&
                                        _get(
                                          formik?.errors?.olympicsChallengeType,
                                          `[${index}].days[${key}].activityType`
                                        )
                                      }
                                      required
                                    />
                                  </Grid>
                                  <Grid size={{ xs: 12, sm: 6, md: 6 }}>
                                    <OlympicsDayInput
                                      formik={formik}
                                      index={index}
                                      name={`olympicsChallengeType[${index}].days[${key}].numberOfMinute`}
                                      dayIndex={key}
                                      fieldTouched={
                                        !_isEmpty(formik?.touched) &&
                                        _get(
                                          formik?.touched
                                            ?.olympicsChallengeType,
                                          `[${index}].days[${key}].numberOfMinute`
                                        )
                                      }
                                      fieldError={
                                        !_isEmpty(formik?.errors) &&
                                        _get(
                                          formik?.errors?.olympicsChallengeType,
                                          `[${index}].days[${key}].numberOfMinute`
                                        )
                                      }
                                      required
                                    />
                                  </Grid>
                                </Grid>
                              </Box>
                            )
                        )}
                      </Box>
                    </Box>
                  )
              )}
            </StyledBox>
          )}
          {formik?.values?.challengeType?.id ===
            ACTIVITY_CHALLENGES_TYPE.FITNESS && (
            <StyledBox>
              <Grid
                container
                spacing={2}
                alignItems='center'
                marginBottom={
                  _size(formik?.values?.fitnessChallengeType) > 0 ? 2 : 0
                }
              >
                <Grid size={{ xs: 12, sm: 12, md: 2, lg: 2 }}>
                  <Button
                    variant={BUTTON_VARIANT_TYPE.CONTAINED}
                    text='Add activity'
                    onClick={() =>
                      addFitnessChallengeType(
                        _size(formik?.values?.fitnessChallengeType)
                      )
                    }
                    width={120}
                  />
                </Grid>
                <Grid size={{ xs: 12, sm: 12, md: 10, lg: 10 }}>
                  <Tabs
                    list={_map(
                      formik?.values?.fitnessChallengeType,
                      (list, index) => {
                        return `Activity ${index + 1}`;
                      }
                    )}
                    activeTab={activeFitnessChallengeType}
                    handleTabChange={handleTabChangeFitnessChallengeType}
                  />
                </Grid>
              </Grid>
              {_map(
                formik?.values?.fitnessChallengeType,
                (list: any, index: number) =>
                  activeFitnessChallengeType === index && (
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
                            {`Activity ${index + 1}`}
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
                            onClick={() => deleteFitnessChallengeType(index)}
                            width={75}
                          />
                        </Grid>
                      </Grid>
                      <Grid
                        container
                        spacing={{ xs: 2, sm: 2.5, md: 2.5 }}
                        marginBottom={2}
                      >
                        <Grid size={{ xs: 12, sm: 6, md: 6 }}>
                          <FitnessInputComponent
                            formik={formik}
                            index={index}
                            name={`fitnessChallengeType[${index}].alphabet`}
                            label='Alphabet'
                            fieldKey='alphabet'
                            fieldTouched={
                              !_isEmpty(formik?.touched) &&
                              _get(
                                formik?.touched?.fitnessChallengeType,
                                `[${index}].alphabet`
                              )
                            }
                            fieldError={
                              !_isEmpty(formik?.errors) &&
                              _get(
                                formik?.errors?.fitnessChallengeType,
                                `[${index}].alphabet`
                              )
                            }
                            maxLength={5}
                            required
                          />
                        </Grid>
                        <Grid size={{ xs: 12, sm: 6, md: 6 }}>
                          <FitnessInputComponent
                            formik={formik}
                            index={index}
                            name={`fitnessChallengeType[${index}].activityName`}
                            label='Activity Name'
                            fieldKey='activityName'
                            fieldTouched={
                              !_isEmpty(formik?.touched) &&
                              _get(
                                formik?.touched?.fitnessChallengeType,
                                `[${index}].activityName`
                              )
                            }
                            fieldError={
                              !_isEmpty(formik?.errors) &&
                              _get(
                                formik?.errors?.fitnessChallengeType,
                                `[${index}].activityName`
                              )
                            }
                            required
                          />
                        </Grid>
                      </Grid>
                      <FitnessTextFormatterInputComponent
                        formik={formik}
                        index={index}
                        name={`fitnessChallengeType[${index}].suggestion`}
                        fieldKey='suggestion'
                      />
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
  AddActivityChallenge,
  modulesAccess?.challenges?.challengeCategories?.activityChallenges?.add
);
