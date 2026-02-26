'use client';

import PageContainer from '@/components/Container/pageContainer';
import {
  addTagsRequest,
  addUpdateScheduleChallenge,
  getOneChallenge,
  requestedTagsList,
} from '@/redux/actions/oragnizationActions/Challenges';
import { useErrorToast, useServerToast } from '@/utils/serverError';
import { useFormik } from 'formik';
import { useParams, useRouter } from 'next/navigation';
import { useEffect, useState } from 'react';
import {
  BUTTON_TYPE,
  CH_BIO_TYPE,
  CH_TYPE,
  EMPTY_ARRAY,
  EMPTY_STRING,
  NULL,
} from '@common/constants/defaults';
import Stack from '@mui/material/Stack';
import { challengeCheckList } from '@common/mocks/challenges';
import _isEmpty from 'lodash/isEmpty';
import _size from 'lodash/size';
import _find from 'lodash/find';
import _map from 'lodash/map';
import Button from '@/components/Button';
import { ORG_ROUTE } from '@/utils/routeConstant';
import moment from 'moment';
import useAuth from '@/contexts/useAuth';
import ChallengeFields from './components/ChallengeFields';
import ZomoLoadingScreen from '@/components/Zomo_Loading';
import {
  initialValues,
  validationSchema,
} from '../../components/challengeFormik';
import FocusError from '@/components/FocusError';
import WithRole from '@/utils/withRole';
import { useApiQueries } from '@/api';
import { modulesAccess } from '@/utils/allowRoles';

