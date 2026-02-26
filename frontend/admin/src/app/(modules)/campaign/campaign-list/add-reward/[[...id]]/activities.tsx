// Libraries
import { useState, Fragment } from 'react';
import Collapse from '@mui/material/Collapse';
import TableBody from '@mui/material/TableBody';
import TableCell from '@mui/material/TableCell';
import TableRow from '@mui/material/TableRow';
import Typography from '@mui/material/Typography';
import Grid from '@mui/material/Grid';
import Box from '@mui/material/Box';
import Stack from '@mui/material/Stack';
import clsx from 'clsx';
import _map from 'lodash/map';
import _isEmpty from 'lodash/isEmpty';
import _get from 'lodash/get';
import _includes from 'lodash/includes';
import _size from 'lodash/size';
import _filter from 'lodash/filter';

// Common Components
import Switch from '@/components/Switch';
import Button from '@/components/Button';
import SingleButton from '@/components/CheckBox/singleButton';
import TableContainer from '@/components/Table';
import SelectBox from '@/components/SelectBox';
import RadioGroupButtons from '@/components/RadioButton/groupButtons';
import ActionButton from '@/components/Table/actionButton';
import ActivityInputComponent from './activityInputComponent';

// Utils
import {
  BUTTON_VARIANT_TYPE,
  EMPTY_ARRAY,
  EMPTY_FIELD,
  ADD_CAMPAIGN_TYPE,
  EMPTY_STRING,
  NULL,
} from '@common/constants/defaults';
import { useErrorToast, useServerToast } from '@/utils/serverError';
import {
  frequencyType,
  openType,
  optionsFrequencyType,
} from '@common/mocks/defaults';
import { campaignCheckList } from '../../mockData';

// Redux
import { useDispatch, useSelector, RootState } from '@/redux/store';
import { setInterLinksList } from '@/redux/slices/commonSlice';

// API
import { useApiQueries } from '@/api';

// Icons
import { DeleteIcon, DownIcon, UpIcon } from '@/images/table';

const campaignActivityFullFormType = [
  { title: 'QR :', name: 'Qty Required' },
  { title: 'RBU :', name: 'Required by User?' },
  { title: 'RBS :', name: 'Required by Spouse?' },
  { title: 'MFEP :', name: 'Max Frequency to Earn Points' },
  { title: 'PFE :', name: 'Points for Each' },
  { title: 'MPPC :', name: 'Max Points Per Campaign' },
  { title: 'MAC :', name: 'Minimum Activity Check' },
  { title: 'FWGB :', name: 'Food & Water - Goal Based' },
  { title: 'WGB :', name: 'Water - Goal Based' },
  { title: 'FGB :', name: 'Food - Goal Based' },
  { title: 'TSEP :', name: 'Total Steps To Earn Points' },
];

