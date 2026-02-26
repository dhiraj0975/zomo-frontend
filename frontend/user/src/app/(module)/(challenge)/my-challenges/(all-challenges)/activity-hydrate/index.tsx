'use client';

// React and State Management
import React, { useEffect, useState } from 'react';

// Components
import CardStyled from '@/components/Card';
import Hydrate_Log_component from './components/Hydrate_Log_component';

// Material-UI
import _round from 'lodash/round';

// Next.js
import { useRouter } from 'next/navigation';

// API and Data Fetching
import { useApiQueries } from '@/api';

// Contexts
import useAuth from '@/contexts/useAuth';

// Utils
import { useErrorToast, useServerToast } from '@/utils/serverError';

// Styles
import moment from 'moment';
import { useTranslation } from '@/contexts/LangContext';
import DateRangeInput from '@/components/DateRange/DateRangeInput';
import Under_dev from '@/components/under_dev';
import Challenge4X8Grid from '../../components/Challenge4X8Grid';
import HydrateChallengeForm from './components/HydrateChallengeForm';
import Hydrate_Graph_List from './components/Hydrate_Graph_List';
import { setDatePickerFormat } from '@common/helpers/date';

const A_HydrateChallenge = ({ data, teamidchat, refreshList, type }: any) => {
  const { getListQuery } = useApiQueries();
  const { t } = useTranslation();
  const router = useRouter();
  const serverErrorToast = useServerToast();
  const [loading, setLoading] = useState(false);
  const { user } = useAuth();
  const successToast = useErrorToast('success');
  const errorToast = useErrorToast('error');
  const [listData, setListData] = useState<any>([]);

  const Leaderboard = data?.sc?.leaderboard_setting > 0;
  const Team = data?.sc?.team === 1;
  const Group = data?.sc?.group_status === 1;
  const gridSize = (() => {
    if (Leaderboard && Team && Group) return { xs: 12, sm: 6, md: 4 };
    if (Leaderboard && (Team || Group)) return { xs: 12, sm: 6, md: 6 };
    if (!Leaderboard && Team && Group) return { xs: 12, sm: 6, md: 6 };
    return { xs: 12, sm: 12, md: 12 };
  })();
  const [isToday, setisToday] = useState(Team || Group ? 2 : 1);

  const handleTabChange = (selectedValue: number) => {
    setisToday(selectedValue);
  };

  const fetchTableData: any = async (
    collect_date: any = {
      start_date: moment(data?.challengeDetails?.sdate).format('YYYY-MM-DD'),
      end_date: moment().format('YYYY-MM-DD'),
    }
  ) => {
    setLoading(true);
    try {
      const listDataResponse: any = await getListQuery(
        'tracker/food-feeds/list',
        {
          name: 'Water',
          userId: user?.id,
          schedule_id: data?.sc?.id,
          collect_date,
        }
      );
      if (listDataResponse?.data?.success === 1) {
        setListData(listDataResponse?.data?.data);
        setLoading(false);
      }
    } catch (error) {
      serverErrorToast(error);
    } finally {
      setLoading(false);
    }
  };

  const DateFilter = (value: any) => {
    const startDate = moment(value.startDate).format('YYYY-MM-DD');
    const endDate = moment(value.endDate).format('YYYY-MM-DD');
    fetchTableData({ start_date: startDate, end_date: endDate });
  };

  useEffect(() => {
    Team || Group
      ? router.push(
          `/my-challenges/${data?.challengeDetails?.challenge_id}?${data?.ch?.bio_challenge_type}&tab=2`
        )
      : null;
  }, [Team, Group]);

  return (
    <div>
      {!data ? (
        <CardStyled>
          <Under_dev modulename={t('Hydrate Challege')} />
        </CardStyled>
      ) : (
        <Challenge4X8Grid
          refreshList={refreshList}
          data={data}
          // Form -------------------
          formContainerTitle={t('Activity Log')}
          formContainer={
            <HydrateChallengeForm
              data={data}
              fetchTableData={fetchTableData}
              refreshList={refreshList}
            />
          }
          // Log History -------------------
          LogHistoryTitle={t('Activity History')}
          LogHistoryFilter={
            <DateRangeInput
              minDate={moment(data?.sc?.start_date)}
              endMiniDate={
                moment(data?.sc?.end_date).format('YYYY-MM-DD') >
                moment().format('YYYY-MM-DD')
                  ? moment()
                  : moment(data?.sc?.end_date)
              }
              end6daylimit={false}
              haveMaxDate={true}
              bothSelectedDates={(value: any) => DateFilter(value)}
            />
          }
          // Log History -------------------
          LogHistoryContainer={
            <Hydrate_Graph_List
              data={data}
              listData={listData}
              loading={loading}
              isToday={isToday}
            />
          }
          // Team Leader Board -------------------
          TeamLeaderContainerTitle={t('Log')}
          TeamLeaderContainer={
            (Team || Group) && (
              <Hydrate_Log_component
                data={data}
                type={type}
                onTabChange={handleTabChange}
                refreshList={refreshList}
                Leaderboard={Leaderboard}
                gridSize={gridSize}
                Team={Team}
                Group={Group}
              />
            )
          }
          showTeamsTopButtons={true}
          onTabChange={handleTabChange}
        />
      )}
    </div>
  );
};

export default A_HydrateChallenge;
