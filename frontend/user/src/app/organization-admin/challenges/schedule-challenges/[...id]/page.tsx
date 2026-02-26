'use client';

import PageContainer from '@/components/Container/pageContainer';
import {
  BUTTON_TYPE,
  CH_BIO_TYPE,
  CH_TYPE,
  EMPTY_ARRAY,
  EMPTY_STRING,
  NULL,
} from '@common/constants/defaults';
import Stack from '@mui/material/Stack';
import { useFormik } from 'formik';
import React, { useEffect, useState } from 'react';
import { challengeCheckList } from '@common/mocks/challenges';
import { eligibilityList } from '@common/mocks/defaults';
import { useParams, useRouter } from 'next/navigation';
import _isEmpty from 'lodash/isEmpty';
import _size from 'lodash/size';
import _find from 'lodash/find';
import _map from 'lodash/map';
import {
  getOneScheduleChallenge,
  addUpdateScheduleChallenge,
  requestedTagsList,
  addTagsRequest,
} from '@/redux/actions/oragnizationActions/Challenges';
import { useErrorToast, useServerToast } from '@/utils/serverError';
import Button from '@/components/Button';
import { ORG_ROUTE } from '@/utils/routeConstant';
import { getTimeFormat, setDatePicker } from '@common/helpers/date';
import moment from 'moment';
import useLangTranslation from '@/contexts/useLangTranslation';
import DateDetails from './components/DateDetails';
import ChallengeFields from './components/ChallengeFields';
import {
  initialValues,
  validationSchema,
} from '../../components/challengeFormik';
import ZomoLoadingScreen from '@/components/Zomo_Loading';
import FocusError from '@/components/FocusError';
import useAuth from '@/contexts/useAuth';
import WithRole from '@/utils/withRole';
import { useApiQueries } from '@/api';
import IconButtonStyled from '@/components/IconButton';
import { BackSvg } from '@/images/module';
import { modulesAccess } from '@/utils/allowRoles';
import { RootState, useSelector } from '@/redux/store';

