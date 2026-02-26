import { FormikProps } from 'formik';
import { Fragment } from 'react';
import ControlledCheckbox from '@/components/CheckBox';
import RadioButton from '@/components/RadioButton';
import CheckBoxGroup from '@/components/CheckBox/groupButtons';
import CheckPointValue from '../../../components/CheckPointValue';
import Input from '@/components/Input';
import SelectBox from '@/components/SelectBox';
import { eligibilityList } from '@common/mocks/defaults';
import { challengeCheckList } from '@common/mocks/challenges';
import DatePicker from '@/components/DatePicker';
import _map from 'lodash/map';
import CheckCondition from '../../../components/CheckCondition';
import CommitmentPoints from '../../../components/CommitmentPoints';
import Stack from '@mui/material/Stack';
import Typography from '@mui/material/Typography';
import { useTranslation } from '@/contexts/LangContext';
import FootballWeekSteps from '../../../components/FootballWeekSteps';
import {
  BUTTON_TYPE,
  CH_BIO_TYPE,
  CH_TYPE,
  NULL,
} from '@common/constants/defaults';
import HourPicker from '@/components/TimePicker/HourPicker';
import moment from 'moment';
import _size from 'lodash/size';
import _find from 'lodash/find';
import _isEmpty from 'lodash/isEmpty';
import { getTimeFormat } from '@common/helpers/date';
import CardStyled from '@/components/Card';
import styled from '@emotion/styled';
import Grid from '@mui/material/Grid';
import TextFormatter from '@/components/TextFormatter';
import StyledDropZone from '@/components/DropZone';
import TimePicker from '@/components/TimePicker';
import IconButtonStyled from '@/components/IconButton';
import AddCircleOutlineIcon from '@mui/icons-material/AddCircleOutline';
import HighlightOffIcon from '@mui/icons-material/HighlightOff';
import ButtonStyled from '@/components/Button';
import { requestedTagsList } from '@/redux/actions/oragnizationActions/Challenges';
const CustomCard = styled(CardStyled)`
  display: flex;
  flex-direction: column;
  gap: 16px;
`;

