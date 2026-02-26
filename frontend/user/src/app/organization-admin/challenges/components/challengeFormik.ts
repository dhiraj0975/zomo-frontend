import {
  CH_BIO_TYPE,
  CH_TYPE,
  EMPTY_ARRAY,
  EMPTY_STRING,
  NULL,
} from '@common/constants/defaults';
import { challengeCheckList } from '@common/mocks/challenges';
import { eligibilityList } from '@common/mocks/defaults';
import moment from 'moment';
import * as Yup from 'yup';

const checkType = (type: string[], condition: string) => {
  return type.includes(condition);
};

const dateValidation = {
  start_date: Yup.date()
    .typeError('Please enter a valid date in the format MM-DD-YYYY')
    .required('Challenge Start Date Is Required'),
  end_date: Yup.date()
    .typeError('Please enter a valid date in the format MM-DD-YYYY')
    .test(
      'is-after-startDate',
      'End date must be after beginning date',
      (value, context) => {
        const { start_date } = context.parent;
        if (start_date && value) {
          return moment(value).isSameOrAfter(moment(start_date));
        }
        return true;
      }
    )
    .required('Challenge End Date Is Required'),
  reg_start_date: Yup.date()
    .typeError('Please enter a valid date in the format MM-DD-YYYY')
    .required('Registration Start Date Is Required'),
  reg_end_date: Yup.date()
    .typeError('Please enter a valid date in the format MM-DD-YYYY')
    .test(
      'is-after-startDate',
      'End date must be after beginning date',
      (value, context) => {
        const { reg_start_date } = context.parent;
        if (reg_start_date && value) {
          return moment(value).isSameOrAfter(moment(reg_start_date));
        }
        return true;
      }
    )
    .required('Registration End Date Is Required'),
  deactive_date: Yup.date()
    .typeError('Please enter a valid date in the format MM-DD-YYYY')
    .nullable(),
};

const biometricsDateValidation = {
  rangestartdate: Yup.date()
    .typeError('Please enter a valid date in the format MM-DD-YYYY')
    .when(
      ['challenge_type', 'bio_challenge_type', 'weight_insert_date'],
      (condition, schema) =>
        checkType([CH_TYPE.B], condition[0]) &&
        checkType(
          [
            CH_BIO_TYPE.WEIGHT_PROGRESS,
            CH_BIO_TYPE.WEIGHT_PROGRESS_WITHOUT_TEAM,
          ],
          condition[1]
        ) &&
        condition[2] === 1
          ? schema.required('First Weight Start Date Is Required')
          : schema.notRequired()
    ),
  rangeenddate: Yup.date()
    .typeError('Please enter a valid date in the format MM-DD-YYYY')
    .test(
      'is-after-startDate',
      'End date must be after beginning date',
      (value, context) => {
        const { rangestartdate } = context.parent;
        if (rangestartdate && value) {
          return moment(value).isSameOrAfter(moment(rangestartdate));
        }
        return true;
      }
    )
    .when(
      ['challenge_type', 'bio_challenge_type', 'weight_insert_date'],
      (condition, schema) =>
        checkType([CH_TYPE.B], condition[0]) &&
        checkType(
          [
            CH_BIO_TYPE.WEIGHT_PROGRESS,
            CH_BIO_TYPE.WEIGHT_PROGRESS_WITHOUT_TEAM,
          ],
          condition[1]
        ) &&
        condition[2] === 1
          ? schema.required('First Weight End Date Is Required')
          : schema.notRequired()
    ),
  s_rangestartdate: Yup.date()
    .typeError('Please enter a valid date in the format MM-DD-YYYY')
    .when(
      ['challenge_type', 'bio_challenge_type', 'weight_insert_date'],
      (condition, schema) =>
        checkType([CH_TYPE.B], condition[0]) &&
        checkType(
          [
            CH_BIO_TYPE.WEIGHT_PROGRESS,
            CH_BIO_TYPE.WEIGHT_PROGRESS_WITHOUT_TEAM,
          ],
          condition[1]
        ) &&
        condition[2] === 1
          ? schema.required('Second Weight Start Date Is Required')
          : schema.notRequired()
    ),
  s_rangeenddate: Yup.date()
    .typeError('Please enter a valid date in the format MM-DD-YYYY')
    .test(
      'is-after-startDate',
      'End date must be after beginning date',
      (value, context) => {
        const { s_rangestartdate } = context.parent;
        if (s_rangestartdate && value) {
          return moment(value).isSameOrAfter(moment(s_rangestartdate));
        }
        return true;
      }
    )
    .when(
      ['challenge_type', 'bio_challenge_type', 'weight_insert_date'],
      (condition, schema) =>
        checkType([CH_TYPE.B], condition[0]) &&
        checkType(
          [
            CH_BIO_TYPE.WEIGHT_PROGRESS,
            CH_BIO_TYPE.WEIGHT_PROGRESS_WITHOUT_TEAM,
          ],
          condition[1]
        ) &&
        condition[2] === 1
          ? schema.required('Second Weight End Date Is Required')
          : schema.notRequired()
    ),
};