const ActivateChallenge = () => {
  const { addUpdateQuery, getOneQuery } = useApiQueries();
  const { id } = useParams<any>();
  const { user } = useAuth();
  const challengeId = _size(id) > 0 ? parseInt(id[0]) : NULL;
  const [loading, setLoading] = useState(false);
  const [saveLoading, setSaveLoading] = useState(false);
  const router = useRouter();
  const serverErrorToast = useServerToast();
  const successToast = useErrorToast('success');
  const [tagsListLoading, setTagsListLoading] = useState(false);
  const [tagsList, setTagsList] = useState<any[]>([]);
  const [addTagsListLoading, setAddTagsListLoading] = useState(false);

  const formik = useFormik({
    initialValues: initialValues,
    validationSchema: validationSchema,
    onSubmit: (values) => {
      handleSubmit(values);
    },
  });

  const handleSubmit = async (values: any) => {
    setSaveLoading(true);
    const setFinalSelectedTags = _map(values.select_tags, (tag) => tag.id).join(
      ','
    );
    const formData = new FormData();
    formData.append('challenge_id', values.challenge_id || challengeId);
    formData.append('org_id', user.org_id);
    formData.append('custom_cname', values.custom_cname);
    formData.append('custom_desc', values.custom_desc);
    formData.append('eligibility', values.eligibility.id);
    if (values.custom_logo && values.custom_logo?.file) {
      formData.append('custom_logo', values.custom_logo.file);
    }
    // who to challeneg data save
    if (values.challenge_who?.id) {
      formData.append('challenge_who', values.challenge_who.id);
      if (values.challenge_who.id === 'indi') {
        if (_size(values.invite_user) > 0) {
          formData.append(
            'invite_user',
            _map(values.invite_user, 'id').join(',')
          );
        }
      }
      if (values.challenge_who.id === 'speclocation') {
        if (_size(values.loc_id) > 0) {
          formData.append('loc_id', _map(values.loc_id, 'id').join(','));
        }
      }
      if (values.challenge_who.id === 'specdepart') {
        if (_size(values.dpt_id) > 0) {
          formData.append('dpt_id', _map(values.dpt_id, 'id').join(','));
        }
      }
    }
    if (checkCondition([CH_TYPE.E], [CH_BIO_TYPE.EXTERNAL_LINK], values)) {
      formData.append('external_link', values.external_link);
    }
    if (checkCondition([CH_TYPE.R], [CH_BIO_TYPE.RECIPE], values)) {
      formData.append('move_more_show_info', values.move_more_show_info);
      formData.append('move_more_show_map', values.move_more_show_map);
      formData.append('move_more_show_website', values.move_more_show_website);
    }
    if (checkCondition([CH_TYPE.A], [CH_BIO_TYPE.FITNESS], values)) {
      formData.append('ftns_activity_limit', values.ftns_activity_limit || 0);
      formData.append(
        'is_ftns_activity_limit',
        values.is_ftns_activity_limit || 0
      );
      formData.append(
        'is_ftns_activity_custome',
        values.is_ftns_activity_custome || 0
      );
    }
    if (checkCondition([CH_TYPE.A], [CH_BIO_TYPE.HYDRATE], values)) {
      formData.append('oz_water_per_day', values.oz_water_per_day);
      formData.append('is_oz_meet_require_day', values.is_oz_meet_require_day);
      formData.append('oz_meet_require_day', values.oz_meet_require_day);
    }
    if (checkCondition([CH_TYPE.A], [CH_BIO_TYPE.STEP], values)) {
      values.numberofsteps &&
        formData.append('numberofsteps', values.numberofsteps);
      formData.append('is_set_weekend', values.is_set_weekend);
      formData.append('is_leaderboard_ask', values.is_leaderboard_ask);
      values.dailymaxstepscnt &&
        formData.append('dailymaxstepscnt', values.dailymaxstepscnt);
      if (values.rank_type?.id) {
        formData.append('rank_type', values.rank_type.id);
        if (values.rank_type.id === 'average_steps') {
          formData.append('countuserwithzero', values.countuserwithzero);
        }
      }
      formData.append('ft_average_per_week', values.ft_average_per_week);

      if (values.ft_average_per_week === 2) {
        if (_size(values.checklevel) > 0) {
          formData.append('checklevel', JSON.stringify(values.checklevel));
        }
        if (values.checkpointstep_type) {
          formData.append('checkpointstep_type', values.checkpointstep_type);
        }
      }
      formData.append('countstepswith', values.countstepswith);
      formData.append('s_activity_tracker', '1');
      formData.append('s_steps', values.s_steps);
      formData.append('s_walking', values.s_walking);
      formData.append('s_running', values.s_running);
      formData.append('s_cycling', values.s_cycling);
      formData.append('s_swimming', values.s_swimming);
      formData.append('ftns_activity_limit', values.ftns_activity_limit);
      formData.append('is_ftns_activity_limit', values.is_ftns_activity_limit);
      formData.append(
        'is_ftns_activity_custome',
        values.is_ftns_activity_custome
      );
    }
    if (checkCondition([CH_TYPE.A], [CH_BIO_TYPE.TREK_STEP], values)) {
      formData.append('tr_goaltype', values.tr_goaltype);
      values.tr_totalgoalvalue &&
        formData.append('tr_totalgoalvalue', values.tr_totalgoalvalue);
      if (values.tr_totalgoaltype.id) {
        formData.append('tr_totalgoaltype', values.tr_totalgoaltype.id);
      }
      if (values.tr_goaltype === 1) {
        values.numberofsteps &&
          formData.append('numberofsteps', values.numberofsteps);
      }
      if (values.tr_goaltype === 2) {
        if (_size(values.treklevel) > 0) {
          formData.append('treklevel', JSON.stringify(values.treklevel));
        }
      }
    }
    if (checkCondition([CH_TYPE.A], [CH_BIO_TYPE.TREK_STEP], values)) {
      const leaderboard_setting = values?.leaderboard_setting;
      const leaderboard_setting_team = values?.leaderboard_setting_team;
      if (leaderboard_setting_team === 0 && leaderboard_setting === 0) {
        formData.append('leaderboard_setting', '0');
      }
      if (leaderboard_setting_team === 0 && leaderboard_setting === 1) {
        formData.append('leaderboard_setting', '1');
      }
      if (leaderboard_setting_team === 1 && leaderboard_setting === 0) {
        formData.append('leaderboard_setting', '2');
      }
      if (leaderboard_setting_team === 1 && leaderboard_setting === 1) {
        formData.append('leaderboard_setting', '3');
      }
    }
    if (checkCondition([CH_TYPE.A], [CH_BIO_TYPE.FOOTBALL_STEP], values)) {
      values.dailymaxstepscnt &&
        formData.append('dailymaxstepscnt', values.dailymaxstepscnt);
      if (values.rank_type?.id) {
        formData.append('rank_type', values.rank_type.id);
        if (values.rank_type.id === 'average_steps') {
          formData.append('countuserwithzero', values.countuserwithzero);
        }
      }
      formData.append('ft_average_per_week', values.ft_average_per_week);
      if (values.ft_average_per_week === 2) {
        if (_size(values.checklevel) > 0) {
          formData.append('checklevel', JSON.stringify(values.checklevel));
        }
        if (values.checkpointstep_type) {
          formData.append('checkpointstep_type', values.checkpointstep_type);
        }
      }
      formData.append('countstepswith', values.countstepswith);
      formData.append('s_activity_tracker', '1');
      formData.append('s_steps', values.s_steps);
      formData.append('s_walking', values.s_walking);
      formData.append('s_running', values.s_running);
      formData.append('s_cycling', values.s_cycling);
      formData.append('s_swimming', values.s_swimming);
      formData.append('is_nolimit', values.is_nolimit);
      if (_size(values.weeksteps) > 0) {
        const start =
          values.start_date &&
          moment(values.start_date)
            .startOf('day')
            .format('YYYY-MM-DD HH:mm:ss');
        let weekStartDate = moment(start).format('YYYY-MM-DD');
        const weeksteps = _map(values.weeksteps, (weeks) => {
          const weekEndDate = moment(weekStartDate)
            .add(6, 'days')
            .format('YYYY-MM-DD');

          const weekData = {
            ...weeks,
            start_date: weekStartDate,
            end_date: weekEndDate,
          };
          weekStartDate = moment(weekEndDate)
            .add(1, 'day')
            .format('YYYY-MM-DD');

          return weekData;
        });
        formData.append('weeksteps', JSON.stringify(weeksteps));
      }
      values.numberofsteps &&
        formData.append('numberofsteps', values.numberofsteps);
      formData.append('yard', values.yard);
      formData.append('yardfrequency', values.yardfrequency);
      formData.append('individualmeetgoal', values.individualmeetgoal);
    }
    if (checkCondition([CH_TYPE.A], [CH_BIO_TYPE.MOVE_MORE], values)) {
      formData.append('is_set_weekend', values.is_set_weekend);
      if (values.rank_type?.id) {
        formData.append('rank_type', values.rank_type.id);
      }
      values.numberofsteps &&
        formData.append('numberofsteps', values.numberofsteps);
      formData.append('countstepswith', values.countstepswith);
      formData.append('tr_goaltype', values.tr_goaltype);
      formData.append('move_more_display', values.move_more_display);
      formData.append('is_mail', values.is_mail);
      formData.append('leaderboard_setting', values.leaderboard_setting);
    }
    if (checkCondition([CH_TYPE.A], [CH_BIO_TYPE.SLEEP_TRACKING], values)) {
      formData.append('numberofsteps', values.numberofsteps || 0);
      formData.append('dailymaxstepscnt', values.dailymaxstepscnt || 0);
      formData.append('is_oz_meet_require_day', values.is_oz_meet_require_day);
      formData.append('oz_meet_require_day', values.oz_meet_require_day);
    }
    if (checkCondition([CH_TYPE.A], [CH_BIO_TYPE.RELAY_RACE], values)) {
      if (values.race_type?.id) {
        formData.append('race_type', values.race_type.id);
      }
      formData.append('time_elapsed', values.time_elapsed);
      formData.append('requirement_base_on', values.requirement_base_on);
      formData.append('hide_comment', values.hide_comment);
      formData.append('hide_history', values.hide_history);
      formData.append('auto_email', values.auto_email);
      values.dailymaxstepscnt &&
        formData.append('dailymaxstepscnt', values.dailymaxstepscnt);
      formData.append('countstepswith', values.countstepswith);
      if (values.rank_type?.id) {
        formData.append('rank_type', values.rank_type.id);
      }
      formData.append('s_activity_tracker', '1');
      formData.append('s_steps', values.s_steps);
      formData.append('s_walking', values.s_walking);
      formData.append('s_running', values.s_running);
      formData.append('s_cycling', values.s_cycling);
      formData.append('s_swimming', values.s_swimming);
    }
    if (checkCondition([CH_TYPE.A], [CH_BIO_TYPE.MILE_LAYOUT], values)) {
      values.numberofsteps &&
        formData.append('numberofsteps', values.numberofsteps);
      formData.append('is_set_weekend', values.is_set_weekend);
      formData.append('is_leaderboard_ask', values.is_leaderboard_ask);
      formData.append('s_cycling', '1');
      values.dailymaxstepscnt &&
        formData.append('dailymaxstepscnt', values.dailymaxstepscnt);
      formData.append('countstepswith', values.countstepswith);
      if (values.rank_type?.id) {
        formData.append('rank_type', values.rank_type.id);
        if (values.rank_type.id === 'average_steps') {
          formData.append('countuserwithzero', values.countuserwithzero);
        }
      }
      // formData.append('s_cycling', values.s_cycling);
    }
    if (checkCondition([CH_TYPE.A], [CH_BIO_TYPE.RANDOM_ACTS], values)) {
      formData.append('requirement_base_on', values.requirement_base_on);
      formData.append('goal_base_on', values.goal_base_on);
      if (values.goal_base_on === 1) {
        formData.append('goalbasefrquency', values.goalbasefrquency);
      }
      formData.append('total_enter_token', values.total_enter_token);
      formData.append('max_num_of_token', values.max_num_of_token);
      if (values.max_num_of_token === 1) {
        values.max_num_of_enter_token &&
          formData.append(
            'max_num_of_enter_token',
            values.max_num_of_enter_token
          );
      }
      formData.append('whocanreceiveatoken', values.whocanreceiveatoken);
      formData.append('hide_comment', values.hide_comment);
      if (values.hide_comment === 1) {
        formData.append('comment', values.comment);
      }
      formData.append('hide_history', values.hide_history);
      formData.append('hide_leaderboard', values.hide_leaderboard);
      formData.append('auto_email', values.auto_email);
    }
    if (checkCondition([CH_TYPE.B], [CH_BIO_TYPE.FOOTBALL], values)) {
      formData.append('yard', values.yard);
      formData.append('rank_type', values.rank_type);
    }
    if (
      checkCondition(
        [CH_TYPE.B],
        [CH_BIO_TYPE.WEIGHT_PROGRESS, CH_BIO_TYPE.WEIGHT_PROGRESS_WITHOUT_TEAM],
        values
      )
    ) {
      if (checkCondition([CH_TYPE.B], [CH_BIO_TYPE.WEIGHT_PROGRESS], values)) {
        formData.append('display_ranking', values.display_ranking);
      }
      formData.append('weight_insert_date', values.weight_insert_date);
      if (values.weight_insert_date === 1) {
        values.rangestartdate &&
          formData.append(
            'rangestartdate',
            moment(values.rangestartdate)
              .startOf('day')
              .format('YYYY-MM-DD HH:mm:ss')
          );
        values.rangeenddate &&
          formData.append(
            'rangeenddate',
            moment(values.rangeenddate)
              .startOf('day')
              .format('YYYY-MM-DD HH:mm:ss')
          );
        values.s_rangestartdate &&
          formData.append(
            's_rangestartdate',
            moment(values.s_rangestartdate)
              .startOf('day')
              .format('YYYY-MM-DD HH:mm:ss')
          );
        values.s_rangeenddate &&
          formData.append(
            's_rangeenddate',
            moment(values.s_rangeenddate)
              .startOf('day')
              .format('YYYY-MM-DD HH:mm:ss')
          );
        formData.append('backdating_frequency', EMPTY_STRING);
      } else {
        values.backdating_frequency &&
          formData.append(
            'backdating_frequency',
            moment(values.backdating_frequency)
              .startOf('day')
              .format('YYYY-MM-DD HH:mm:ss')
          );
        formData.append('rangestartdate', EMPTY_STRING);
        formData.append('rangeenddate', EMPTY_STRING);
        formData.append('s_rangestartdate', EMPTY_STRING);
        formData.append('s_rangeenddate', EMPTY_STRING);
      }
      formData.append('rank_type', values.rank_type);
    }
    if (
      checkCondition(
        [CH_TYPE.H],
        [CH_BIO_TYPE.HEALTHY_HABIT_WEEK_LAYOUT],
        values
      )
    ) {
      if (values.requirementbased === 1) {
        formData.append('is_all_activities', values.is_all_activities);
        if (formik.values.is_all_activities === 1) {
          formData.append('enteratotalactivity', values.enteratotalactivity);
        }
      }
      formData.append(
        'date_validation_setting',
        values.date_validation_setting
      );
      formData.append('is_hide_weeklabel', values.is_hide_weeklabel);
      formData.append('is_hide_daylabel', values.is_hide_daylabel);
      formData.append('enable_week_log', values.enable_week_log);
      formData.append('is_set_weekend', values.is_set_weekend);
      formData.append('hide_comment', values.hide_comment);
      formData.append('hide_history', values.hide_history);
      formData.append('is_nolimit', values.is_nolimit);
    }
    if (
      checkCondition(
        [CH_TYPE.H],
        [CH_BIO_TYPE.HEALTHY_HABIT_ACTIVITY_LAYOUT],
        values
      )
    ) {
      formData.append('bingo_self', values.bingo_self);
      formData.append('tr_totalgoalvalue', values.tr_totalgoalvalue);
      if (values.tr_totalgoaltype.id) {
        formData.append('tr_totalgoaltype', values.tr_totalgoaltype.id);
      }
    }
    if (checkCondition([CH_TYPE.H], [CH_BIO_TYPE.BINGO_LAYOUT], values)) {
      formData.append('square_complete_limit', values.square_complete_limit);
      formData.append('card_complete_limit', values.card_complete_limit);
      values.last_week_grows_day &&
        formData.append('last_week_grows_day', values.last_week_grows_day);
      formData.append('card_week_relation', values.card_week_relation);
      if (values.card_week_relation === 0) {
        formData.append('is_hide_daylabel', values.is_hide_daylabel);
      }
      formData.append('bingo_self', values.bingo_self);
      formData.append('accessibility', values.accessibility);
      formData.append('yardfrequency', values.yardfrequency);
      if (values.yardfrequency !== 'unlimited') {
        formData.append('yard', values.yard);
      }
    }

    // team
    if (
      checkCondition(
        [CH_TYPE.A, CH_TYPE.B],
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
        values
      )
    ) {
      formData.append('team', values.team);
      if (values.team === 1) {
        values.teamsize && formData.append('teamsize', values.teamsize);
        formData.append('lock_teams', values.lock_teams);
        formData.append('teamproctype', values.teamproctype);
        formData.append('team_created_from', values.team_created_from);
        formData.append('join_team_status', values.join_team_status);
        if (
          values.bio_challenge_type !== CH_BIO_TYPE.RELAY_RACE &&
          values.bio_challenge_type !== CH_BIO_TYPE.RANDOM_ACTS &&
          values.bio_challenge_type !== CH_BIO_TYPE.FOOTBALL
        ) {
          formData.append('group_status', values.group_status);
          formData.append('group_order', values.group_order);
        }
      }
    }
    formData.append(
      'start_date',
      moment(values.start_date).startOf('day').format('YYYY-MM-DD HH:mm:ss')
    );
    formData.append(
      'end_date',
      moment(values.end_date).startOf('day').format('YYYY-MM-DD HH:mm:ss')
    );
    formData.append(
      'reg_start_date',
      values.reg_start_date &&
        moment(values.reg_start_date)
          .startOf('day')
          .format('YYYY-MM-DD HH:mm:ss')
    );
    formData.append(
      'reg_end_date',
      moment(values.reg_end_date).startOf('day').format('YYYY-MM-DD HH:mm:ss')
    );
    formData.append('actionOn', 'add');
    formData.append('streak_setting', values.streak_setting || 0);
    formData.append('tags_setting', values.tags_setting || 0);
    formData.append('difficulty_setting', values.difficulty_setting || 0);
    formData.append('difficulty', values.difficulty || 0);
    formData.append('tag_id', setFinalSelectedTags);
    formData.append('add_tags_value', values.add_tags_value || 0);

    const res = await addUpdateScheduleChallenge(addUpdateQuery, formData);
    if (res?.success === 1) {
      successToast(res?.message);
      if (res?.data?.id) {
        if (
          checkCondition([CH_TYPE.A], [CH_BIO_TYPE.FITNESS], values) &&
          values.is_ftns_activity_custome == 1
        ) {
          router.replace(
            `${ORG_ROUTE.ADD_FITNESS_WEEKS}/${res?.data.id}/activate`
          );
        } else if (
          checkCondition([CH_TYPE.A], [CH_BIO_TYPE.MOVE_MORE], values)
        ) {
          router.replace(
            `${ORG_ROUTE.ADD_FITNESS_WEEKS}/${res?.data.id}/activate`
          );
        } else if (
          checkCondition(
            [CH_TYPE.A, CH_TYPE.B],
            [
              CH_BIO_TYPE.STEP,
              CH_BIO_TYPE.HYDRATE,
              CH_BIO_TYPE.TREK_STEP,
              CH_BIO_TYPE.FOOTBALL_STEP,
              CH_BIO_TYPE.SLEEP_TRACKING,
              CH_BIO_TYPE.RELAY_RACE,
              CH_BIO_TYPE.MILE_LAYOUT,
              CH_BIO_TYPE.RANDOM_ACTS,
              CH_BIO_TYPE.FOOTBALL,
              CH_BIO_TYPE.WEIGHT_PROGRESS,
              CH_BIO_TYPE.WEIGHT_PROGRESS_WITHOUT_TEAM,
            ],
            values
          ) &&
          values.team == 1 &&
          values.team_created_from !== 1
        ) {
          if (values.group_status == 1) {
            router.replace(`${ORG_ROUTE.ADD_GROUP}/${res?.data.id}`);
          } else {
            router.replace(`${ORG_ROUTE.ADD_TEAM}/${res?.data.id}`);
          }
        } else {
          router.replace(ORG_ROUTE.SCHEDULE_CHALLENGES);
        }
      } else {
        router.replace(ORG_ROUTE.SCHEDULE_CHALLENGES);
      }
    } else {
      serverErrorToast(res);
    }
    setSaveLoading(false);
  };

  const checkCondition = (type: string[], bioType: string[], value: any) => {
    return (
      type.includes(value.challenge_type) &&
      bioType.includes(value.bio_challenge_type)
    );
  };

  useEffect(() => {
    if (challengeId) {
      setDefaultData(challengeId);
    }
  }, [challengeId]);

  const setDefaultData = async (id: any) => {
    setLoading(true);
    const res = await getOneChallenge(getOneQuery, {
      id,
      org_id: user?.org_id,
    });
    if (res?.success === 1) {
      formik.setValues({
        ...formik.values,
        save_type: 'activate',
        challenge_id: res?.data?.id,
        numberofsteps: res?.data?.numberofsteps
          ? res?.data?.numberofsteps
          : NULL,
        bio_challenge_type: res?.data?.bio_challenge_type,
        challenge_type: res?.data?.challenge_type,
        custom_cname: res?.data?.challenge_name,
        custom_desc: res?.data?.challenge_desc,
        oz_water_per_day: res?.data?.oz_water_per_day || 0,
        weektimeframe: res?.data?.weektimeframe,
        requirementbased: res?.data?.requirementbased || 0,
        difficulty: res?.data?.difficulty || 1,
        streak_setting: res?.data?.streak_setting || 1,
        tags_setting: res?.data?.tags_setting || 1,
        difficulty_setting: res?.data?.difficulty_setting || 1,
        select_tags: res?.data?.tags || EMPTY_ARRAY,
        add_tags_value: '',
      });
      if (checkCondition([CH_TYPE.A], [CH_BIO_TYPE.FOOTBALL_STEP], res?.data)) {
        formik.setFieldValue('weeksteps', challengeCheckList.weekStepsMockData);
      }
      if (checkCondition([CH_TYPE.A], [CH_BIO_TYPE.RANDOM_ACTS], res?.data)) {
        formik.setFieldValue(
          'requirement_base_on',
          challengeCheckList.random_requirement_base_on?.[0]?.value
        );
        formik.setFieldValue(
          'hide_comment',
          challengeCheckList.group_status?.[0]?.value
        );
      }
      if (checkCondition([CH_TYPE.A], [CH_BIO_TYPE.MOVE_MORE], res?.data)) {
        formik.setFieldValue(
          'rank_type',
          challengeCheckList.move_more_rank_type[0]
        );
        formik.setFieldValue(
          'tr_goaltype',
          challengeCheckList.move_more_tr_goaltype?.[0]?.value
        );
      }
      if (checkCondition([CH_TYPE.H], [CH_BIO_TYPE.BINGO_LAYOUT], res?.data)) {
        formik.setFieldValue(
          'yardfrequency',
          challengeCheckList.bingo_frequency?.[0]?.value
        );
      }
      if (
        checkCondition(
          [CH_TYPE.B],
          [
            CH_BIO_TYPE.FOOTBALL,
            CH_BIO_TYPE.WEIGHT_PROGRESS,
            CH_BIO_TYPE.WEIGHT_PROGRESS_WITHOUT_TEAM,
          ],
          res?.data
        )
      ) {
        formik.setFieldValue('rank_type', 'weight_loss');
      }
    } else {
      serverErrorToast(res);
    }
    setLoading(false);
  };

  const handleGetTagsList = async () => {
    setTagsListLoading(true);
    const res = await requestedTagsList(getOneQuery, {
      id,
      org_id: user?.org_id,
    });
    if (res?.success === 1 && !_isEmpty(res?.data)) {
      setTagsListLoading(false);
      setTagsList(res?.data);
    } else {
      setTagsListLoading(false);
      serverErrorToast(res);
    }
  };

  const handleAddTag = async () => {
    setAddTagsListLoading(true);
    const newTag = {
      title: formik.values.add_tags_value,
    };
    const res = await addTagsRequest(getOneQuery, {
      ...newTag,
    });
    if (res?.success === 1) {
      setAddTagsListLoading(false);
      successToast(res?.message);
      formik.setFieldValue('add_tags_value', '');
      handleGetTagsList();
    } else {
      setAddTagsListLoading(false);
      serverErrorToast(res);
    }
  };

  return (
    <PageContainer
      moduleTitle='Challenges'
      pageTitle='Activate Challenge'
      plugin='Challenge'
    >
      {loading ? (
        <ZomoLoadingScreen />
      ) : (
        <Stack component={'form'} gap={'24px'} onSubmit={formik.handleSubmit}>
          <FocusError formik={formik} />
          <ChallengeFields
            formik={formik}
            handleGetTagsList={handleGetTagsList}
            tagsListLoading={tagsListLoading}
            tagsList={tagsList}
            handleAddTag={handleAddTag}
            addTagsListLoading={addTagsListLoading}
          />
          <Stack direction={'row'} gap={'14px'} flexWrap={'wrap'}>
            <Button
              type={BUTTON_TYPE.SUBMIT}
              loading={loading || saveLoading}
              formik={formik}
              effect='progress'
              minwidth={'fit-content'}
              padding={'6px 15px'}
              text={
                checkCondition(
                  [CH_TYPE.A, CH_TYPE.B],
                  [
                    CH_BIO_TYPE.STEP,
                    CH_BIO_TYPE.HYDRATE,
                    CH_BIO_TYPE.TREK_STEP,
                    CH_BIO_TYPE.FOOTBALL_STEP,
                    CH_BIO_TYPE.SLEEP_TRACKING,
                    CH_BIO_TYPE.RELAY_RACE,
                    CH_BIO_TYPE.MILE_LAYOUT,
                    CH_BIO_TYPE.RANDOM_ACTS,
                    CH_BIO_TYPE.FOOTBALL,
                    CH_BIO_TYPE.WEIGHT_PROGRESS,
                    CH_BIO_TYPE.WEIGHT_PROGRESS_WITHOUT_TEAM,
                  ],
                  formik.values
                ) && formik.values.team === 1
                  ? 'Save And Add Team'
                  : 'Save'
              }
            />
            <Button
              className='outline-primary'
              text='Cancel'
              onClick={() => {
                router.push(ORG_ROUTE.ACTIVATE_CHALLENGES);
              }}
            />
          </Stack>
        </Stack>
      )}
    </PageContainer>
  );
};

export default WithRole(ActivateChallenge, modulesAccess.challenges);