const ChallengeFields = ({
  formik,
  handleGetTagsList,
  tagsListLoading,
  tagsList,
  handleAddTag,
  addTagsListLoading,
}: {
  formik: FormikProps<any>;
  handleGetTagsList: () => void;
  tagsListLoading: boolean;
  tagsList: any[];
  handleAddTag: () => void;
  addTagsListLoading: boolean;
}) => {
  const { t } = useTranslation();

  const handleChangeStartDate = (date: any) => {
    if (formik.values?.bio_challenge_type !== CH_BIO_TYPE.MOVE_MORE) {
      const startDate = moment(date).startOf('day');
      if (formik.values.weektimeframe) {
        formik.setFieldValue(
          'end_date',
          startDate.add(formik.values.weektimeframe, 'weeks')
        );
      }
      if (_size(formik.values.weeksteps) > 0) {
        if (formik.values.weeksteps[0]?.week_steps !== 0) {
          formik.setFieldValue(
            'end_date',
            startDate
              .add(_size(formik.values.weeksteps), 'weeks')
              .subtract(1, 'day')
          );
        }
      }
    }
  };

  const consideredActivities = [
    {
      key: 's_steps',
      name: 'Third Party App (Health Kit, Fitbit , Health Connect etc)',
      isCheck: formik.values.s_steps,
    },
    {
      key: 's_walking',
      name: 'Walking',
      isCheck: formik.values.s_walking,
    },
    {
      key: 's_running',
      name: 'Running',
      isCheck: formik.values.s_running,
    },
    {
      key: 's_cycling',
      name: 'Cycling',
      isCheck: formik.values.s_cycling,
    },
    {
      key: 's_swimming',
      name: 'Swimming',
      isCheck: formik.values.s_swimming,
    },
  ];

  const leaderBoardSettings =
    formik.values.team === 1
      ? [
          {
            key: 'leaderboard_setting',
            name: 'Individual Leaderboard',
            isCheck: formik.values.leaderboard_setting,
          },
          {
            key: 'leaderboard_setting_team',
            name: 'Team Leaderboard',
            isCheck: formik.values.leaderboard_setting_team,
          },
        ]
      : [
          {
            key: 'leaderboard_setting',
            name: 'Individual Leaderboard',
            isCheck: formik.values.leaderboard_setting,
          },
        ];

  const whocanreceiveatoken =
    formik.values.team === 1
      ? [
          { value: 0, name: 'Entire Organization' },
          { value: 1, name: 'Only participants outside of your team' },
        ]
      : [{ value: 0, name: 'Entire Organization' }];

  const challengeBRankType =
    formik.values.challenge_type === CH_TYPE.B &&
    (formik.values.bio_challenge_type === CH_BIO_TYPE.FOOTBALL ||
      formik.values.bio_challenge_type ===
        CH_BIO_TYPE.WEIGHT_PROGRESS_WITHOUT_TEAM)
      ? [
          { value: 'weight_loss', name: 'Weight Loss' },
          { value: 'weight_loss_per', name: 'Weight Loss Percentage' },
        ]
      : [
          { value: 'weight_loss', name: 'Weight Loss' },
          { value: 'weight_loss_per', name: 'Weight Loss Percentage' },
          {
            value: 'weight_loss_per_avg',
            name: 'Weight Loss Percentage Average',
          },
        ];

  const recipeCheckBox = [
    {
      key: 'move_more_show_info',
      name: 'Show What Makes This Recipe Healthy',
      isCheck: formik.values.move_more_show_info,
    },
    {
      key: 'move_more_show_map',
      name: 'Show Additional Notes',
      isCheck: formik.values.move_more_show_map,
    },
    {
      key: 'move_more_show_website',
      name: 'Is Attachment Required To Upload?',
      isCheck: formik.values.move_more_show_website,
    },
  ];

  const healthyHabitChallenge = [
    {
      key: 'is_hide_weeklabel',
      name: 'Hide Week Label',
      isCheck: formik.values.is_hide_weeklabel,
    },
    {
      key: 'is_hide_daylabel',
      name: 'Hide Day Label',
      isCheck: formik.values.is_hide_daylabel,
    },
    {
      key: 'enable_week_log',
      name: 'Enable Previous Week Log',
      isCheck: formik.values.enable_week_log,
    },
    {
      key: 'is_set_weekend',
      name: 'Enable Link Is Required To Complete The Task',
      isCheck: formik.values.is_set_weekend,
    },
    {
      key: 'hide_comment',
      name: 'Display Weekly Label Customization?',
      isCheck: formik.values.hide_comment,
    },
    {
      key: 'hide_history',
      name: 'Display Total Label Customization?',
      isCheck: formik.values.hide_history,
    },
  ];

  const consideredActivitiesList = (
    <CheckBoxGroup
      list={consideredActivities}
      name={'consideredActivitiesFlag'}
      onClick={async (newList: any) => {
        await Promise.all(
          _map(
            newList,
            (item) => formik.setFieldValue(item.key, item.isCheck, false) // skip validation for now
          )
        );
        await formik.validateField('consideredActivitiesFlag');
      }}
      direction='row'
      labelDirection='column'
      label='Considered Activities'
      error={
        formik?.touched?.consideredActivitiesFlag &&
        formik?.errors?.consideredActivitiesFlag
      }
      rowGap='0px'
      columnGap='16px'
      required
    />
  );

  return (
    <Fragment>
      <CustomCard
        IncardTitle={'Challenge Settings'}
        backgroundColor='var(--theme-opacity-4)'
        mb={'0'}
      >
        <Input
          formik={formik}
          name='custom_cname'
          label='Custom Challenge Name'
        />
        <StyledDropZone
          width={'auto'}
          helperText={'JPG, JPEG or PNG (max. 2MB)'}
          label='Custom Logo'
          uploadedFile={formik.values.custom_logo}
          error={
            !_isEmpty(formik.touched) &&
            formik.touched?.custom_logo &&
            formik.errors?.custom_logo
          }
          uploadFile={(file: any) => formik.setFieldValue('custom_logo', file)}
          accept={{
            'image/*': ['.png', '.jpg', '.jpeg'],
          }}
          fileTypeError={
            // 'Your selected file type is not valid, Please select a .jpeg, .jpg, .png file type.'
            'File type not allowed: 10mb.docx --->  Your selected file type is not valid, Please select a .jpeg, .jpg, .png file type.'
          }
          errorToastMsg={
            'Please try to upload a file smaller than 2 MB and in the following file formats: .jpg, .jpeg, .png. The selected file is rejected'
          }
        />
        <TextFormatter
          formik={formik}
          name={`custom_desc`}
          value={formik?.values?.custom_desc}
          label='Custom Challenge Description'
        />
        <SelectBox
          list={eligibilityList}
          formik={formik}
          name={`eligibility`}
          value={formik?.values?.eligibility}
          label='Eligible'
          optionKey='name'
          required
          mb={'0'}
        />
        {/* external_link */}
        <CheckCondition
          challengeType={[CH_TYPE.E]}
          bioType={[CH_BIO_TYPE.EXTERNAL_LINK]}
          values={formik.values}
        >
          <Input
            formik={formik}
            name={`external_link`}
            label={'External Challenge Link'}
            required
          />
        </CheckCondition>

        {/* step */}
        <CheckCondition
          challengeType={[CH_TYPE.A]}
          bioType={[CH_BIO_TYPE.STEP]}
          values={formik.values}
        >
          <Input
            formik={formik}
            name='numberofsteps'
            label='Daily Steps Goal'
            minValue={0}
            type='number'
          />
          <Stack>
            <ControlledCheckbox
              formik={formik}
              label='Exclude Weekends'
              name='is_set_weekend'
              tooltip={false}
            />
            <ControlledCheckbox
              formik={formik}
              label='Based On Leaderboard Asking Popup'
              name='is_leaderboard_ask'
              tooltip={false}
            />
          </Stack>

          <Input
            formik={formik}
            name='dailymaxstepscnt'
            label='Daily Max Steps Counted'
            minValue={0}
            type='number'
          />
          <SelectBox
            list={challengeCheckList.rank_type}
            formik={formik}
            name={`rank_type`}
            value={formik?.values?.rank_type}
            label='Rank Type'
            optionKey='name'
            required
            mb={'0'}
          />
          <RadioButton
            formik={formik}
            list={challengeCheckList.countstepswith}
            name='countstepswith'
            label={'Allowed Data Source(s)'}
            required
            size={'small'}
          />
          <RadioButton
            formik={formik}
            list={challengeCheckList.ft_average_per_week}
            name='ft_average_per_week'
            label={'Challenge Count Type'}
            required
            size={'small'}
          />
          {formik.values.ft_average_per_week === 2 && (
            <Fragment>
              <CheckPointValue
                label='Multiple Check Point'
                formik={formik}
                name={'checklevel'}
                value={formik.values.checklevel}
              />
              <RadioButton
                formik={formik}
                list={challengeCheckList.checkpointstep_type}
                name='checkpointstep_type'
                label={'Check Point Step Count'}
                size={'small'}
              />
            </Fragment>
          )}
          {consideredActivitiesList}
        </CheckCondition>

        {/* football_step */}
        <CheckCondition
          challengeType={[CH_TYPE.A]}
          bioType={[CH_BIO_TYPE.FOOTBALL_STEP]}
          values={formik.values}
        >
          <Input
            formik={formik}
            name='dailymaxstepscnt'
            label='Daily Max Steps Counted'
            minValue={0}
            type='number'
          />
          <SelectBox
            list={challengeCheckList.rank_type}
            formik={formik}
            name={`rank_type`}
            value={formik?.values?.rank_type}
            label='Rank Type'
            optionKey='name'
            required
            mb={'0'}
          />
          <RadioButton
            formik={formik}
            list={challengeCheckList.countstepswith}
            name='countstepswith'
            label={'Allowed Data Source(s)'}
            required
            size={'small'}
          />
          <RadioButton
            formik={formik}
            list={challengeCheckList.ft_average_per_week}
            name='ft_average_per_week'
            label={'Challenge Count Type'}
            required
            size={'small'}
          />
          {formik.values.ft_average_per_week === 2 && (
            <Fragment>
              <CheckPointValue
                label='Multiple Check Point'
                formik={formik}
                name={'checklevel'}
                value={formik.values.checklevel}
              />
              <RadioButton
                formik={formik}
                list={challengeCheckList.checkpointstep_type}
                name='checkpointstep_type'
                label={'Check Point Step Count'}
                size={'small'}
              />
            </Fragment>
          )}
          {consideredActivitiesList}
          <FootballWeekSteps
            label='Week: Walk/Run'
            formik={formik}
            value={formik.values.weeksteps}
            name='weeksteps'
            addButton={false}
          />
          <Stack
            direction={{ sm: 'column', md: 'row' }}
            gap={{ xs: '16px', md: '24px' }}
          >
            <Input
              formik={formik}
              name='numberofsteps'
              label='Number Of Steps'
              type='number'
              minValue={0}
            />
            <Input
              formik={formik}
              name='yard'
              label='Number Of Yards'
              type='number'
              minValue={0}
            />
          </Stack>
          <ControlledCheckbox
            formik={formik}
            label='No Limit'
            name='is_nolimit'
            tooltip={false}
          />
          <RadioButton
            formik={formik}
            list={challengeCheckList.yardfrequency}
            name='yardfrequency'
            label={'Yard Earning Frequency'}
            size={'small'}
          />
          <RadioButton
            formik={formik}
            list={challengeCheckList.individualmeetgoal}
            name='individualmeetgoal'
            label={'All Individuals Required To Meet Goal'}
            size={'small'}
          />
        </CheckCondition>

        {/* fitness */}
        <CheckCondition
          challengeType={[CH_TYPE.A]}
          bioType={[CH_BIO_TYPE.FITNESS]}
          values={formik.values}
        >
          <Input
            formik={formik}
            name='ftns_activity_limit'
            label='Number Of Activities Per Week'
            minValue={0}
            type='number'
          />
          <Stack>
            <ControlledCheckbox
              formik={formik}
              label='Open Challenge'
              name='is_ftns_activity_limit'
              tooltip={false}
            />
            <ControlledCheckbox
              formik={formik}
              label='Customized Challenge'
              name='is_ftns_activity_custome'
              tooltip={false}
            />
          </Stack>
        </CheckCondition>

        {/* Hydrate */}
        <CheckCondition
          challengeType={[CH_TYPE.A]}
          bioType={[CH_BIO_TYPE.HYDRATE]}
          values={formik.values}
        >
          <Input
            formik={formik}
            name='oz_water_per_day'
            label='Number Of Oz Per Day'
            minValue={0}
            type='number'
          />
          <ControlledCheckbox
            formik={formik}
            label='Make This A Requirement Per Day'
            name='is_oz_meet_require_day'
            tooltip={false}
          />
          {formik.values.is_oz_meet_require_day == 1 && (
            <Input
              formik={formik}
              name='oz_meet_require_day'
              label='For How Many Days?'
              minValue={0}
              type='number'
            />
          )}
        </CheckCondition>

        {/* Trek_Step */}
        <CheckCondition
          challengeType={[CH_TYPE.A]}
          bioType={[CH_BIO_TYPE.TREK_STEP]}
          values={formik.values}
        >
          <Typography color={'var(--placeholder-text-color)'}>
            {t('Set Goal For Total Challenge Participants')}
          </Typography>
          <Stack
            direction={{ sm: 'column', md: 'row' }}
            gap={{ xs: '16px', md: '24px' }}
          >
            <Input
              formik={formik}
              name='tr_totalgoalvalue'
              label='Value'
              type='number'
              minValue={0}
            />
            <SelectBox
              list={challengeCheckList.checkpointtype}
              formik={formik}
              name={`tr_totalgoaltype`}
              value={formik?.values?.tr_totalgoaltype}
              label='Type'
              optionKey='name'
              disableClearable
              mb={'0'}
            />
          </Stack>
          {/* </Stack> */}
          <RadioButton
            formik={formik}
            list={challengeCheckList.tr_goaltype}
            name='tr_goaltype'
            label={'Select Goal Type'}
            size={'small'}
            required
          />
          {formik.values.tr_goaltype === 2 && (
            <CommitmentPoints
              label='Multiple Commitment Levels'
              name={'treklevel'}
              value={formik.values.treklevel}
              formik={formik}
            />
          )}
          {formik.values.tr_goaltype === 1 && (
            <Input
              formik={formik}
              name='numberofsteps'
              label='Set Daily Goal For Challenge Participants'
              type='number'
              minValue={0}
            />
          )}
          <CheckBoxGroup
            list={leaderBoardSettings}
            onClick={(newList: any) => {
              _map(newList, (item) => {
                formik.setFieldValue(item.key, item.isCheck);
              });
            }}
            direction='column'
            labelDirection='column'
            label='Leaderboard Setting'
            gap='0'
          />
        </CheckCondition>

        {/* move more */}
        <CheckCondition
          challengeType={[CH_TYPE.A]}
          bioType={[CH_BIO_TYPE.MOVE_MORE]}
          values={formik.values}
        >
          <ControlledCheckbox
            formik={formik}
            label='Exclude Weekends'
            name='is_set_weekend'
            tooltip={false}
          />
          <SelectBox
            list={challengeCheckList.move_more_rank_type}
            formik={formik}
            name={`rank_type`}
            value={formik?.values?.rank_type}
            label='Layout Based On'
            optionKey='name'
            mb={'0'}
            disableClearable
          />
          <Input
            formik={formik}
            name='numberofsteps'
            label='Set Weekly Minimum Goal For Challenge Participants'
            minValue={1}
            type='number'
            required
          />
          <RadioButton
            formik={formik}
            list={challengeCheckList.countstepswith}
            name='countstepswith'
            label={'Allowed Data Source(s)'}
            required
            size={'small'}
          />
          <RadioButton
            formik={formik}
            list={challengeCheckList.move_more_tr_goaltype}
            name='tr_goaltype'
            label={'Weekly Goal Based On'}
            size={'small'}
          />
          <RadioButton
            formik={formik}
            list={challengeCheckList.move_more_display}
            name='move_more_display'
            label={'Visibility (Locations/Week)'}
            size={'small'}
          />
          <ControlledCheckbox
            formik={formik}
            label='Automatic Registration Email Confirmation'
            name='is_mail'
            tooltip={false}
          />
          <ControlledCheckbox
            formik={formik}
            label='Individual Leaderboard'
            name='leaderboard_setting'
            tooltip={false}
          />
        </CheckCondition>

        {/* Sleep */}
        <CheckCondition
          challengeType={[CH_TYPE.A]}
          bioType={[CH_BIO_TYPE.SLEEP_TRACKING]}
          values={formik.values}
        >
          <HourPicker
            formik={formik}
            name='sleeptime'
            placeHolder={'hh:mm'}
            label='Number of Hour And Minute Per Day'
            onChange={(value: any) => {
              const time = getTimeFormat(value, 'H:m');
              if (time === 'Invalid date') {
                formik.setFieldValue('numberofsteps', 0);
                formik.setFieldValue('dailymaxstepscnt', 0);
                return;
              }
              const newValue = time.split(':');
              formik.setFieldValue(
                'numberofsteps',
                parseInt(newValue[0] ?? '0')
              );
              formik.setFieldValue(
                'dailymaxstepscnt',
                parseInt(newValue[1] ?? '0')
              );
            }}
          />
          <ControlledCheckbox
            formik={formik}
            label='Make This A Requirement Per Day'
            name='is_oz_meet_require_day'
            tooltip={false}
          />
          {formik.values.is_oz_meet_require_day == 1 && (
            <Input
              formik={formik}
              name='oz_meet_require_day'
              label='For How Many Days?'
              minValue={0}
              type='number'
            />
          )}
        </CheckCondition>

        {/* relay race */}
        <CheckCondition
          challengeType={[CH_TYPE.A]}
          bioType={[CH_BIO_TYPE.RELAY_RACE]}
          values={formik.values}
        >
          <SelectBox
            list={challengeCheckList.race_type}
            formik={formik}
            name={`race_type`}
            value={formik?.values?.race_type}
            label='Goal Is Based On'
            optionKey='name'
            disableClearable
            required
            mb={'0'}
          />
          <Input
            formik={formik}
            name='time_elapsed'
            label='Time Elapsed (Minutes)'
            minValue={1}
            required
            type='number'
          />
          <RadioButton
            formik={formik}
            list={challengeCheckList.group_status}
            name='requirement_base_on'
            label={'Do You Want The Step Goal To Be A Requirement?'}
            size={'small'}
          />
          <Stack>
            <ControlledCheckbox
              formik={formik}
              label='Hide Skip My Turn Button'
              name='hide_comment'
              tooltip={false}
            />
            <ControlledCheckbox
              formik={formik}
              label='Hide Start My Turn Button'
              name='hide_history'
              tooltip={false}
            />
          </Stack>
          <RadioButton
            formik={formik}
            list={challengeCheckList.group_status}
            name='auto_email'
            label={'Turn Auto Emails Off'}
            size={'small'}
            required
          />
          <Input
            formik={formik}
            name='dailymaxstepscnt'
            label='Daily Max Steps Counted'
            minValue={0}
            type='number'
          />
          <SelectBox
            list={challengeCheckList.race_rank_type}
            formik={formik}
            name={`rank_type`}
            value={formik?.values?.rank_type}
            label='Rank Type'
            optionKey='name'
            required
            mb={'0'}
          />
          <RadioButton
            formik={formik}
            list={challengeCheckList.countstepswith}
            name='countstepswith'
            label={'Allowed Data Source(s)'}
            required
            size={'small'}
          />
          {consideredActivitiesList}
        </CheckCondition>

        {/* miles challenge */}
        <CheckCondition
          challengeType={[CH_TYPE.A]}
          bioType={[CH_BIO_TYPE.MILE_LAYOUT]}
          values={formik.values}
        >
          <Input
            formik={formik}
            name='numberofsteps'
            label='Daily Miles Goal'
            minValue={0}
            type='number'
          />
          <Stack>
            <ControlledCheckbox
              formik={formik}
              label='Exclude Weekends'
              name='is_set_weekend'
              tooltip={false}
            />
            <ControlledCheckbox
              formik={formik}
              label='Based On Leaderboard Asking Popup'
              name='is_leaderboard_ask'
              tooltip={false}
            />
          </Stack>
          <Input
            formik={formik}
            name='dailymaxstepscnt'
            label='Daily Max Miles Counted'
            minValue={0}
            type='number'
          />
          <SelectBox
            list={challengeCheckList.miles_rank_type}
            formik={formik}
            name={`rank_type`}
            value={formik?.values?.rank_type}
            label='Rank Type'
            optionKey='name'
            required
            mb={'0'}
          />
          <RadioButton
            formik={formik}
            list={challengeCheckList.countstepswith}
            name='countstepswith'
            label={'Allowed Data Source(s)'}
            required
            size={'small'}
          />

          <CheckBoxGroup
            list={[
              {
                key: 's_cycling',
                name: 'Cycling',
                isCheck: 1,
                disabled: true,
              },
            ]}
            onClick={(newList: any) => {
              _map(newList, (item) => {
                formik.setFieldValue(item.key, item.isCheck);
              });
            }}
            direction='row'
            labelDirection='column'
            label='Considered Activities'
            gap='16px'
          />
        </CheckCondition>

        {/* random acts */}
        <CheckCondition
          challengeType={[CH_TYPE.A]}
          bioType={[CH_BIO_TYPE.RANDOM_ACTS]}
          values={formik.values}
        >
          <RadioButton
            formik={formik}
            list={challengeCheckList.random_requirement_base_on}
            name='requirement_base_on'
            label={'Requirements Based On'}
            size={'small'}
            required
          />
          <RadioButton
            formik={formik}
            list={challengeCheckList.goal_base_on}
            name='goal_base_on'
            label={'Goal Is Based On'}
            size={'small'}
            required
          />
          {formik.values.goal_base_on === 1 && (
            <RadioButton
              formik={formik}
              list={challengeCheckList.goalbasefrquency}
              name='goalbasefrquency'
              label={'Goal Average Fequency'}
              size={'small'}
            />
          )}
          <Input
            formik={formik}
            name='total_enter_token'
            label='Enter Token'
            type='number'
            required
          />
          <RadioButton
            formik={formik}
            list={challengeCheckList.group_status}
            name='max_num_of_token'
            label={'Would You Like A Max Number Of Tokens?'}
            size={'small'}
            required
          />
          {formik.values.max_num_of_token === 1 && (
            <Input
              formik={formik}
              name='max_num_of_enter_token'
              label='Enter Max Token'
              type='number'
              required
            />
          )}
          <RadioButton
            formik={formik}
            list={whocanreceiveatoken}
            name='whocanreceiveatoken'
            label={'Who Can Receive A Token?'}
            size={'small'}
          />
        </CheckCondition>

        {/* football Biometric */}
        <CheckCondition
          challengeType={[CH_TYPE.B]}
          bioType={[CH_BIO_TYPE.FOOTBALL]}
          values={formik.values}
        >
          <Stack
            direction={{ sm: 'column', md: 'row' }}
            gap={{ xs: '16px', md: '24px' }}
          >
            <Input
              formik={formik}
              name='yard'
              label='Yards(s)'
              type='number'
              minValue={0}
              showStartIcon={
                <Typography color={'var(--placeholder-text-color)'}>
                  {t('1 Lbs =')}
                </Typography>
              }
            />
          </Stack>
          <RadioButton
            formik={formik}
            list={challengeBRankType}
            name='rank_type'
            label={'Rank Type'}
            size={'small'}
            required
          />
        </CheckCondition>

        {/* Weight Progress  */}
        <CheckCondition
          challengeType={[CH_TYPE.B]}
          bioType={[
            CH_BIO_TYPE.WEIGHT_PROGRESS,
            CH_BIO_TYPE.WEIGHT_PROGRESS_WITHOUT_TEAM,
          ]}
          values={formik.values}
        >
          <CheckCondition
            challengeType={[CH_TYPE.B]}
            bioType={[CH_BIO_TYPE.WEIGHT_PROGRESS]}
            values={formik.values}
          >
            <RadioButton
              formik={formik}
              list={challengeCheckList.yesNo}
              name='display_ranking'
              label={'Display Ranking'}
              size={'small'}
              required
            />
          </CheckCondition>
          <RadioButton
            formik={formik}
            list={challengeCheckList.team}
            name='weight_insert_date'
            label={'Date Range For Weight Insert'}
            size={'small'}
            required
          />
          {formik.values.weight_insert_date === 1 ? (
            <Fragment>
              <Stack
                direction={{ sm: 'column', md: 'row' }}
                gap={{ xs: '16px', md: '24px' }}
              >
                <DatePicker
                  formik={formik}
                  name='rangestartdate'
                  label='What Is The Required Date Range For The First Weight In?'
                  onOpen={() => {
                    if (
                      moment(formik.values.rangestartdate).isSameOrBefore(
                        moment()
                      )
                    ) {
                      formik.setFieldValue('rangestartdate', moment());
                    }
                  }}
                  disablePast
                  required
                />
                <DatePicker
                  formik={formik}
                  name='rangeenddate'
                  label='What Is The Required Date Range For The First Last Weight In?'
                  required
                />
              </Stack>
              <Stack
                direction={{ sm: 'column', md: 'row' }}
                gap={{ xs: '16px', md: '24px' }}
              >
                <DatePicker
                  formik={formik}
                  name='s_rangestartdate'
                  label='What Is The Required Date Range For The Second Weight In?'
                  onOpen={() => {
                    if (
                      formik.values.s_rangestartdate &&
                      moment(formik.values.s_rangestartdate).isSameOrBefore(
                        moment()
                      )
                    ) {
                      formik.setFieldValue('s_rangestartdate', moment());
                    }
                  }}
                  disablePast
                  required
                />
                <DatePicker
                  formik={formik}
                  name='s_rangeenddate'
                  label='What Is The Required Date Range For The Second Last Weight In?'
                  required
                />
              </Stack>
            </Fragment>
          ) : (
            <DatePicker
              formik={formik}
              name='backdating_frequency'
              label='Backdating Frequency'
            />
          )}
          <RadioButton
            formik={formik}
            list={challengeBRankType}
            name='rank_type'
            label={'Rank Type'}
            size={'small'}
            required
          />
        </CheckCondition>

        {/* random act */}
        <CheckCondition
          challengeType={[CH_TYPE.A]}
          bioType={[CH_BIO_TYPE.RANDOM_ACTS]}
          values={formik.values}
        >
          <RadioButton
            formik={formik}
            list={challengeCheckList.group_status}
            name='hide_comment'
            label={'Do You Want Comment?'}
            size={'small'}
            required
          />
          {formik.values.hide_comment === 1 && (
            <RadioButton
              formik={formik}
              list={challengeCheckList.group_status}
              name='comment'
              label={'Comment Required?'}
              size={'small'}
              required
            />
          )}
          <RadioButton
            formik={formik}
            list={challengeCheckList.group_status}
            name='hide_history'
            label={'Hide History'}
            size={'small'}
            required
          />
          <RadioButton
            formik={formik}
            list={challengeCheckList.group_status}
            name='hide_leaderboard'
            label={'Hide Leaderboard'}
            size={'small'}
            required
          />
          <RadioButton
            formik={formik}
            list={challengeCheckList.group_status}
            name='auto_email'
            label={'Auto Email For Receiving A Token'}
            size={'small'}
            required
          />
        </CheckCondition>

        {/* recipe */}
        <CheckCondition
          challengeType={[CH_TYPE.R]}
          bioType={[CH_BIO_TYPE.RECIPE]}
          values={formik.values}
        >
          <CheckBoxGroup
            list={recipeCheckBox}
            onClick={(newList: any) => {
              _map(newList, (item) => {
                formik.setFieldValue(item.key, item.isCheck);
              });
            }}
            direction='column'
            gap='16px'
          />
        </CheckCondition>

        {/* healthy habit */}
        <CheckCondition
          challengeType={[CH_TYPE.H]}
          bioType={[CH_BIO_TYPE.HEALTHY_HABIT_WEEK_LAYOUT]}
          values={formik.values}
        >
          {formik.values.requirementbased === 1 && (
            <Fragment>
              <ControlledCheckbox
                formik={formik}
                label='All Activity Wise Complete'
                name='is_all_activities'
                tooltip={false}
              />
              {formik.values.is_all_activities === 1 && (
                <Input
                  formik={formik}
                  name='enteratotalactivity'
                  label='Enter Total Number of Activities Required for the Entire Challenge'
                  type='number'
                  minValue={1}
                  required
                />
              )}
            </Fragment>
          )}
          <RadioButton
            formik={formik}
            list={challengeCheckList.yesNo}
            name='date_validation_setting'
            label={'Date Range Validation'}
            size={'small'}
          />
          <CheckBoxGroup
            list={healthyHabitChallenge}
            onClick={(newList: any) => {
              _map(newList, (item) => {
                formik.setFieldValue(item.key, item.isCheck);
              });
            }}
            direction='column'
            gap='16px'
          />

          <SelectBox
            list={challengeCheckList.is_nolimit}
            formik={formik}
            name={`is_nolimit`}
            value={_find(challengeCheckList.is_nolimit, {
              id: formik.values.is_nolimit,
            })}
            onChange={(value: any) => {
              formik.setFieldValue('is_nolimit', value.id);
            }}
            label='Tasks Considered As'
            optionKey='name'
            disableClearable
            mb={'0'}
          />
        </CheckCondition>

        {/* healthy habit activity */}
        <CheckCondition
          challengeType={[CH_TYPE.H]}
          bioType={[CH_BIO_TYPE.HEALTHY_HABIT_ACTIVITY_LAYOUT]}
          values={formik.values}
        >
          <ControlledCheckbox
            formik={formik}
            label='Mark Auto Complete Manually'
            name='bingo_self'
            tooltip={false}
          />
          <Stack
            direction={{ sm: 'column', md: 'row' }}
            gap={{ xs: '16px', md: '24px' }}
          >
            <Input
              formik={formik}
              name='tr_totalgoalvalue'
              label='Value'
              type='number'
              minValue={0}
            />
            <SelectBox
              list={challengeCheckList.healthy_totalgoaltype}
              formik={formik}
              name={`tr_totalgoaltype`}
              value={formik?.values?.tr_totalgoaltype}
              label='Type'
              optionKey='name'
              disableClearable
              mb={'0'}
            />
          </Stack>
        </CheckCondition>

        {/* bingo layout */}
        <CheckCondition
          challengeType={[CH_TYPE.H]}
          bioType={[CH_BIO_TYPE.BINGO_LAYOUT]}
          values={formik.values}
        >
          <Input
            formik={formik}
            name='square_complete_limit'
            label='How Many Square Required To Complete Specifc Card?'
            minValue={0}
            type='number'
          />
          <Input
            formik={formik}
            name='card_complete_limit'
            label='How Many Cards Required To Complete This Challenge?'
            minValue={0}
            type='number'
          />
          <Input
            formik={formik}
            name='last_week_grows_day'
            label='Last Week Grace Day'
            minValue={0}
            type='number'
          />
          <Stack>
            <ControlledCheckbox
              formik={formik}
              label='Mark Card Based On Week'
              name='card_week_relation'
              tooltip={false}
            />
            {formik.values.card_week_relation === 0 && (
              <ControlledCheckbox
                formik={formik}
                label='Hide Week Label'
                name='is_hide_daylabel'
                tooltip={false}
              />
            )}
            <ControlledCheckbox
              formik={formik}
              label='Mark Auto Complete'
              name='bingo_self'
              tooltip={false}
            />
          </Stack>
          <RadioButton
            formik={formik}
            list={challengeCheckList.accessibility}
            name='accessibility'
            label={'Accessibility'}
            size={'small'}
          />
          <RadioButton
            formik={formik}
            list={challengeCheckList.bingo_frequency}
            name='yardfrequency'
            label={'Frequency'}
            size={'small'}
          />
          {formik.values.yardfrequency !== 'unlimited' && (
            <Input
              formik={formik}
              name='yard'
              label='Frequency Limit'
              minValue={0}
              type='number'
            />
          )}
        </CheckCondition>

        {/* date */}
        {/* for healthy habit activity layout condition because  */}
        <CheckCondition
          challengeType={[CH_TYPE.H]}
          bioType={[
            CH_BIO_TYPE.HEALTHY_HABIT_ACTIVITY_LAYOUT,
            CH_BIO_TYPE.HEALTHY_HABIT_WEEK_LAYOUT,
          ]}
          values={formik.values}
        >
          {formik.values.bio_challenge_type ===
            CH_BIO_TYPE.HEALTHY_HABIT_WEEK_LAYOUT && (
            <DatePicker
              formik={formik}
              name='reg_end_date'
              label='Registration End Date'
              required
            />
          )}
          {formik.values.bio_challenge_type ===
            CH_BIO_TYPE.HEALTHY_HABIT_ACTIVITY_LAYOUT && (
            <Fragment>
              <Stack
                direction={{ sm: 'column', md: 'row' }}
                gap={{ xs: '16px', md: '24px' }}
              >
                <DatePicker
                  formik={formik}
                  name='start_date'
                  label='Challenge Start Date'
                  minDate={moment().subtract(20, 'days')}
                  onOpen={() => {
                    const date = moment().subtract(20, 'days');
                    if (moment(formik.values.start_date).isSameOrBefore(date)) {
                      formik.setFieldValue('start_date', date);
                    }
                  }}
                  onChange={handleChangeStartDate}
                  required
                />
                {formik.values.ft_average_per_week !== 2 && (
                  <DatePicker
                    formik={formik}
                    name='end_date'
                    label='Challenge End Date'
                    required
                  />
                )}
              </Stack>
              <Stack
                direction={{ sm: 'column', md: 'row' }}
                gap={{ xs: '16px', md: '24px' }}
              >
                <DatePicker
                  formik={formik}
                  name='reg_start_date'
                  label='Registration Start Date'
                  required
                />
                <DatePicker
                  formik={formik}
                  name='reg_end_date'
                  label='Registration End Date'
                  required
                />
              </Stack>
            </Fragment>
          )}
        </CheckCondition>
        <CheckCondition
          challengeType={[CH_TYPE.A, CH_TYPE.B, CH_TYPE.E, CH_TYPE.R]}
          bioType={[
            CH_BIO_TYPE.STEP,
            CH_BIO_TYPE.FITNESS,
            CH_BIO_TYPE.HYDRATE,
            CH_BIO_TYPE.TREK_STEP,
            CH_BIO_TYPE.MOVE_MORE,
            CH_BIO_TYPE.SLEEP_TRACKING,
            CH_BIO_TYPE.RELAY_RACE,
            CH_BIO_TYPE.MILE_LAYOUT,
            CH_BIO_TYPE.RANDOM_ACTS,
            CH_BIO_TYPE.FOOTBALL,
            CH_BIO_TYPE.WEIGHT_PROGRESS,
            CH_BIO_TYPE.WEIGHT_PROGRESS_WITHOUT_TEAM,
          ]}
          values={formik.values}
        >
          <Stack
            direction={{ sm: 'column', md: 'row' }}
            gap={{ xs: '16px', md: '24px' }}
          >
            <DatePicker
              formik={formik}
              name='start_date'
              label='Challenge Start Date'
              minDate={moment().subtract(20, 'days')}
              onOpen={() => {
                const date = moment().subtract(20, 'days');
                if (moment(formik.values.start_date).isSameOrBefore(date)) {
                  formik.setFieldValue('start_date', date);
                }
              }}
              onChange={handleChangeStartDate}
              required
            />
            {formik.values.ft_average_per_week !== 2 && (
              <DatePicker
                formik={formik}
                name='end_date'
                label='Challenge End Date'
                required
              />
            )}
          </Stack>
          <Stack
            direction={{ sm: 'column', md: 'row' }}
            gap={{ xs: '16px', md: '24px' }}
          >
            <DatePicker
              formik={formik}
              name='reg_start_date'
              label='Registration Start Date'
              required
            />
            <DatePicker
              formik={formik}
              name='reg_end_date'
              label='Registration End Date'
              required
            />
          </Stack>
        </CheckCondition>
        <CheckCondition
          challengeType={[CH_TYPE.A, CH_TYPE.H]}
          bioType={[CH_BIO_TYPE.OLYMPICS, CH_BIO_TYPE.BINGO_LAYOUT]}
          values={formik.values}
        >
          <DatePicker
            formik={formik}
            name='reg_end_date'
            label='Registration End Date'
            required
          />
        </CheckCondition>

        <Grid container spacing={'24px'}>
          <Grid size={{ xs: 12, md: 6 }}>
            <DatePicker
              formik={formik}
              name='deactive_date'
              label='Deactivation Date'
            />
          </Grid>
          <Grid size={{ xs: 12, md: 6 }}>
            <TimePicker
              formik={formik}
              name='deactive_time'
              label='Deactivation Time'
            />
          </Grid>
        </Grid>
      </CustomCard>

      {/* team */}
      <CheckCondition
        challengeType={[CH_TYPE.A, CH_TYPE.B]}
        bioType={[
          CH_BIO_TYPE.STEP,
          CH_BIO_TYPE.HYDRATE,
          CH_BIO_TYPE.TREK_STEP,
          CH_BIO_TYPE.FOOTBALL_STEP,
          CH_BIO_TYPE.MOVE_MORE,
          CH_BIO_TYPE.SLEEP_TRACKING,
          CH_BIO_TYPE.RELAY_RACE,
          CH_BIO_TYPE.MILE_LAYOUT,
          CH_BIO_TYPE.RANDOM_ACTS,
          CH_BIO_TYPE.FOOTBALL,
          CH_BIO_TYPE.WEIGHT_PROGRESS,
          CH_BIO_TYPE.WEIGHT_PROGRESS_WITHOUT_TEAM,
        ]}
        values={formik.values}
      >
        {formik.values.team === 1 && (
          <Grid container spacing={3}>
            <Grid
              size={{
                xs: 12,
                sm: 12,
                md:
                  formik.values.team === 1 &&
                  formik.values.bio_challenge_type !== CH_BIO_TYPE.RELAY_RACE &&
                  formik.values.bio_challenge_type !==
                    CH_BIO_TYPE.RANDOM_ACTS &&
                  formik.values.bio_challenge_type !== CH_BIO_TYPE.FOOTBALL
                    ? 4
                    : 12,
              }}
            >
              <CustomCard
                IncardTitle={'Team Settings'}
                backgroundColor='var(--theme-opacity-4)'
                mb={'0'}
                height={'100%'}
              >
                <RadioButton
                  formik={formik}
                  list={challengeCheckList.yesNo}
                  name='lock_teams'
                  label={'Lock Teams'}
                  size={'small'}
                  required
                />
                <RadioButton
                  formik={formik}
                  list={challengeCheckList.team_created_from}
                  name='team_created_from'
                  label={'Team Creation Process From'}
                  size={'small'}
                  required
                />
                <RadioButton
                  formik={formik}
                  list={challengeCheckList.join_team_status}
                  name='join_team_status'
                  label={'Only Allow Team Members To Be Invited Onto Teams'}
                  size={'small'}
                  required
                />
              </CustomCard>
            </Grid>
            {formik.values.bio_challenge_type !== CH_BIO_TYPE.RELAY_RACE &&
              formik.values.bio_challenge_type !== CH_BIO_TYPE.RANDOM_ACTS &&
              formik.values.bio_challenge_type !== CH_BIO_TYPE.FOOTBALL && (
                <Grid size={{ xs: 12, sm: 12, md: 4 }}>
                  <CustomCard
                    IncardTitle={'Group Settings'}
                    backgroundColor='var(--theme-opacity-4)'
                    mb={'0'}
                    height={'100%'}
                  >
                    <RadioButton
                      formik={formik}
                      list={challengeCheckList.group_status}
                      name='group_status'
                      label={'Do You Want To Have Groups?'}
                      size={'small'}
                      required
                    />
                    {formik.values.group_status === 1 && (
                      <RadioButton
                        formik={formik}
                        list={
                          formik.values.bio_challenge_type ===
                          CH_BIO_TYPE.HYDRATE
                            ? challengeCheckList.hydrate_group_order
                            : formik.values.bio_challenge_type ===
                              CH_BIO_TYPE.MILE_LAYOUT
                            ? challengeCheckList.miles_group_order
                            : formik.values.bio_challenge_type ===
                                CH_BIO_TYPE.WEIGHT_PROGRESS ||
                              formik.values.bio_challenge_type ===
                                CH_BIO_TYPE.WEIGHT_PROGRESS_WITHOUT_TEAM
                            ? challengeCheckList.weight_group_order
                            : formik.values.bio_challenge_type ===
                              CH_BIO_TYPE.SLEEP_TRACKING
                            ? challengeCheckList.sleep_group_order
                            : challengeCheckList.group_order
                        }
                        name='group_order'
                        label={'Groups Order'}
                        size={'small'}
                        required
                      />
                    )}
                  </CustomCard>
                </Grid>
              )}
            <Grid size={{ xs: 12, sm: 12, md: 4 }}>
              <CustomCard
                IncardTitle={'Visual Settings'}
                backgroundColor='var(--theme-opacity-4)'
                mb={'0'}
                height={'100%'}
              >
                <RadioButton
                  formik={formik}
                  list={challengeCheckList.streak_setting}
                  name='streak_setting'
                  label={'Activate streak setting for users?'}
                  size={'small'}
                />
                <RadioButton
                  formik={formik}
                  list={challengeCheckList.difficulty_setting}
                  name='difficulty_setting'
                  label={'Activate difficulty setting for users?'}
                  size={'small'}
                />
                {formik.values.difficulty_setting === 1 && (
                  <RadioButton
                    formik={formik}
                    list={challengeCheckList.difficulty_type}
                    name='difficulty'
                    label={'Select Difficulty Level'}
                    size={'small'}
                  />
                )}
                <RadioButton
                  formik={formik}
                  list={challengeCheckList.tags_setting}
                  name='tags_setting'
                  label={'Activate Tags setting for users?'}
                  size={'small'}
                />
                {formik.values.tags_setting === 1 && (
                  <Grid container spacing={'24px'} alignItems='center'>
                    <Grid size={{ xs: 10, md: 10 }}>
                      {formik.values.add_tags === 1 ? (
                        <SelectBox
                          list={tagsList || []}
                          formik={formik}
                          name={`select_tags`}
                          value={formik?.values?.select_tags}
                          label='Select Tags'
                          mb={'0'}
                          optionKey={'labels'}
                          multiple
                          loading={tagsListLoading}
                          onDropdownOpen={() => {
                            handleGetTagsList();
                          }}
                        />
                      ) : (
                        <Input
                          formik={formik}
                          name='add_tags_value'
                          value={formik.values.add_tags_value}
                          label='Enter Tag'
                          placeholder='e.g. Health, Fitness'
                          required
                        />
                      )}
                    </Grid>
                    <Grid size={{ xs: 2, md: 2 }}>
                      <IconButtonStyled
                        className='clear-icon'
                        aria-label='clear'
                        onClick={() =>
                          formik.setFieldValue(
                            'add_tags',
                            formik.values.add_tags === 1 ? 0 : 1
                          )
                        }
                      >
                        {formik.values.add_tags === 1 ? (
                          <AddCircleOutlineIcon />
                        ) : (
                          <HighlightOffIcon />
                        )}
                      </IconButtonStyled>
                    </Grid>
                    {formik.values.add_tags === 0 && (
                      <Stack direction={'row'} gap={'14px'} flexWrap={'wrap'}>
                        <ButtonStyled
                          formik={formik}
                          effect='progress'
                          text={'Add Tag'}
                          loading={addTagsListLoading}
                          onClick={handleAddTag}
                        />
                        <ButtonStyled
                          className='outline-primary'
                          text='Reset'
                          onClick={() => {
                            formik.setFieldValue('add_tags_value', '');
                          }}
                        />
                      </Stack>
                    )}
                  </Grid>
                )}
              </CustomCard>
            </Grid>
          </Grid>
        )}
      </CheckCondition>
      <CheckCondition
        challengeType={[CH_TYPE.A, CH_TYPE.B, CH_TYPE.E, CH_TYPE.R, CH_TYPE.H]}
        bioType={[
          CH_BIO_TYPE.OLYMPICS,
          CH_BIO_TYPE.FITNESS,
          CH_BIO_TYPE.BINGO_LAYOUT,
          CH_BIO_TYPE.HEALTHY_HABIT_WEEK_LAYOUT,
          CH_BIO_TYPE.HEALTHY_HABIT_ACTIVITY_LAYOUT,
          CH_BIO_TYPE.EXTERNAL_LINK,
          CH_BIO_TYPE.RECIPE,
          CH_BIO_TYPE.STEP,
          CH_BIO_TYPE.HYDRATE,
          CH_BIO_TYPE.TREK_STEP,
          CH_BIO_TYPE.FOOTBALL_STEP,
          CH_BIO_TYPE.MOVE_MORE,
          CH_BIO_TYPE.SLEEP_TRACKING,
          CH_BIO_TYPE.RELAY_RACE,
          CH_BIO_TYPE.MILE_LAYOUT,
          CH_BIO_TYPE.RANDOM_ACTS,
          CH_BIO_TYPE.FOOTBALL,
          CH_BIO_TYPE.WEIGHT_PROGRESS,
          CH_BIO_TYPE.WEIGHT_PROGRESS_WITHOUT_TEAM,
        ]}
        values={formik.values}
      >
        {formik.values.team === 1 ? null : (
          <Grid container spacing={3}>
            <Grid size={{ xs: 12, sm: 12, md: 12 }}>
              <CustomCard
                IncardTitle={'Visual Settings'}
                backgroundColor='var(--theme-opacity-4)'
                mb={'0'}
                height={'100%'}
              >
                <RadioButton
                  formik={formik}
                  list={challengeCheckList.streak_setting}
                  name='streak_setting'
                  label={'Activate streak setting for users?'}
                  size={'small'}
                />
                <RadioButton
                  formik={formik}
                  list={challengeCheckList.difficulty_setting}
                  name='difficulty_setting'
                  label={'Activate difficulty setting for users?'}
                  size={'small'}
                />
                {formik.values.difficulty_setting === 1 && (
                  <RadioButton
                    formik={formik}
                    list={challengeCheckList.difficulty_type}
                    name='difficulty'
                    label={'Select Difficulty Level'}
                    size={'small'}
                  />
                )}
                <RadioButton
                  formik={formik}
                  list={challengeCheckList.tags_setting}
                  name='tags_setting'
                  label={'Activate Tags setting for users?'}
                  size={'small'}
                />
                {formik.values.tags_setting === 1 && (
                  <Grid container spacing={'24px'} alignItems='center'>
                    <Grid size={{ xs: 5, md: 5 }}>
                      {formik.values.add_tags === 1 ? (
                        <SelectBox
                          list={tagsList || []}
                          formik={formik}
                          name={`select_tags`}
                          value={formik?.values?.select_tags}
                          label='Select Tags'
                          mb={'0'}
                          optionKey={'labels'}
                          multiple
                          loading={tagsListLoading}
                          onDropdownOpen={() => {
                            handleGetTagsList();
                          }}
                        />
                      ) : (
                        <Input
                          formik={formik}
                          name='add_tags_value'
                          value={formik.values.add_tags_value}
                          label='Enter Tag'
                          placeholder='e.g. Health, Fitness'
                          required
                        />
                      )}
                    </Grid>
                    <Grid size={{ xs: 2, md: 2 }}>
                      <IconButtonStyled
                        className='clear-icon'
                        aria-label='clear'
                        onClick={() =>
                          formik.setFieldValue(
                            'add_tags',
                            formik.values.add_tags === 1 ? 0 : 1
                          )
                        }
                      >
                        {formik.values.add_tags === 1 ? (
                          <AddCircleOutlineIcon />
                        ) : (
                          <HighlightOffIcon />
                        )}
                      </IconButtonStyled>
                    </Grid>
                  </Grid>
                )}
                {formik.values.add_tags === 0 && (
                  <Stack direction={'row'} gap={'14px'} flexWrap={'wrap'}>
                    <ButtonStyled
                      formik={formik}
                      effect='progress'
                      text={'Add Tag'}
                      loading={addTagsListLoading}
                      onClick={handleAddTag}
                    />
                    <ButtonStyled
                      className='outline-primary'
                      text='Reset'
                      onClick={() => {
                        formik.setFieldValue('add_tags_value', '');
                      }}
                    />
                  </Stack>
                )}
              </CustomCard>
            </Grid>
          </Grid>
        )}
      </CheckCondition>
    </Fragment>
  );
};

export default ChallengeFields;