const teamValidation = {
  team: Yup.number().when(
    ['challenge_type', 'bio_challenge_type'],
    (condition, schema) =>
      checkType([CH_TYPE.A, CH_TYPE.B], condition[0]) &&
      (checkType(
        [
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
        ],
        condition[1]
      ) ||
        !condition[1])
        ? schema.required('Team Is Required')
        : schema.notRequired()
  ),
  teamsize: Yup.number().when(
    ['challenge_type', 'bio_challenge_type', 'team'],
    (condition, schema) =>
      checkType([CH_TYPE.A, CH_TYPE.B], condition[0]) &&
      (checkType(
        [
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
        ],
        condition[1]
      ) ||
        !condition[1]) &&
      condition[2] === 1
        ? schema.min(1).required('Team Size Is Required')
        : schema.notRequired()
  ),
  lock_teams: Yup.string().when(
    ['challenge_type', 'bio_challenge_type', 'team'],
    (condition, schema) =>
      checkType([CH_TYPE.A, CH_TYPE.B], condition[0]) &&
      (checkType(
        [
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
        ],
        condition[1]
      ) ||
        !condition[1]) &&
      condition[2] === 1
        ? schema.required('Lock Teams Is Required')
        : schema.notRequired()
  ),
  teamproctype: Yup.number().when(
    ['challenge_type', 'bio_challenge_type', 'team'],
    (condition, schema) =>
      checkType([CH_TYPE.A, CH_TYPE.B], condition[0]) &&
      (checkType(
        [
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
        ],
        condition[1]
      ) ||
        !condition[1]) &&
      condition[2] === 1
        ? schema.required('Team Process Type Is Required')
        : schema.notRequired()
  ),
  team_created_from: Yup.number().when(
    ['challenge_type', 'bio_challenge_type', 'team'],
    (condition, schema) =>
      checkType([CH_TYPE.A, CH_TYPE.B], condition[0]) &&
      (checkType(
        [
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
        ],
        condition[1]
      ) ||
        !condition[1]) &&
      condition[2] === 1
        ? schema.required('Team Creation Process From Is Required')
        : schema.notRequired()
  ),
  join_team_status: Yup.number().when(
    ['challenge_type', 'bio_challenge_type', 'team'],
    (condition, schema) =>
      checkType([CH_TYPE.A, CH_TYPE.B], condition[0]) &&
      (checkType(
        [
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
        ],
        condition[1]
      ) ||
        !condition[1]) &&
      condition[2] === 1
        ? schema.required(
            'Only Allow Team Members To Be Invited Onto Teams Is Required'
          )
        : schema.notRequired()
  ),
  group_status: Yup.number().when(
    ['challenge_type', 'bio_challenge_type', 'team'],
    (condition, schema) =>
      checkType([CH_TYPE.A, CH_TYPE.B], condition[0]) &&
      (checkType(
        [
          CH_BIO_TYPE.STEP,
          CH_BIO_TYPE.HYDRATE,
          CH_BIO_TYPE.TREK_STEP,
          CH_BIO_TYPE.FOOTBALL_STEP,
          CH_BIO_TYPE.MOVE_MORE,
          CH_BIO_TYPE.SLEEP_TRACKING,
          CH_BIO_TYPE.MILE_LAYOUT,
          CH_BIO_TYPE.WEIGHT_PROGRESS,
          CH_BIO_TYPE.WEIGHT_PROGRESS_WITHOUT_TEAM,
        ],
        condition[1]
      ) ||
        !condition[1]) &&
      condition[2] === 1
        ? schema.required('Group Status Is Required')
        : schema.notRequired()
  ),
  group_order: Yup.number().when(
    ['challenge_type', 'bio_challenge_type', 'team', 'group_status'],
    (condition, schema) =>
      checkType([CH_TYPE.A, CH_TYPE.B], condition[0]) &&
      (checkType(
        [
          CH_BIO_TYPE.STEP,
          CH_BIO_TYPE.HYDRATE,
          CH_BIO_TYPE.TREK_STEP,
          CH_BIO_TYPE.FOOTBALL_STEP,
          CH_BIO_TYPE.MOVE_MORE,
          CH_BIO_TYPE.SLEEP_TRACKING,
          CH_BIO_TYPE.MILE_LAYOUT,
          CH_BIO_TYPE.WEIGHT_PROGRESS,
          CH_BIO_TYPE.WEIGHT_PROGRESS_WITHOUT_TEAM,
        ],
        condition[1]
      ) ||
        !condition[1]) &&
      condition[2] === 1 &&
      condition[3] === 1
        ? schema.required('Group Order Is Required')
        : schema.notRequired()
  ),
};

