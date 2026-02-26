'use client';
// React and State Management
import { Fragment, useEffect } from 'react';
import { useState } from 'react';
import { useFormik } from 'formik';

// Components
import CardStyled from '@/components/Card';
import Under_dev from '@/components/under_dev';
import FootballChallengeLogForm from './component/FootballChallengeLogForm';
import FootballChallengeLogHistory from './component/FootballChallengeLogHistory';
import FootballChallengeTeam from './component/FootballChallengLog';
import FootballTeamCard from './component/Footballtabs';

// Material-UI
import Box from '@mui/material/Box';

// Contexts
import { useTranslation } from '@/contexts/LangContext';

// Utils
import _map from 'lodash/map';
import { useServerToast } from '@/utils/serverError';

// Styles
import styled from '@emotion/styled';
import { useRouter } from 'next/navigation';
import Challenge4X8Grid from '../../components/Challenge4X8Grid';
import DateRangeInput from '@/components/DateRange/DateRangeInput';
import moment from 'moment';
import useAuth from '@/contexts/useAuth';
import { useApiQueries } from '@/api';
import { getDateFormat } from '@common/helpers/date';
import { NULL } from '@common/constants/defaults';

const A_FootballStepChallenge = ({
  data,
  type,
  teamidchat,
  refreshList,
}: any) => {
  const { t } = useTranslation();
  const { user } = useAuth();
  const router = useRouter();
  const { getListQuery } = useApiQueries();
  const [loading, setLoading] = useState(false);
  const serverErrorToast = useServerToast();
  const [feedListData, setListData] = useState<any>([]);
  const initialValues = {
    water_log_date: '',
  };
  const Team = data?.sc?.team === 1;
  const Group = data?.sc?.group_status === 1;

  const gridSize = (() => {
    if (Team && Group) return { xs: 12, sm: 12, md: 6 };
    return { xs: 12, sm: 12, md: 12 };
  })();
  const [isToday, setisToday] = useState(2);

  const handleTabChange = (selectedValue: number) => {
    setisToday(selectedValue);
  };

  const fetchTableData: any = async (start_date: any, end_date: any) => {
    setLoading(true);
    try {
      const listDataResponse = await getListQuery(
        'tracker/activity-feeds/list',
        {
          userId: user?.id,
          // collectionDate,
          schedule_id: data?.sc?.id,
          start_date: getDateFormat(start_date, 'YYYY-MM-DD'),
          end_date: getDateFormat(end_date, 'YYYY-MM-DD'),
          logType: data?.sc?.countstepswith === 'realstep' ? 'Tracker' : NULL,
        }
      );
      if (listDataResponse?.data?.success === 1) {
        setListData(listDataResponse?.data?.data);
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

  return (
    <div>
      {!data ? (
        <CardStyled>
          <Under_dev modulename={t('Biometric Football Step')} />
        </CardStyled>
      ) : (
        <Fragment>
          <Challenge4X8Grid
            refreshList={() => {
              refreshList();
              fetchTableData(
                moment(data?.sc?.start_date),
                getDateFormat(new Date(), 'YYYY-MM-DD')
              );
            }}
            data={data}
            // Form -------------------
            formContainer={
              data?.sc?.countstepswith !== 'realstep' && (
                <FootballChallengeLogForm
                  data={data}
                  refreshList={() => {
                    refreshList();
                    fetchTableData(
                      moment(data?.sc?.start_date),
                      getDateFormat(new Date(), 'YYYY-MM-DD')
                    );
                  }}
                />
              )
            }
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
            customSizemd={data?.sc?.countstepswith === 'realstep' ? 12 : 8}
            // Log History -------------------
            LogHistoryContainer={
              <FootballChallengeLogHistory
                data={data}
                listData={feedListData}
                refreshList={() => {
                  refreshList();
                  fetchTableData(
                    moment(data?.sc?.start_date),
                    getDateFormat(new Date(), 'YYYY-MM-DD')
                  );
                }}
              />
            }
            // Log Bars -------------------
            LogContainer={<FootballChallengeTeam getc={data} />}
            // Team Leader Board -------------------
            TeamLeaderContainerTitle={' '}
            TeamLeaderContainer={
              (Team || Group) && (
                <FootballTeamCard
                  data={data}
                  type={type}
                  onTabChange={handleTabChange}
                  refreshList={refreshList}
                  gridSize={gridSize}
                  Team={Team}
                  Group={Group}
                />
              )
            }
            showTeamsTopButtons={true}
            onTabChange={handleTabChange}
          />
        </Fragment>
      )}
    </div>
  );
};

export default A_FootballStepChallenge;
