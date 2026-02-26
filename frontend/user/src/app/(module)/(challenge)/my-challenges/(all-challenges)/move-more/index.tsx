'use client';
// Libraries
import { useState, useEffect, Fragment } from 'react';
import styled from '@emotion/styled';

// Material-UI Components
import Box from '@mui/material/Box';
import Grid from '@mui/material/Grid';

// Common Components
import CardStyled from '@/components/Card';
import ChallengesHeader from '../../components/ChallengesHeader';
import MoveMoreAccordions from './component/MoveMoreAccordions';
import MoveMoreChallengeLogForm from './component/MoveMoreChallengeLogForm';
import MoveMoreChallengeLogHistory from './component/MoveMoreChallengeLogHistory';

// Utils
import { useApiQueries } from '@/api';
import { useServerToast } from '@/utils/serverError';

// Contexts
import useAuth from '@/contexts/useAuth';
import { NULL } from '@common/constants/defaults';
import DateRangeInput from '@/components/DateRange/DateRangeInput';
import moment from 'moment';
import { getDateFormat } from '@common/helpers/date';

const A_MoveMoreChallenge = ({ data, teamidchat, refreshList }: any) => {
  const { getListQuery } = useApiQueries();
  const [loading, setLoading] = useState(false);
  const serverErrorToast = useServerToast();
  const { user } = useAuth();
  const [feedListData, setListData] = useState<any>([]);

  const fetchTableData: any = async (start_date: any, end_date: any) => {
    setLoading(true);
    try {
      const listDataResponse = await getListQuery(
        'tracker/activity-feeds/list',
        {
          userId: user?.id,
          start_date: getDateFormat(start_date, 'YYYY-MM-DD'),
          end_date: getDateFormat(end_date, 'YYYY-MM-DD'),
          logType: data?.sc?.countstepswith === 'realstep' ? 'Tracker' : NULL,
          schedule_id: data?.sc?.id,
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
  return (
    <Fragment>
      <ChallengesHeader data={data} teamidchat={teamidchat} />
      <Grid container spacing={3} mb={{ xs: 2, md: 3 }}>
        {data?.sc?.countstepswith !== 'realstep' && (
          <Grid size={{ xs: 12, sm: 12, md: 4 }}>
            <CardStyled IncardTitle='Activity Log' height='auto' mb={'0'}>
              <MoveMoreChallengeLogForm
                refreshList={() => {
                  fetchTableData(
                    moment(data?.sc?.start_date),
                    moment().format('YYYY-MM-DD')
                  );
                  refreshList();
                }}
                data={data}
              />
            </CardStyled>
          </Grid>
        )}
        <Grid
          size={{
            xs: 12,
            sm: 12,
            md: data?.sc?.countstepswith === 'realstep' ? 12 : 8,
          }}
          maxWidth={'100%'}
        >
          <CardStyled
            IncardTitle='Activity History'
            height='auto'
            mb={'0'}
            filterHere={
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
          >
            <MoveMoreChallengeLogHistory
              data={feedListData}
              mainData={data}
              refreshList={() => {
                fetchTableData(
                  moment(data?.sc?.start_date),
                  moment().format('YYYY-MM-DD')
                );
                refreshList();
              }}
            />
          </CardStyled>
        </Grid>
      </Grid>
      <CardStyled>
        <MoveMoreAccordions
          data={data}
          refreshList={() => {
            fetchTableData(
              moment(data?.sc?.start_date),
              moment().format('YYYY-MM-DD')
            );
            refreshList();
          }}
        />
      </CardStyled>
    </Fragment>
  );
};

export default A_MoveMoreChallenge;