export const validationSchema = Yup.object().shape({
  custom_cname: Yup.string().required('Custom Challenge Name Is Required'),
  eligibility: Yup.object().required('Eligible Is Required'),
  challenge_who: Yup.object().required('Who To Challenge Is Required'),
  invite_user: Yup.array().when(
    ['challenge_who', 'save_type'],
    (condition, schema) =>
      condition[0]?.id === 'indi' && condition[1] === 'activate'
        ? schema
            .min(1, 'Please Invite minimum 1 user')
            .required('Invite User Is Required')
        : schema.notRequired()
  ),
  rank_type: Yup.mixed().when(
    ['challenge_type', 'bio_challenge_type'],
    (condition, schema) =>
      checkType([CH_TYPE.A, CH_TYPE.B], condition[0]) &&
      (checkType(
        [
          CH_BIO_TYPE.STEP,
          CH_BIO_TYPE.FOOTBALL_STEP,
          CH_BIO_TYPE.RELAY_RACE,
          CH_BIO_TYPE.MOVE_MORE,
          CH_BIO_TYPE.MILE_LAYOUT,
          CH_BIO_TYPE.FOOTBALL,
        ],
        condition[1]
      ) ||
        !condition[1])
        ? schema.required('Rank Type Is Required')
        : schema.notRequired()
  ),
  ft_average_per_week: Yup.number().when(
    ['challenge_type', 'bio_challenge_type'],
    (condition, schema) =>
      checkType([CH_TYPE.A], condition[0]) &&
      (checkType([CH_BIO_TYPE.STEP, CH_BIO_TYPE.FOOTBALL_STEP], condition[1]) ||
        !condition[1])
        ? schema.required('Challenge Count Type Is Required')
        : schema.notRequired()
  ),
  consideredActivitiesFlag: Yup.mixed().when(
    ['challenge_type', 'bio_challenge_type'],
    (condition, schema) =>
      checkType([CH_TYPE.A], condition[0]) &&
      (checkType(
        [CH_BIO_TYPE.STEP, CH_BIO_TYPE.FOOTBALL_STEP, CH_BIO_TYPE.RELAY_RACE],
        condition[1]
      ) ||
        !condition[1])
        ? schema.test(
            'atLeastOne',
            'Please select at least one activity.',
            function () {
              const { s_steps, s_walking, s_running, s_cycling, s_swimming } =
                this.parent;
              return (
                s_steps || s_walking || s_running || s_cycling || s_swimming
              );
            }
          )
        : schema.notRequired()
  ),
  countstepswith: Yup.string().when(
    ['challenge_type', 'bio_challenge_type'],
    (condition, schema) =>
      checkType([CH_TYPE.A], condition[0]) &&
      (checkType(
        [
          CH_BIO_TYPE.STEP,
          CH_BIO_TYPE.FOOTBALL_STEP,
          CH_BIO_TYPE.RELAY_RACE,
          CH_BIO_TYPE.MILE_LAYOUT,
        ],
        condition[1]
      ) ||
        !condition[1])
        ? schema.required('Allowed Data Source(s) Is Required')
        : schema.notRequired()
  ),
  tr_goaltype: Yup.number().when(
    ['challenge_type', 'bio_challenge_type'],
    (condition, schema) =>
      checkType([CH_TYPE.A], condition[0]) &&
      checkType([CH_BIO_TYPE.TREK_STEP], condition[1])
        ? schema.required('Trek Goal Type Is Required')
        : schema.notRequired()
  ),
  numberofsteps: Yup.number().when(
    ['challenge_type', 'bio_challenge_type'],
    (condition, schema) =>
      checkType([CH_TYPE.A], condition[0]) &&
      checkType([CH_BIO_TYPE.MOVE_MORE], condition[1])
        ? schema
            .min(1)
            .required(
              'Weekly Minimum Goal For Challenge Participants Is Required'
            )
        : schema.notRequired()
  ),
  race_type: Yup.object().when(
    ['challenge_type', 'bio_challenge_type'],
    (condition, schema) =>
      checkType([CH_TYPE.A], condition[0]) &&
      checkType([CH_BIO_TYPE.RELAY_RACE], condition[1])
        ? schema.required('Goal Is Based On Is Required')
        : schema.notRequired()
  ),
  time_elapsed: Yup.number().when(
    ['challenge_type', 'bio_challenge_type'],
    (condition, schema) =>
      checkType([CH_TYPE.A], condition[0]) &&
      checkType([CH_BIO_TYPE.RELAY_RACE], condition[1])
        ? schema
            .required('Time Elapsed Is Required')
            .min(10, "Time Elapsed can't be less than 10")
        : schema.notRequired()
  ),
  sleeptime: Yup.date().nullable().typeError('Invalid Time'),
  goal_base_on: Yup.number().when(
    ['challenge_type', 'bio_challenge_type'],
    (condition, schema) =>
      checkType([CH_TYPE.A], condition[0]) &&
      checkType([CH_BIO_TYPE.RANDOM_ACTS], condition[1])
        ? schema.required('Goal Base On Is Required')
        : schema.notRequired()
  ),
  requirement_base_on: Yup.number().when(
    ['challenge_type', 'bio_challenge_type'],
    (condition, schema) =>
      checkType([CH_TYPE.A], condition[0]) &&
      checkType([CH_BIO_TYPE.RANDOM_ACTS], condition[1])
        ? schema.required('Requirement Base On Is Required')
        : schema.notRequired()
  ),
  total_enter_token: Yup.number().when(
    ['challenge_type', 'bio_challenge_type'],
    (condition, schema) =>
      checkType([CH_TYPE.A], condition[0]) &&
      checkType([CH_BIO_TYPE.RANDOM_ACTS], condition[1])
        ? schema.required('Total Enter Token Is Required')
        : schema.notRequired()
  ),
  max_num_of_token: Yup.number().when(
    ['challenge_type', 'bio_challenge_type'],
    (condition, schema) =>
      checkType([CH_TYPE.A], condition[0]) &&
      checkType([CH_BIO_TYPE.RANDOM_ACTS], condition[1])
        ? schema.required('Max Number Of Token Is Required')
        : schema.notRequired()
  ),
  max_num_of_enter_token: Yup.number().when(
    ['challenge_type', 'bio_challenge_type', 'max_num_of_token'],
    (condition, schema) =>
      checkType([CH_TYPE.A], condition[0]) &&
      checkType([CH_BIO_TYPE.RANDOM_ACTS], condition[1]) &&
      condition[2] === 1
        ? schema.required('Max Number Of Enter Token Is Required')
        : schema.notRequired()
  ),
  auto_email: Yup.string().when(
    ['challenge_type', 'bio_challenge_type'],
    (condition, schema) =>
      checkType([CH_TYPE.A], condition[0]) &&
      checkType([CH_BIO_TYPE.RELAY_RACE, CH_BIO_TYPE.RANDOM_ACTS], condition[1])
        ? schema.required('Auto Email Is Required')
        : schema.notRequired()
  ),
  hide_leaderboard: Yup.number().when(
    ['challenge_type', 'bio_challenge_type'],
    (condition, schema) =>
      checkType([CH_TYPE.A], condition[0]) &&
      checkType([CH_BIO_TYPE.RANDOM_ACTS], condition[1])
        ? schema.required('Hide Leaderboard Is Required')
        : schema.notRequired()
  ),
  hide_comment: Yup.number().when(
    ['challenge_type', 'bio_challenge_type'],
    (condition, schema) =>
      checkType([CH_TYPE.A], condition[0]) &&
      checkType([CH_BIO_TYPE.RANDOM_ACTS], condition[1])
        ? schema.required('Hide Comment Is Required')
        : schema.notRequired()
  ),
  comment: Yup.string().when(
    ['challenge_type', 'bio_challenge_type', 'hide_comment'],
    (condition, schema) =>
      checkType([CH_TYPE.A], condition[0]) &&
      checkType([CH_BIO_TYPE.RANDOM_ACTS], condition[1]) &&
      condition[2] === 1
        ? schema.required('Comment Is Required')
        : schema.notRequired()
  ),
  hide_history: Yup.number().when(
    ['challenge_type', 'bio_challenge_type'],
    (condition, schema) =>
      checkType([CH_TYPE.A], condition[0]) &&
      checkType([CH_BIO_TYPE.RANDOM_ACTS], condition[1])
        ? schema.required('Hide History Is Required')
        : schema.notRequired()
  ),
  external_link: Yup.string()
    .url('Invalid URL')
    .when(['challenge_type'], (condition, schema) =>
      checkType([CH_TYPE.E], condition[0])
        ? schema.required('External Link Is Required')
        : schema.notRequired()
    ),
  enteratotalactivity: Yup.number().when(
    ['challenge_type', 'is_all_activities'],
    (condition, schema) =>
      checkType([CH_TYPE.H], condition[0]) && condition[1] === 1
        ? schema.required('A Total Activity Is Required')
        : schema.notRequired()
  ),
  ...biometricsDateValidation,
  ...dateValidation,
  ...teamValidation,
});