const EditChallenge = () => {
  const { addUpdateQuery, getOneQuery } = useApiQueries();
  useLangTranslation({
    menu: ['OrgAdmin'],
    sub_menu: {
      OrgAdmin: ['Menu', 'Challenges'],
    },
  });
  const { id } = useParams<any>();
  const { user } = useAuth();
  const editId = _size(id) > 0 ? parseInt(id[0]) : NULL;
  const router = useRouter();
  const serverErrorToast = useServerToast();
  const successToast = useErrorToast('success');
  const [loading, setLoading] = useState(false);
  const [saveLoading, setSaveLoading] = useState(false);
  const [challengeData, setChallengeData] = useState<any>();
  const { tableFilter } = useSelector((state: RootState) => state.commonSlice);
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
    formData.append('id', values.id);
    formData.append('challenge_id', values.challenge_id);
    formData.append('custom_cname', values.custom_cname);
    formData.append('custom_desc', values.custom_desc);
    formData.append('eligibility', values.eligibility.id);
    formData.append(
      'deactive_date',
      values.deactive_date
        ? moment(values.deactive_date)
            .startOf('day')
            .format('YYYY-MM-DD HH:mm:ss')
        : EMPTY_STRING
    );
    formData.append(
      'deactive_time',
      getTimeFormat(values.deactive_time, 'hh:mm A')
    );
    if (values?.custom_logo) {
      values?.custom_logo?.file &&
        formData.append('custom_logo', values?.custom_logo?.file);
    } else {
      formData.append('custom_logo', EMPTY_STRING);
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
      values.numberofsteps !== NULL &&
        formData.append('numberofsteps', values.numberofsteps);
      formData.append('is_set_weekend', values.is_set_weekend);
      formData.append('is_leaderboard_ask', values.is_leaderboard_ask);
      values.dailymaxstepscnt !== NULL &&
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
          formData.append(
            'checklevel',
            JSON.stringify(
              _map(values.checklevel, (item) => {
                return {
                  id: item.id || undefined,
                  schedule_id: item.schedule_id,
                  checkpointvalue: item.checkpointvalue,
                  checkpointtype: item.checkpointtype,
                  checkpointdays: item.checkpointdays,
                };
              })
            )
          );
        }
        formData.append('checkpointstep_type', values.checkpointstep_type);
      }
      formData.append('countstepswith', values.countstepswith);

      formData.append('s_activity_tracker', '1');
      formData.append('s_steps', values.s_steps);
      formData.append('s_walking', values.s_walking);
      formData.append('s_running', values.s_running);
      formData.append('s_cycling', values.s_cycling);
      formData.append('s_swimming', values.s_swimming);
      formData.append('ftns_activity_limit', values.ftns_activity_limit || 0);
      formData.append(
        'is_ftns_activity_limit',
        values.is_ftns_activity_limit || 0
      );
      formData.append(
        'is_ftns_activity_custome',
        values.is_ftns_activity_custome || 0
      );
      formData.append('team', values.team);
    }
    if (checkCondition([CH_TYPE.A], [CH_BIO_TYPE.TREK_STEP], values)) {
      formData.append('tr_goaltype', values.tr_goaltype);
      formData.append('tr_totalgoalvalue', values.tr_totalgoalvalue);
      if (values.tr_totalgoaltype.id) {
        formData.append('tr_totalgoaltype', values.tr_totalgoaltype.id);
      }
      if (values.tr_goaltype === 1) {
        values.numberofsteps !== NULL &&
          formData.append('numberofsteps', values.numberofsteps);
      }
      if (values.tr_goaltype === 2) {
        if (_size(values.treklevel) > 0) {
          formData.append('treklevel', JSON.stringify(values.treklevel));
        }
      }
    }
    if (checkCondition([CH_TYPE.A], [CH_BIO_TYPE.FOOTBALL_STEP], values)) {
      values.dailymaxstepscnt !== NULL &&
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
          formData.append(
            'checklevel',
            JSON.stringify(
              _map(values.checklevel, (item) => {
                return {
                  id: item.id || undefined,
                  schedule_id: item.schedule_id,
                  checkpointvalue: item.checkpointvalue,
                  checkpointtype: item.checkpointtype,
                  checkpointdays: item.checkpointdays,
                };
              })
            )
          );
        }
        formData.append('checkpointstep_type', values.checkpointstep_type);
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
      values.numberofsteps !== NULL &&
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
      values.numberofsteps !== NULL &&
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
    if (checkCondition([CH_TYPE.A], [CH_BIO_TYPE.RELAY_RACE], values)) {
      if (values.race_type?.id) {
        formData.append('race_type', values.race_type.id);
      }
      formData.append('time_elapsed', values.time_elapsed);
      formData.append('requirement_base_on', values.requirement_base_on);
      formData.append('hide_comment', values.hide_comment);
      formData.append('hide_history', values.hide_history);
      formData.append('auto_email', values.auto_email);
      values.dailymaxstepscnt !== NULL &&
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
      values.numberofsteps !== NULL &&
        formData.append('numberofsteps', values.numberofsteps);
      formData.append('is_set_weekend', values.is_set_weekend);
      formData.append('is_leaderboard_ask', values.is_leaderboard_ask);
      formData.append('s_cycling', '1');
      values.dailymaxstepscnt !== NULL &&
        formData.append('dailymaxstepscnt', values.dailymaxstepscnt);
      formData.append('countstepswith', values.countstepswith);
      if (values.rank_type?.id) {
        formData.append('rank_type', values.rank_type.id);
        if (values.rank_type.id === 'average_steps') {
          formData.append('countuserwithzero', values.countuserwithzero);
        }
      }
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
      values.reg_end_date &&
        formData.append(
          'reg_end_date',
          moment(values.reg_end_date)
            .startOf('day')
            .format('YYYY-MM-DD HH:mm:ss')
        );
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

      values.reg_start_date &&
        formData.append(
          'reg_start_date',
          moment(values.reg_start_date)
            .startOf('day')
            .format('YYYY-MM-DD HH:mm:ss')
        );
      values.reg_end_date &&
        formData.append(
          'reg_end_date',
          moment(values.reg_end_date)
            .startOf('day')
            .format('YYYY-MM-DD HH:mm:ss')
        );
      values.start_date &&
        formData.append(
          'start_date',
          moment(values.start_date).startOf('day').format('YYYY-MM-DD HH:mm:ss')
        );
      values.end_date &&
        formData.append(
          'end_date',
          moment(values.end_date).startOf('day').format('YYYY-MM-DD HH:mm:ss')
        );
    }
    if (checkCondition([CH_TYPE.H], [CH_BIO_TYPE.BINGO_LAYOUT], values)) {
      formData.append('square_complete_limit', values.square_complete_limit);
      formData.append('card_complete_limit', values.card_complete_limit);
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
    if (
      checkCondition(
        [CH_TYPE.A, CH_TYPE.H],
        [CH_BIO_TYPE.OLYMPICS, CH_BIO_TYPE.BINGO_LAYOUT],
        values
      )
    ) {
      values.reg_end_date &&
        formData.append(
          'reg_end_date',
          moment(values.reg_end_date)
            .startOf('day')
            .format('YYYY-MM-DD HH:mm:ss')
        );
    }
    // date
    if (
      checkCondition(
        [CH_TYPE.A, CH_TYPE.R, CH_TYPE.E, CH_TYPE.B],
        [
          CH_BIO_TYPE.STEP,
          CH_BIO_TYPE.FITNESS,
          CH_BIO_TYPE.HYDRATE,
          CH_BIO_TYPE.TREK_STEP,
          CH_BIO_TYPE.MOVE_MORE,
          CH_BIO_TYPE.SLEEP_TRACKING,
          CH_BIO_TYPE.RELAY_RACE,
          CH_BIO_TYPE.MILE_LAYOUT,
          CH_BIO_TYPE.RANDOM_ACTS,
          CH_BIO_TYPE.WEIGHT_PROGRESS,
          CH_BIO_TYPE.WEIGHT_PROGRESS_WITHOUT_TEAM,
          CH_BIO_TYPE.RECIPE,
          CH_BIO_TYPE.EXTERNAL_LINK,
          CH_BIO_TYPE.FOOTBALL,
        ],
        values
      )
    ) {
      values.reg_start_date &&
        formData.append(
          'reg_start_date',
          moment(values.reg_start_date)
            .startOf('day')
            .format('YYYY-MM-DD HH:mm:ss')
        );
      values.reg_end_date &&
        formData.append(
          'reg_end_date',
          moment(values.reg_end_date)
            .startOf('day')
            .format('YYYY-MM-DD HH:mm:ss')
        );
      values.start_date &&
        formData.append(
          'start_date',
          moment(values.start_date).startOf('day').format('YYYY-MM-DD HH:mm:ss')
        );
      values.end_date &&
        formData.append(
          'end_date',
          moment(values.end_date).startOf('day').format('YYYY-MM-DD HH:mm:ss')
        );
    }
    formData.append('updateType', '1');
    formData.append('actionOn', 'edit');
    formData.append('streak_setting', values.streak_setting || 0);
    formData.append('tags_setting', values.tags_setting || 0);
    formData.append('difficulty_setting', values.difficulty_setting || 0);
    formData.append('difficulty', values.difficulty || 0);
    formData.append('tag_id', setFinalSelectedTags);
    formData.append('add_tags_value', values.add_tags_value || 0);

    const res = await addUpdateScheduleChallenge(
      addUpdateQuery,
      formData,
      editId
    );
    if (res?.success === 1) {
      successToast(res?.message);

      if (
        (checkCondition([CH_TYPE.A], [CH_BIO_TYPE.FITNESS], values) &&
          values.is_ftns_activity_custome == 1) ||
        checkCondition([CH_TYPE.A], [CH_BIO_TYPE.MOVE_MORE], values)
      ) {
        router.push(`${ORG_ROUTE.ADD_FITNESS_WEEKS}/${editId}`);
      } else {
        router.push(
          `${ORG_ROUTE.SCHEDULE_CHALLENGES}/${
            tableFilter.scheduleChallenge || EMPTY_STRING
          }`
        );
      }
    } else {
      serverErrorToast(res);
    }
    setSaveLoading(false);
  };

  const checkCondition = (type: string[], bioType: string[], value: any) => {
    return (
      type.includes(value?.challenge_type) &&
      bioType.includes(value?.bio_challenge_type)
    );
  };

  useEffect(() => {
    if (editId) {
      setDefaultData(editId);
    }
  }, [editId]);

  const setDefaultData = async (id: any) => {
    setLoading(true);
    const res = await getOneScheduleChallenge(getOneQuery, {
      id,
      org_id: user?.org_id,
    });
    if (res?.success === 1) {
      setChallengeData(res?.data);
      const chaValue = res?.data?.challenge;

      const rankTypeArr = checkCondition(
        [CH_TYPE.A],
        [CH_BIO_TYPE.MOVE_MORE],
        chaValue
      )
        ? challengeCheckList.move_more_rank_type
        : checkCondition([CH_TYPE.A], [CH_BIO_TYPE.RELAY_RACE], chaValue)
        ? challengeCheckList.race_rank_type
        : checkCondition([CH_TYPE.A], [CH_BIO_TYPE.MILE_LAYOUT], chaValue)
        ? challengeCheckList.miles_rank_type
        : challengeCheckList.rank_type;

      formik.setValues({
        ...formik.values,
        ...res?.data,
        save_type: 'schedule',
        invite_user: res?.data?.inviteUserTemp || EMPTY_ARRAY,
        challenge_who:
          _find(challengeCheckList.whoToChallege, {
            id: res?.data?.challenge_who,
          }) || NULL,
        numberofsteps: res?.data?.numberofsteps,
        checkpointstep_type:
          res?.data?.checkpointstep_type ||
          challengeCheckList?.checkpointstep_type[0]?.value,
        weeksteps: res?.data?.weekstep,
        treklevel: res?.data?.treklevel,
        challenge_type: chaValue?.challenge_type || '',
        bio_challenge_type: chaValue?.bio_challenge_type || '',
        requirementbased: chaValue?.requirementbased || 0,
        eligibility:
          _find(eligibilityList, { id: res?.data?.eligibility }) || NULL,
        rank_type:
          _find(rankTypeArr, {
            id: res?.data?.rank_type,
          }) || NULL,
        custom_logo: res?.data?.custom_logo
          ? { file: NULL, fileView: res?.data?.custom_logo || NULL }
          : NULL,
        checklevel: res?.data?.checkpoint,
        race_type:
          _find(challengeCheckList.race_type, { id: res?.data?.race_type }) ||
          NULL,
        rangestartdate: setDatePicker(res?.data?.rangestartdate),
        rangeenddate: setDatePicker(res?.data?.rangeenddate),
        s_rangestartdate: setDatePicker(res?.data?.s_rangestartdate),
        s_rangeenddate: setDatePicker(res?.data?.s_rangeenddate),
        backdating_frequency: setDatePicker(res?.data?.backdating_frequency),
        start_date: setDatePicker(res?.data?.start_date),
        end_date: setDatePicker(res?.data?.end_date),
        reg_start_date: setDatePicker(res?.data?.reg_start_date),
        reg_end_date: setDatePicker(res?.data?.reg_end_date),
        deactive_date: setDatePicker(res?.data?.deactive_date),
        deactive_time: res?.data?.deactive_time
          ? moment(res?.data?.deactive_time, 'HH:mm')
          : NULL,

        difficulty: res?.data?.difficulty || 1,
        streak_setting: res?.data?.streak_setting || 1,
        tags_setting: res?.data?.tags_setting || 1,
        difficulty_setting: res?.data?.difficulty_setting || 1,
        select_tags: res?.data?.tags || EMPTY_ARRAY,
        add_tags_value: '',
      });

      if (
        checkCondition(
          [CH_TYPE.B],
          [
            CH_BIO_TYPE.FOOTBALL,
            CH_BIO_TYPE.WEIGHT_PROGRESS,
            CH_BIO_TYPE.WEIGHT_PROGRESS_WITHOUT_TEAM,
          ],
          chaValue
        )
      ) {
        formik.setFieldValue(
          'rank_type',
          res?.data?.rank_type || 'weight_loss'
        );
        formik.setFieldValue(
          'weight_insert_date',
          res?.data?.weight_insert_date
            ? res?.data?.weight_insert_date
            : res?.data?.rangestartdate === EMPTY_STRING
            ? 2
            : 1
        );
      }
      if (
        checkCondition(
          [CH_TYPE.A, CH_TYPE.H],
          [CH_BIO_TYPE.TREK_STEP, CH_BIO_TYPE.HEALTHY_HABIT_ACTIVITY_LAYOUT],
          chaValue
        )
      ) {
        formik.setFieldValue(
          'tr_totalgoaltype',
          _find(
            [
              ...challengeCheckList.healthy_totalgoaltype,
              ...challengeCheckList.checkpointtype,
            ],
            {
              id: res?.data?.tr_totalgoaltype,
            }
          ) || NULL
        );
      }
      if (checkCondition([CH_TYPE.A], [CH_BIO_TYPE.SLEEP_TRACKING], chaValue)) {
        const sleeptime = `${res?.data?.numberofsteps || 0}:${
          res?.data?.dailymaxstepscnt || 0
        }`;
        formik.setFieldValue('sleeptime', moment(sleeptime, 'HH:mm'));
      }

      if (
        checkCondition(
          [CH_TYPE.A],
          [CH_BIO_TYPE.MOVE_MORE, CH_BIO_TYPE.TREK_STEP],
          chaValue
        )
      ) {
        const leaderboard_setting = res?.data?.leaderboard_setting;

        if (leaderboard_setting == 3) {
          formik.setFieldValue('leaderboard_setting', 1);
          formik.setFieldValue('leaderboard_setting_team', 1);
        }
        if (leaderboard_setting == 2) {
          formik.setFieldValue('leaderboard_setting', 0);
          formik.setFieldValue('leaderboard_setting_team', 1);
        }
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
      pageTitle='Edit Challenge'
      plugin='Challenge'
      startIcon={
        <IconButtonStyled
          onClick={() => {
            router.back();
            // router.push(
            //   `${ORG_ROUTE.SCHEDULE_CHALLENGES}/${
            //     tableFilter.scheduleChallenge || EMPTY_STRING
            //   }`
            // );
          }}
          sx={{ mr: 1 }}
        >
          <BackSvg fillColor='var(--icon-opacity)' />
        </IconButtonStyled>
      }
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
          <DateDetails formik={formik} challengeData={challengeData} />
          <Stack direction={'row'} gap={'14px'} flexWrap={'wrap'}>
            <Button
              type={BUTTON_TYPE.SUBMIT}
              loading={loading || saveLoading}
              formik={formik}
              effect='progress'
              text={'Save'}
            />
            <Button
              className='outline-primary'
              text='Cancel'
              onClick={() => {
                router.push(
                  `${ORG_ROUTE.SCHEDULE_CHALLENGES}/${
                    tableFilter.scheduleChallenge || EMPTY_STRING
                  }`
                );
              }}
            />
          </Stack>
        </Stack>
      )}
    </PageContainer>
  );
};

export default WithRole(EditChallenge, modulesAccess.challenges);