const Activities = ({ formik, campaignId, organizationId }: any) => {
  const serverErrorToast = useServerToast();
  const errorToast = useErrorToast('error');

  const dispatch = useDispatch();
  const { getListQuery, getOneQuery } = useApiQueries();

  const { isLoading, interLinksList } = useSelector(
    (state: RootState) => state.commonReducer
  );

  const [openCollapsibleRow, setOpenCollapsibleRow] = useState(false);
  const [activityTypeListLoading, setActivityTypeListLoading] = useState(false);
  const [challengeTypeListLoading, setChallengeTypeListLoading] =
    useState(false);
  const [categoryTypeListLoading, setCategoryTypeListLoading] = useState(false);
  const [videosListLoading, setVideosListLoading] = useState(false);
  const [postsListLoading, setPostsListLoading] = useState(false);
  const [alternativeListLoading, setAlternativeListLoading] = useState(false);
  const [activityTypeList, setActivityTypeList] = useState(EMPTY_ARRAY);
  const [challengeTypeList, setChallengeTypeList] = useState(EMPTY_ARRAY);
  const [categoryTypeList, setCategoryTypeList] = useState(EMPTY_ARRAY);
  const [videosList, setVideosList] = useState(EMPTY_ARRAY);
  const [postsList, setPostsList] = useState(EMPTY_ARRAY);
  const [alternativeList, setAlternativeList] = useState(EMPTY_ARRAY);

  const [activityButtonLoading, setActivityButtonLoading] = useState(false);
  const [challengeButtonLoading, setChallengeButtonLoading] = useState(false);
  const [categoryButtonLoading, setCategoryButtonLoading] = useState(false);

  const getActivityTypeList = async (searchValue: string) => {
    if (!searchValue) return;
    setActivityTypeListLoading(true);
    try {
      const response: any = await getListQuery(
        '/activity/activity-list-for-campaign',
        {
          org_id: organizationId,
          search_str: searchValue,
          getItems: 'activitys',
        }
      );
      if (response?.data?.success) {
        setActivityTypeList(response?.data?.data);
        return setActivityTypeListLoading(false);
      }
      setActivityTypeListLoading(false);
      serverErrorToast(response);
    } catch (error) {
      setActivityTypeListLoading(false);
      return serverErrorToast(error);
    }
  };

  const getChallengeTypeList = async (searchValue: string) => {
    setChallengeTypeListLoading(true);
    try {
      const response: any = await getListQuery(
        '/challenge/schedule-challenge/campaign-challenge-list',
        {
          campaign_id: campaignId,
          org_id: organizationId,
        }
      );
      if (response?.data?.success) {
        setChallengeTypeList(response?.data?.data || EMPTY_ARRAY);
        return setChallengeTypeListLoading(false);
      }
      setChallengeTypeListLoading(false);
      serverErrorToast(response);
    } catch (error) {
      setChallengeTypeListLoading(false);
      return serverErrorToast(error);
    }
  };

  const getCategoryTypeList = async (searchValue: string) => {
    setCategoryTypeListLoading(true);
    try {
      const response: any = await getListQuery(
        '/activity/activity-list-for-campaign',
        {
          org_id: organizationId,
          getItems: 'categorys',
        }
      );
      if (response?.data?.success) {
        setCategoryTypeList(response?.data?.data);
        return setCategoryTypeListLoading(false);
      }
      setCategoryTypeListLoading(false);
      serverErrorToast(response);
    } catch (error) {
      setCategoryTypeListLoading(false);
      return serverErrorToast(error);
    }
  };

  const getVideosList = async (searchValue: string) => {
    setVideosListLoading(true);
    try {
      const response: any = await getListQuery('/media-fitness/videos/list', {
        org_id: organizationId,
        search_str: searchValue,
      });
      if (response?.data?.success) {
        setVideosList(response?.data?.data);
        return setVideosListLoading(false);
      }
      setVideosListLoading(false);
      serverErrorToast(response);
    } catch (error) {
      setVideosListLoading(false);
      return serverErrorToast(error);
    }
  };

  const getPostList = async (searchValue: string) => {
    setPostsListLoading(true);
    try {
      const response: any = await getListQuery(
        '/emotional-wellbeing/post/campaign-post-list',
        {
          org_id: organizationId,
          search_str: searchValue,
        }
      );
      if (response?.data?.success) {
        setPostsList(response?.data?.data);
        return setPostsListLoading(false);
      }
      setPostsListLoading(false);
      serverErrorToast(response);
    } catch (error) {
      setPostsListLoading(false);
      return serverErrorToast(error);
    }
  };

  const getAlternativeList = async (searchValue: string) => {
    setAlternativeListLoading(true);
    try {
      const response: any = await getListQuery(
        '/activity/activity-list-for-campaign',
        {
          org_id: organizationId,
          search_str: searchValue,
          getItems: 'altactivity',
        }
      );
      if (response?.data?.success) {
        setAlternativeList(response?.data?.data);
        return setAlternativeListLoading(false);
      }
      setAlternativeListLoading(false);
      serverErrorToast(response);
    } catch (error) {
      setAlternativeListLoading(false);
      return serverErrorToast(error);
    }
  };

  const setAddButtonsLoading = (type: number, value: boolean) => {
    const loadingSetters: Record<number, (val: boolean) => void> = {
      [ADD_CAMPAIGN_TYPE.ACTIVITY]: setActivityButtonLoading,
      [ADD_CAMPAIGN_TYPE.CHALLENGE]: setChallengeButtonLoading,
    };

    (loadingSetters[type] || setCategoryButtonLoading)(value);
  };

  const typeMapping: Record<number, string> = {
    1: 'activity',
    2: 'challenge',
    3: 'category',
  };

  const addSelectedActivityDetails = async (id: number, type: number) => {
    setAddButtonsLoading(type, true);
    try {
      const response: any = await getOneQuery(
        '/incentive/campaign/get-add-activity-info',
        {
          organization_id: organizationId,
          campaign_id: campaignId,
          seleted_id: id,
          type: typeMapping[type],
        }
      );
      if (response?.data?.success) {
        if (type === ADD_CAMPAIGN_TYPE.CHALLENGE) {
          formik.setFieldValue('activities', [
            {
              collapseRowId: _size(formik.values.activities) + 1,
              challengeScheduleId: id,
              title: response?.data?.data?.custom_cname,
              challengePoints: EMPTY_STRING,
              challengeCheckList: campaignCheckList?.challengeCheckList[0],
              order: EMPTY_STRING,
              pointStartDate: NULL,
              pointDeadlineDate: NULL,
              submissionPointDeadlineDate: NULL,
              afterDeadlineDate: NULL,
              considerAfterDeadline: false,
              isDefine: type,
            },
            ...formik.values.activities,
          ]);
          return setAddButtonsLoading(type, false);
        }
        formik.setFieldValue('activities', [
          {
            collapseRowId: _size(formik.values.activities) + 1,
            activityId: type === ADD_CAMPAIGN_TYPE.ACTIVITY ? id : NULL,
            categoryId:
              type === ADD_CAMPAIGN_TYPE.ACTIVITY
                ? response?.data?.data?.category?.id
                : response?.data?.data?.id,
            qty_req:
              response?.data?.data?.qty_req ||
              response?.data?.data?.category?.qty_req,
            reqby_usr:
              response?.data?.data?.reqby_usr ||
              response?.data?.data?.category?.reqby_usr,
            reqby_spouse:
              response?.data?.data?.reqby_spouse ||
              response?.data?.data?.category?.reqby_spouse,
            max_freto_earn_point:
              response?.data?.data?.max_freto_earn_point ||
              response?.data?.data?.category?.max_freto_earn_point,
            point_for_each:
              response?.data?.data?.point_for_each ||
              response?.data?.data?.category?.point_for_each,
            max_point_per_cham:
              response?.data?.data?.max_point_per_cham ||
              response?.data?.data?.category?.max_point_per_cham,
            minWeight: EMPTY_STRING,
            maxWeight: EMPTY_STRING,
            orChange: EMPTY_STRING,
            alternative: NULL,
            title:
              type === ADD_CAMPAIGN_TYPE.ACTIVITY
                ? response?.data?.data?.activity_name
                : response?.data?.data?.category_name,
            customName: EMPTY_STRING,
            considerPartOfCategory: false,
            clickShowActivityCompleteIncompleteStatus: false,
            clickHideCategoryActivityPage: false,
            openType: openType[0],
            openInternal: NULL,
            openExternal: EMPTY_STRING,
            video: NULL,
            post: NULL,
            sourceType1: campaignCheckList?.sourceType1[1],
            sourceType: campaignCheckList?.sourceType[0],
            countType: campaignCheckList?.countType[0],
            description: EMPTY_STRING,
            quantityRequired: EMPTY_STRING,
            optionsFrequency: optionsFrequencyType[0],
            requiredByUser: false,
            requiredBySpouse: false,
            frequency: frequencyType[0],
            maxFrequencyEarnPoints: EMPTY_STRING,
            mac: EMPTY_STRING,
            foodWaterGoalBased: EMPTY_STRING,
            waterGoalBased: EMPTY_STRING,
            footGoalBased: EMPTY_STRING,
            totalStepsEarnPoints: EMPTY_STRING,
            pointsForEach: EMPTY_STRING,
            maxPointsPerCampaign: EMPTY_STRING,
            order: EMPTY_STRING,
            pointStartDate: NULL,
            pointDeadlineDate: NULL,
            submissionPointDeadlineDate: NULL,
            afterDeadlineDate: NULL,
            considerAfterDeadline: false,
            isDefine: type,
          },
          ...formik.values.activities,
        ]);
        return setAddButtonsLoading(type, false);
      }
      setAddButtonsLoading(type, false);
      serverErrorToast(response);
    } catch (error) {
      setAddButtonsLoading(type, false);
      return serverErrorToast(error);
    }
  };

  const deleteActivity = (index: number) => {
    formik.setFieldValue(
      'activities',
      _filter(
        formik?.values?.activities,
        (item: any, key: number) => key !== index
      )
    );
  };

  return (
    <Box>
      <Grid container spacing={2} marginBottom={3.8}>
        {_map(campaignActivityFullFormType, (item, index) => (
          <Grid size={{ xs: 12, sm: 6, md: 4 }} key={index}>
            <Stack direction='row' spacing={2}>
              <Box minWidth={55}>
                <Typography
                  fontSize={16}
                  fontWeight={600}
                  color='var(--color-button-background-alt)'
                >
                  {item?.title}
                </Typography>
              </Box>
              <Box>
                <Typography fontSize={16} fontWeight={400}>
                  {item?.name}
                </Typography>
              </Box>
            </Stack>
          </Grid>
        ))}
      </Grid>
      <Grid container spacing={2} marginBottom={3.8}>
        <Grid size={{ xs: 12, sm: 12, md: 6, lg: 6, xl: 4 }}>
          <Box
            display='flex'
            alignItems={{ xs: 'flex-start', sm: 'center' }}
            flexDirection={{ xs: 'column', sm: 'row' }}
            gap={1.3}
          >
            <Box minWidth={115}>
              <Typography
                fontSize={16}
                color='var(--color-button-background-alt)'
                whiteSpace='nowrap'
              >
                Activity Type
              </Typography>
            </Box>
            <SelectBox
              list={activityTypeList}
              formik={formik}
              name='selectedActivityType'
              placeHolder='Search for a activity types...'
              inputOnChange={getActivityTypeList}
              optionKey='activity_name'
              groupBy='category_name'
              loading={activityTypeListLoading}
              reFetchSearchList
            />
            <Button
              variant={BUTTON_VARIANT_TYPE.CONTAINED}
              text='Add Activity'
              onClick={() => {
                if (!formik.values.selectedActivityType)
                  return errorToast('Select activity first.');
                addSelectedActivityDetails(
                  formik.values.selectedActivityType?.id,
                  ADD_CAMPAIGN_TYPE.ACTIVITY
                );
              }}
              loading={activityButtonLoading}
              width={130}
            />
          </Box>
        </Grid>
        <Grid size={{ xs: 12, sm: 12, md: 6, lg: 6, xl: 4 }}>
          <Box
            display='flex'
            alignItems={{ xs: 'flex-start', sm: 'center' }}
            flexDirection={{ xs: 'column', sm: 'row' }}
            gap={1.3}
          >
            <Box minWidth={115}>
              <Typography
                fontSize={16}
                color='var(--color-button-background-alt)'
                whiteSpace='nowrap'
              >
                Challenge Type
              </Typography>
            </Box>
            <SelectBox
              list={challengeTypeList}
              formik={formik}
              name='selectedChallengeType'
              placeHolder='-Select Challenge Type-'
              onDropdownOpen={getChallengeTypeList}
              optionKey='custom_cname'
              loading={challengeTypeListLoading}
            />
            <Button
              variant={BUTTON_VARIANT_TYPE.CONTAINED}
              text='Add Challenge'
              onClick={() => {
                if (!formik.values.selectedChallengeType)
                  return errorToast('Select challenge first.');
                addSelectedActivityDetails(
                  formik.values.selectedChallengeType?.id,
                  ADD_CAMPAIGN_TYPE.CHALLENGE
                );
              }}
              loading={challengeButtonLoading}
              width={130}
            />
          </Box>
        </Grid>
        <Grid size={{ xs: 12, sm: 12, md: 6, lg: 6, xl: 4 }}>
          <Box
            display='flex'
            alignItems={{ xs: 'flex-start', sm: 'center' }}
            flexDirection={{ xs: 'column', sm: 'row' }}
            gap={1.3}
          >
            <Box minWidth={115}>
              <Typography
                fontSize={16}
                color='var(--color-button-background-alt)'
                whiteSpace='nowrap'
              >
                Category Type
              </Typography>
            </Box>
            <SelectBox
              list={categoryTypeList}
              formik={formik}
              name='selectedCategoryType'
              placeHolder='-Select Category Type-'
              onDropdownOpen={getCategoryTypeList}
              optionKey='category_name'
              loading={categoryTypeListLoading}
            />
            <Button
              variant={BUTTON_VARIANT_TYPE.CONTAINED}
              text='Add Category'
              onClick={() => {
                if (!formik.values.selectedCategoryType)
                  return errorToast('Select category first.');
                addSelectedActivityDetails(
                  formik.values.selectedCategoryType?.id,
                  ADD_CAMPAIGN_TYPE.CATEGORY
                );
              }}
              loading={categoryButtonLoading}
              width={130}
            />
          </Box>
        </Grid>
      </Grid>
      <TableContainer marginTop={15}>
        <TableBody>
          {_map(formik?.values?.activities, (list: any, index) => {
            let backgroundColor =
              (index + 1) % 2 === 0
                ? 'expand-table-bg-white'
                : 'expand-table-bg-gray';
            let commonClickHideCategoryActivityPage = (
              <SingleButton
                title='Click to hide this activity on activity page.'
                checked={
                  formik?.values?.activities[index]
                    ?.clickHideCategoryActivityPage
                }
                onClick={() =>
                  formik.setFieldValue(
                    `activities[${index}].clickHideCategoryActivityPage`,
                    !formik?.values?.activities[index]
                      ?.clickHideCategoryActivityPage
                  )
                }
                marginBottom={
                  list?.isDefine === ADD_CAMPAIGN_TYPE.CATEGORY &&
                  list?.collapseRowId !== openCollapsibleRow
                    ? 2
                    : 1
                }
              />
            );
            return list?.isDefine === ADD_CAMPAIGN_TYPE.CHALLENGE ? (
              <Fragment key={index}>
                <TableRow className={clsx(backgroundColor)}>
                  <TableCell className='vertical-top' colSpan={9}>
                    <Typography
                      color='var(--color-table-body-text)'
                      fontSize={16}
                      fontWeight={600}
                      marginTop={1.75}
                    >
                      {index + 1}. {list?.title}
                    </Typography>
                  </TableCell>
                </TableRow>
                <TableRow className={clsx(backgroundColor)}>
                  <TableCell colSpan={2}>
                    <ActivityInputComponent
                      formik={formik}
                      type='text'
                      index={index}
                      name={`activities[${index}].challengePoints`}
                      label='Points'
                      placeHolder='Points'
                      fieldKey='challengePoints'
                      marginBottom={22}
                      minWidth={200}
                      fieldTouched={
                        !_isEmpty(formik?.touched) &&
                        _get(
                          formik?.touched?.activities,
                          `[${index}].challengePoints`
                        )
                      }
                      fieldError={
                        !_isEmpty(formik?.errors) &&
                        _get(
                          formik?.errors?.activities,
                          `[${index}].challengePoints`
                        )
                      }
                      required
                    />
                  </TableCell>
                  <TableCell colSpan={5}>
                    <Box whiteSpace='nowrap'>
                      <RadioGroupButtons
                        list={campaignCheckList?.challengeCheckList}
                        checked={
                          formik?.values?.activities[index]?.challengeCheckList
                        }
                        onClick={(value: any) =>
                          formik.setFieldValue(
                            `activities[${index}].challengeCheckList`,
                            value
                          )
                        }
                      />
                    </Box>
                  </TableCell>
                  <TableCell className='vertical-top'>
                    <ActivityInputComponent
                      formik={formik}
                      type='number'
                      label='Order'
                      index={index}
                      name={`activities[${index}].order`}
                      placeHolder='Order'
                      fieldKey='order'
                      minValue={1}
                      minWidth={75}
                    />
                  </TableCell>
                  <TableCell>
                    <ActionButton
                      icon={<DeleteIcon />}
                      title='Delete'
                      onClick={() => deleteActivity(index)}
                    />
                  </TableCell>
                </TableRow>
              </Fragment>
            ) : (
              <Fragment key={index}>
                <TableRow className={clsx(backgroundColor)}>
                  <TableCell className='vertical-top' colSpan={9}>
                    <Typography
                      color='var(--color-table-body-text)'
                      fontSize={{ lg: 14, xl: 16 }}
                      fontWeight={600}
                      marginTop={1.75}
                    >
                      {index + 1}. {list?.title}
                    </Typography>
                  </TableCell>
                </TableRow>
                <TableRow className={clsx(backgroundColor)}>
                  <TableCell className='vertical-top'>
                    <ActivityInputComponent
                      formik={formik}
                      type='text'
                      index={index}
                      name={`activities[${index}].customName`}
                      label='Custom Name'
                      placeHolder='Custom Name'
                      fieldKey='customName'
                      minWidth={200}
                    />
                  </TableCell>
                  <TableCell className='vertical-top'>
                    <ActivityInputComponent
                      formik={formik}
                      type='number'
                      index={index}
                      name={`activities[${index}].quantityRequired`}
                      label='QR'
                      placeHolder='#'
                      fieldKey='quantityRequired'
                      marginBottom={list?.qty_req === 2 ? 15 : 0.1}
                      minValue={1}
                      minWidth={75}
                      fieldTouched={
                        !_isEmpty(formik?.touched) &&
                        _get(
                          formik?.touched?.activities,
                          `[${index}].quantityRequired`
                        )
                      }
                      fieldError={
                        !_isEmpty(formik?.errors) &&
                        _get(
                          formik?.errors?.activities,
                          `[${index}].quantityRequired`
                        )
                      }
                      required
                    />
                    {list?.qty_req === 2 && (
                      <SelectBox
                        list={optionsFrequencyType}
                        formik={formik}
                        name={`activities[${index}].optionsFrequency`}
                        value={
                          formik?.values?.activities[index]?.optionsFrequency
                        }
                        placeHolder='-Select Option-'
                        optionKey='title'
                        backgroundColor='var(--color-transparent)'
                        marginBottom={15}
                        disableClearable
                        minWidth={200}
                      />
                    )}
                  </TableCell>
                  <TableCell className='vertical-top'>
                    <Typography
                      marginBottom={1.125}
                      color='var(--color-common-text)'
                      whiteSpace='nowrap'
                    >
                      RBU
                    </Typography>
                    {list?.reqby_usr === 1 ? (
                      <Switch
                        defaultChecked={
                          formik?.values?.activities[index]?.requiredByUser
                        }
                        onChange={() =>
                          formik.setFieldValue(
                            `activities[${index}].requiredByUser`,
                            !formik?.values?.activities[index]?.requiredByUser
                          )
                        }
                      />
                    ) : (
                      EMPTY_FIELD
                    )}
                  </TableCell>
                  <TableCell className='vertical-top'>
                    <Typography
                      marginBottom={1.125}
                      color='var(--color-common-text)'
                      whiteSpace='nowrap'
                    >
                      RBS
                    </Typography>
                    {list?.reqby_spouse === 1 ? (
                      <Switch
                        defaultChecked={
                          formik?.values?.activities[index]?.requiredBySpouse
                        }
                        onChange={() =>
                          formik.setFieldValue(
                            `activities[${index}].requiredBySpouse`,
                            !formik?.values?.activities[index]?.requiredBySpouse
                          )
                        }
                      />
                    ) : (
                      EMPTY_FIELD
                    )}
                  </TableCell>
                  <TableCell className='vertical-top'>
                    {list?.max_freto_earn_point === 1 ? (
                      <Fragment>
                        <Stack direction='row' alignItems='center' gap={1.2}>
                          <SelectBox
                            list={frequencyType}
                            formik={formik}
                            label='MFEP'
                            name={`activities[${index}].frequency`}
                            value={formik?.values?.activities[index]?.frequency}
                            placeHolder='-Select Frequency-'
                            optionKey='title'
                            backgroundColor='var(--color-transparent)'
                            minWidth={125}
                            disableClearable
                            required
                          />
                          <ActivityInputComponent
                            formik={formik}
                            type='number'
                            index={index}
                            label='MFEP'
                            className='input-label-visibility-hidden'
                            name={`activities[${index}].maxFrequencyEarnPoints`}
                            placeHolder='Point'
                            fieldKey='maxFrequencyEarnPoints'
                            minWidth={125}
                            fieldTouched={
                              !_isEmpty(formik?.touched) &&
                              _get(
                                formik?.touched?.activities,
                                `[${index}].maxFrequencyEarnPoints`
                              )
                            }
                            fieldError={
                              !_isEmpty(formik?.errors) &&
                              _get(
                                formik?.errors?.activities,
                                `[${index}].maxFrequencyEarnPoints`
                              )
                            }
                            required
                          />
                          {list?.activityId === 8784 && (
                            <ActivityInputComponent
                              formik={formik}
                              type='number'
                              index={index}
                              name={`activities[${index}].mac`}
                              label='MAC'
                              placeHolder='Minimum Activity Check'
                              fieldKey='mac'
                              minValue={1}
                              minWidth={125}
                              fieldTouched={
                                !_isEmpty(formik?.touched) &&
                                _get(
                                  formik?.touched?.activities,
                                  `[${index}].mac`
                                )
                              }
                              fieldError={
                                !_isEmpty(formik?.errors) &&
                                _get(
                                  formik?.errors?.activities,
                                  `[${index}].mac`
                                )
                              }
                              required
                            />
                          )}
                          {list?.activityId === 151 && (
                            <ActivityInputComponent
                              formik={formik}
                              type='number'
                              index={index}
                              name={`activities[${index}].foodWaterGoalBased`}
                              label='FWGB'
                              placeHolder='Food & Water - Goal Based'
                              fieldKey='foodWaterGoalBased'
                              minValue={1}
                              minWidth={125}
                              fieldTouched={
                                !_isEmpty(formik?.touched) &&
                                _get(
                                  formik?.touched?.activities,
                                  `[${index}].foodWaterGoalBased`
                                )
                              }
                              fieldError={
                                !_isEmpty(formik?.errors) &&
                                _get(
                                  formik?.errors?.activities,
                                  `[${index}].foodWaterGoalBased`
                                )
                              }
                              required
                            />
                          )}
                          {list?.activityId === 10 && (
                            <ActivityInputComponent
                              formik={formik}
                              type='number'
                              index={index}
                              name={`activities[${index}].waterGoalBased`}
                              label='WGB'
                              placeHolder='Water - Goal Based'
                              fieldKey='waterGoalBased'
                              minValue={1}
                              minWidth={125}
                              fieldTouched={
                                !_isEmpty(formik?.touched) &&
                                _get(
                                  formik?.touched?.activities,
                                  `[${index}].waterGoalBased`
                                )
                              }
                              fieldError={
                                !_isEmpty(formik?.errors) &&
                                _get(
                                  formik?.errors?.activities,
                                  `[${index}].waterGoalBased`
                                )
                              }
                              required
                            />
                          )}
                          {list?.activityId === 6 && (
                            <ActivityInputComponent
                              formik={formik}
                              type='number'
                              index={index}
                              name={`activities[${index}].footGoalBased`}
                              label='FGB'
                              placeHolder='Food - Goal Based'
                              fieldKey='footGoalBased'
                              minValue={1}
                              minWidth={125}
                              fieldTouched={
                                !_isEmpty(formik?.touched) &&
                                _get(
                                  formik?.touched?.activities,
                                  `[${index}].footGoalBased`
                                )
                              }
                              fieldError={
                                !_isEmpty(formik?.errors) &&
                                _get(
                                  formik?.errors?.activities,
                                  `[${index}].footGoalBased`
                                )
                              }
                              required
                            />
                          )}
                          {list?.activityId === 11 && (
                            <ActivityInputComponent
                              formik={formik}
                              type='number'
                              index={index}
                              name={`activities[${index}].totalStepsEarnPoints`}
                              label='TSEP'
                              placeHolder='Total Steps To Earn Points'
                              fieldKey='totalStepsEarnPoints'
                              minValue={1}
                              minWidth={125}
                              fieldTouched={
                                !_isEmpty(formik?.touched) &&
                                _get(
                                  formik?.touched?.activities,
                                  `[${index}].totalStepsEarnPoints`
                                )
                              }
                              fieldError={
                                !_isEmpty(formik?.errors) &&
                                _get(
                                  formik?.errors?.activities,
                                  `[${index}].totalStepsEarnPoints`
                                )
                              }
                              required
                            />
                          )}
                        </Stack>
                      </Fragment>
                    ) : (
                      <Box>
                        <Typography
                          marginBottom={1.125}
                          color='var(--color-common-text)'
                          className='display-inline-flex'
                          whiteSpace='nowrap'
                        >
                          MFEP
                        </Typography>
                        <Box>{EMPTY_FIELD}</Box>
                      </Box>
                    )}
                  </TableCell>
                  <TableCell className='vertical-top'>
                    {list?.point_for_each === 1 ? (
                      <ActivityInputComponent
                        formik={formik}
                        type='number'
                        index={index}
                        label='PFE'
                        name={`activities[${index}].pointsForEach`}
                        placeHolder='Point'
                        fieldKey='pointsForEach'
                        minWidth={75}
                        fieldTouched={
                          !_isEmpty(formik?.touched) &&
                          _get(
                            formik?.touched?.activities,
                            `[${index}].pointsForEach`
                          )
                        }
                        fieldError={
                          !_isEmpty(formik?.errors) &&
                          _get(
                            formik?.errors?.activities,
                            `[${index}].pointsForEach`
                          )
                        }
                        required
                      />
                    ) : (
                      <Box>
                        <Typography
                          marginBottom={1.125}
                          color='var(--color-common-text)'
                          className='display-inline-flex'
                          whiteSpace='nowrap'
                        >
                          PFE
                        </Typography>
                        <Box>{EMPTY_FIELD}</Box>
                      </Box>
                    )}
                  </TableCell>
                  <TableCell className='vertical-top'>
                    {list?.max_point_per_cham === 1 ? (
                      <ActivityInputComponent
                        formik={formik}
                        type='number'
                        index={index}
                        label='MPPC'
                        name={`activities[${index}].maxPointsPerCampaign`}
                        placeHolder='Point'
                        fieldKey='maxPointsPerCampaign'
                        minWidth={75}
                        fieldTouched={
                          !_isEmpty(formik?.touched) &&
                          _get(
                            formik?.touched?.activities,
                            `[${index}].maxPointsPerCampaign`
                          )
                        }
                        fieldError={
                          !_isEmpty(formik?.errors) &&
                          _get(
                            formik?.errors?.activities,
                            `[${index}].maxPointsPerCampaign`
                          )
                        }
                        required
                      />
                    ) : (
                      <Box>
                        <Typography
                          marginBottom={1.125}
                          color='var(--color-common-text)'
                          className='display-inline-flex'
                          whiteSpace='nowrap'
                        >
                          MPPC
                        </Typography>
                        <Box>{EMPTY_FIELD}</Box>
                      </Box>
                    )}
                  </TableCell>
                  <TableCell className='vertical-top'>
                    <ActivityInputComponent
                      formik={formik}
                      type='number'
                      label='Order'
                      index={index}
                      name={`activities[${index}].order`}
                      placeHolder='Order'
                      fieldKey='order'
                      minValue={1}
                      minWidth={75}
                    />
                  </TableCell>
                  <TableCell className='vertical-top'>
                    <Stack direction='row' alignItems='center' spacing={1.3}>
                      <ActionButton
                        icon={<DeleteIcon />}
                        title='Delete'
                        onClick={() => deleteActivity(index)}
                      />
                      <ActionButton
                        icon={
                          list?.collapseRowId === openCollapsibleRow ? (
                            <UpIcon />
                          ) : (
                            <DownIcon />
                          )
                        }
                        title={
                          list?.collapseRowId === openCollapsibleRow
                            ? 'Collapse'
                            : 'Expand'
                        }
                        onClick={() =>
                          setOpenCollapsibleRow(
                            openCollapsibleRow === list?.collapseRowId
                              ? false
                              : list?.collapseRowId
                          )
                        }
                      />
                    </Stack>
                  </TableCell>
                </TableRow>
                <TableRow className={clsx(backgroundColor)}>
                  <TableCell className='vertical-top' colSpan={9}>
                    {list?.isDefine === ADD_CAMPAIGN_TYPE.ACTIVITY ? (
                      <SingleButton
                        title='Consider as a part of category.'
                        checked={
                          formik?.values?.activities[index]
                            ?.considerPartOfCategory
                        }
                        onClick={() =>
                          formik.setFieldValue(
                            `activities[${index}].considerPartOfCategory`,
                            !formik?.values?.activities[index]
                              ?.considerPartOfCategory
                          )
                        }
                        marginBottom={
                          list?.collapseRowId === openCollapsibleRow
                            ? 0.25
                            : 1.7
                        }
                      />
                    ) : (
                      commonClickHideCategoryActivityPage
                    )}
                  </TableCell>
                </TableRow>
                <TableRow className={clsx(backgroundColor)}>
                  <TableCell
                    className={clsx('vertical-top', 'expand-table-padding')}
                    colSpan={2}
                  >
                    <Collapse
                      in={list?.collapseRowId === openCollapsibleRow}
                      timeout='auto'
                      unmountOnExit
                    >
                      {list?.isDefine === ADD_CAMPAIGN_TYPE.ACTIVITY && (
                        <Box marginBottom={2}>
                          <SingleButton
                            title='Click to show only activity complete / incomplete status.'
                            checked={
                              formik?.values?.activities[index]
                                ?.clickShowActivityCompleteIncompleteStatus
                            }
                            onClick={() =>
                              formik.setFieldValue(
                                `activities[${index}].clickShowActivityCompleteIncompleteStatus`,
                                !formik?.values?.activities[index]
                                  ?.clickShowActivityCompleteIncompleteStatus
                              )
                            }
                            marginBottom={1.2}
                          />
                          {commonClickHideCategoryActivityPage}
                        </Box>
                      )}
                      {list?.isDefine === ADD_CAMPAIGN_TYPE.ACTIVITY && (
                        <Fragment>
                          <SelectBox
                            list={openType}
                            formik={formik}
                            name={`activities[${index}].openType`}
                            value={formik?.values?.activities[index]?.openType}
                            label='Select Link'
                            placeHolder='-Select Link-'
                            optionKey='title'
                            backgroundColor='var(--color-transparent)'
                            marginBottom={15}
                            disableClearable
                          />
                          {_includes(
                            [1, 2],
                            formik?.values?.activities[index]?.openType?.id
                          ) && (
                            <SelectBox
                              list={interLinksList}
                              formik={formik}
                              name={`activities[${index}].openInternal`}
                              value={
                                formik?.values?.activities[index]?.openInternal
                              }
                              label='Select Internal Link'
                              placeHolder='-Select Internal Link-'
                              onDropdownOpen={() =>
                                dispatch(setInterLinksList(getListQuery))
                              }
                              optionKey='linktitle'
                              loading={isLoading === 'interlinks'}
                              backgroundColor='var(--color-transparent)'
                              marginBottom={15}
                            />
                          )}
                          {_includes(
                            [3, 5],
                            formik?.values?.activities[index]?.openType?.id
                          ) && (
                            <ActivityInputComponent
                              formik={formik}
                              label='External Link Url'
                              index={index}
                              name={`activities[${index}].openExternal`}
                              placeHolder='External Link Url'
                              fieldKey='openExternal'
                              marginBottom={15}
                            />
                          )}
                        </Fragment>
                      )}
                      {list?.activityId === 4887 && (
                        <SelectBox
                          list={videosList}
                          formik={formik}
                          name={`activities[${index}].video`}
                          value={formik?.values?.activities[index]?.video}
                          label='Select Video'
                          placeHolder='-Select Video-'
                          onDropdownOpen={getVideosList}
                          optionKey='name'
                          loading={videosListLoading}
                          backgroundColor='var(--color-transparent)'
                          marginBottom={15}
                        />
                      )}
                      {list?.activityId === 5905 && (
                        <SelectBox
                          list={postsList}
                          formik={formik}
                          name={`activities[${index}].post`}
                          value={formik?.values?.activities[index]?.post}
                          label='Select Post'
                          placeHolder='-Select Post-'
                          onDropdownOpen={getPostList}
                          optionKey='title'
                          loading={postsListLoading}
                          backgroundColor='var(--color-transparent)'
                          marginBottom={15}
                        />
                      )}
                      {(list?.categoryId === 7 ||
                        (list?.categoryId !== 7 && list?.qty_req === 0)) && (
                        <SelectBox
                          list={alternativeList}
                          formik={formik}
                          name={`activities[${index}].alternative`}
                          value={formik?.values?.activities[index]?.alternative}
                          label='What is the reasonable alternative?'
                          placeHolder='-Select Activity-'
                          onDropdownOpen={getAlternativeList}
                          optionKey='activity_name'
                          loading={alternativeListLoading}
                          backgroundColor='var(--color-transparent)'
                          marginBottom={15}
                        />
                      )}
                      {list?.activityId === 1 && (
                        <RadioGroupButtons
                          label='Source Type'
                          list={campaignCheckList?.sourceType1}
                          checked={
                            formik?.values?.activities[index]?.sourceType1
                          }
                          onClick={(value: any) =>
                            formik.setFieldValue(
                              `activities[${index}].sourceType1`,
                              value
                            )
                          }
                          marginBottom={2}
                        />
                      )}
                      {list?.activityId === 11 && (
                        <Fragment>
                          <RadioGroupButtons
                            label='Source Type'
                            list={campaignCheckList?.sourceType}
                            checked={
                              formik?.values?.activities[index]?.sourceType
                            }
                            onClick={(value: any) =>
                              formik.setFieldValue(
                                `activities[${index}].sourceType`,
                                value
                              )
                            }
                            marginBottom={2}
                          />
                          <RadioGroupButtons
                            label='Count Type'
                            list={campaignCheckList?.countType}
                            checked={
                              formik?.values?.activities[index]?.countType
                            }
                            onClick={(value: any) =>
                              formik.setFieldValue(
                                `activities[${index}].countType`,
                                value
                              )
                            }
                            marginBottom={2}
                          />
                        </Fragment>
                      )}
                    </Collapse>
                  </TableCell>
                  <TableCell
                    className={clsx('vertical-top', 'expand-table-padding')}
                    colSpan={6}
                  >
                    <Collapse
                      in={list?.collapseRowId === openCollapsibleRow}
                      timeout='auto'
                      unmountOnExit
                    >
                      <ActivityInputComponent
                        formik={formik}
                        type='textarea'
                        index={index}
                        name={`activities[${index}].description`}
                        label='Custom Description'
                        placeHolder='Custom Description'
                        fieldKey='description'
                        maxRows={5}
                        height={150}
                        marginBottom={22}
                        multiline
                      />
                    </Collapse>
                  </TableCell>
                  <TableCell className='expand-table-padding' colSpan={1} />
                </TableRow>
              </Fragment>
            );
          })}
        </TableBody>
      </TableContainer>
    </Box>
  );
};

export default Activities;