export const initialValues = {
  save_type: EMPTY_STRING,
  challenge_id: NULL,
  invite_user: EMPTY_ARRAY,
  loc_id: EMPTY_ARRAY,
  dpt_id: EMPTY_ARRAY,
  bio_challenge_type: EMPTY_STRING,
  challenge_type: EMPTY_STRING,
  custom_cname: EMPTY_STRING,
  custom_logo: NULL,
  custom_desc: EMPTY_STRING,
  eligibility: eligibilityList[0],
  challenge_who: challengeCheckList.whoToChallege[0],
  is_set_weekend: 0,
  is_leaderboard_ask: 0,
  requirement_base_on: challengeCheckList.group_status[1]?.value,
  goal_base_on: challengeCheckList.goal_base_on[0]?.value,
  goalbasefrquency: '',
  total_enter_token: '',
  max_num_of_token: challengeCheckList.group_status[1]?.value,
  max_num_of_enter_token: NULL,
  race_type: challengeCheckList.race_type[0],
  numberofsteps: NULL,
  sleeptime: NULL,
  time_elapsed: NULL,
  hide_comment: 0,
  comment: challengeCheckList.group_status[0]?.value,
  hide_history: 0,
  auto_email: challengeCheckList.group_status[1]?.value,
  dailymaxstepscnt: NULL,
  rank_type: NULL,
  countstepswith: challengeCheckList.countstepswith[1]?.value,
  ft_average_per_week: challengeCheckList.ft_average_per_week[0]?.value,
  checkpointstep_type: challengeCheckList.checkpointstep_type[0]?.value,
  checklevel: EMPTY_ARRAY,
  treklevel: EMPTY_ARRAY,
  countuserwithzero: challengeCheckList.yesNo[1]?.value,
  consideredActivitiesFlag: EMPTY_STRING,
  s_steps: 0,
  s_walking: 0,
  s_running: 0,
  s_cycling: 0,
  s_swimming: 0,
  tr_goaltype: challengeCheckList.tr_goaltype[0]?.value,
  move_more_display: '',
  is_mail: 1,
  tr_totalgoalvalue: 500,
  tr_totalgoaltype: challengeCheckList.checkpointtype[0],
  levelvalue: '',
  leveltype: '',
  oz_water_per_day: 0,
  is_oz_meet_require_day: 1,
  oz_meet_require_day: 15,
  weekstep_id: '',
  weeksteps: EMPTY_ARRAY,
  date_validation_setting: challengeCheckList.yesNo[0]?.value,
  is_hide_weeklabel: 0,
  is_hide_daylabel: 0,
  enable_week_log: 0,
  is_all_activities: 0,
  enteratotalactivity: NULL,
  square_complete_limit: '',
  card_complete_limit: '',
  card_week_relation: 0,
  bingo_self: 0,
  accessibility: challengeCheckList.accessibility[0]?.value,
  is_nolimit: 0,
  yardfrequency: challengeCheckList.yardfrequency[0]?.value,
  individualmeetgoal: challengeCheckList.individualmeetgoal[1]?.value,
  yard: 0,
  ftns_activity_limit: 0,
  is_ftns_activity_limit: 0,
  is_ftns_activity_custome: 0,
  display_ranking: challengeCheckList.yesNo[0]?.value,
  weight_insert_date: challengeCheckList.team[0]?.value,
  backdating_frequency: NULL,
  rangestartdate: NULL,
  rangeenddate: NULL,
  s_rangestartdate: NULL,
  s_rangeenddate: NULL,
  leaderboard_setting: 0,
  leaderboard_setting_team: 0,
  whocanreceiveatoken: 0,
  team: challengeCheckList.team[0]?.value,
  teamsize: NULL,
  teamproctype: challengeCheckList.teamproctype[0]?.value,
  lock_teams: challengeCheckList.yesNo[0]?.value,
  team_created_from: challengeCheckList.team_created_from[0]?.value,
  join_team_status: challengeCheckList.join_team_status[0]?.value,
  group_status: challengeCheckList.group_status[1]?.value,
  group_order: challengeCheckList.group_order[0]?.value,
  hide_leaderboard: challengeCheckList.group_status[1]?.value,
  start_date: NULL,
  end_date: NULL,
  reg_start_date: NULL,
  reg_end_date: NULL,
  external_link: EMPTY_STRING,
  deactive_date: NULL,
  deactive_time: NULL,
  weektimeframe: 0,
  requirementbased: 0,
  move_more_show_info: 0,
  move_more_show_map: 0,
  move_more_show_website: 1,
  last_week_grows_day: 0,
  difficulty: challengeCheckList.difficulty_type[1]?.value,
  difficulty_setting: challengeCheckList.difficulty_setting[1]?.value,
  tags_setting: challengeCheckList.tags_setting[1]?.value,
  streak_setting: challengeCheckList.streak_setting[1]?.value,
  select_tags: EMPTY_ARRAY,
  add_tags_value: EMPTY_STRING,
  add_tags: 1,
};
