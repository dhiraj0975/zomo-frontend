'use client';
import { useEffect, useState } from 'react';

//component
import CardStyled from '@/components/Card';
import Under_dev from '@/components/under_dev';
import FootballChallengeLogHistory from './component/FootballChallengeLogHistory';
import FootballChallengeLogForm from './component/FootballChallengeLogForm';
import FootballChallengeTeam from './component/FootballChallengLog';
import FootballTeamCard from './component/FootballTeamCard';

//utils
import { useServerToast } from '@/utils/serverError';
import { useTranslation } from '@/contexts/LangContext';
import { useApiQueries } from '@/api';
import useAuth from '@/contexts/useAuth';
import * as Yup from 'yup';
import Typography from '@mui/material/Typography';
import { useRouter } from 'next/navigation';
import DateRangeInput from '@/components/DateRange/DateRangeInput';
import moment from 'moment';
import Challenge4X8Grid from '../../components/Challenge4X8Grid';
import { getDateFormat } from '@common/helpers/date';

const B_BiomFootballLayoutCha = ({ data, refreshChallengeData }: any) => {
  const { getListQuery } = useApiQueries();
  const { t } = useTranslation();
  const router = useRouter();
  const [loading, setLoading] = useState(false);
  const serverErrorToast = useServerToast();

  const { user } = useAuth();
  const [listData, setListData] = useState([]);
  const myTeam = data?.data?.myTeamDetails?.tname;

  const fetchTableData: any = async (start_date: any, end_date: any) => {
    setLoading(true);
    try {
      const listDataResponse = await getListQuery('challenge/bio-weight/list', {
        userId: user?.id,
        schedule_id: data?.sc?.id,
        collect_date: { start_date: start_date, end_date: end_date },
      });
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
    fetchTableData(value?.startDate, value?.endDate);
  };

  useEffect(() => {
    router.push(
      `/my-challenges/${data?.challengeDetails?.challenge_id}?${data?.ch?.bio_challenge_type}&tab=2`
    );
  }, []);

  const Leaderboard = data?.sc?.leaderboard_setting > 0;
  const Team = data?.sc?.team === 1;
  const Group = data?.sc?.group_status === 1;
  const gridSize = (() => {
    if (Leaderboard && Team && Group) return { xs: 12, sm: 6, md: 4 };
    if (Leaderboard && (Team || Group)) return { xs: 12, sm: 6, md: 6 };
    if (!Leaderboard && Team && Group) return { xs: 12, sm: 6, md: 6 };
    return { xs: 12, sm: 12, md: 12 };
  })();

  return (
    <div>
      {!data ? (
        <CardStyled>
          <Under_dev modulename={t('Biometric Football Step')} />
        </CardStyled>
      ) : (
        <Challenge4X8Grid
          refreshList={refreshChallengeData}
          data={data}
          maxHeight='100%'
          // Form -------------------
          formContainer={
            <FootballChallengeLogForm
              data={data}
              fetchTableData={() => {
                fetchTableData(
                  data?.sc?.start_date,
                  getDateFormat(new Date(), 'YYYY-MM-DD')
                );
              }}
              refreshChallengeData={refreshChallengeData}
            />
          }
          // Log History -------------------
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
            <FootballChallengeLogHistory
              data={data}
              listData={listData}
              listLoading={loading}
              refreshChallengeData={refreshChallengeData}
              user={user}
              fetchTableData={() => {
                fetchTableData(
                  data?.sc?.start_date,
                  getDateFormat(new Date(), 'YYYY-MM-DD')
                );
              }}
            />
          }
          // Log Container -------------------
          LogContainerTitle={
            Team && myTeam ? t(`${myTeam} Progress`) : t('Log')
          }
          LogContainer={
            <FootballChallengeTeam
              data={data}
              listData={listData}
              user={user}
            />
          }
          // Team Leader Board -------------------
          TeamLeaderContainer={
            Team && (
              <FootballTeamCard
                data={data}
                refreshChallenge={refreshChallengeData}
                Team={Team}
              />
            )
          }
        />
      )}
    </div>
  );
};

export default B_BiomFootballLayoutCha;
