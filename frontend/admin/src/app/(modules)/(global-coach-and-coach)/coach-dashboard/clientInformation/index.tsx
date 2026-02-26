'use client';

// Libraries
import { useState, useEffect } from 'react';
import { useRouter, useSearchParams } from 'next/navigation';
import Typography from '@mui/material/Typography';
import Grid from '@mui/material/Grid';
import Box from '@mui/material/Box';
import moment from 'moment';
import _map from 'lodash/map';

// Common Components
import DatePicker from '@/components/DatePicker';
import Table from './table';

// Utils
import { EMPTY_ARRAY, DATE_FORMATE } from '@common/constants/defaults';
import { useServerToast } from '@/utils/serverError';
import { passDateFormatInRequest } from '@common/helpers/date';

// Redux
import { useDispatch } from '@/redux/store';
import { setTableFilter } from '@/redux/slices/commonSlice';

// API
import { useApiQueries } from '@/api';
import useAuth from '@/contexts/useAuth';

const ClientInformation = () => {
  const { getListQuery } = useApiQueries();
  const { user } = useAuth();
  const router = useRouter();
  const dispatch = useDispatch();
  const searchParams = useSearchParams();
  const serverErrorToast = useServerToast();

  const [loading, setLoading] = useState(false);
  const [selectDate, setSelectDate] = useState(moment());
  const [usersList, setUsersList] = useState<any>(EMPTY_ARRAY);

  const refresh = async (date: any) => {
    setLoading(true);
    try {
      const response: any = await getListQuery('/coach/coaches/dashboard', {
        coachdateof: passDateFormatInRequest(date),
      });
      if (response?.data?.success) {
        setUsersList(response?.data?.data?.ev_users);
        return setLoading(false);
      }
      setLoading(false);
      serverErrorToast(response);
    } catch (error) {
      setLoading(false);
      return serverErrorToast(error);
    }
  };

  useEffect(() => {
    const date: any = searchParams.get('date')
      ? moment(searchParams.get('date'))
      : moment();
    setSelectDate(date);
    refresh(date);
  }, []);

  useEffect(() => {
    dispatch(setTableFilter({ coachDashboard: `?${searchParams.toString()}` }));
  }, [searchParams]);

  return (
    <Box>
      <Grid
        container
        alignItems='center'
        spacing={2}
        marginTop={3.7}
        marginBottom={2.5}
      >
        <Grid size={{ xs: 12, sm: 12, md: 6, lg: 6 }}>
          <Typography variant='h2'>Client Information</Typography>
        </Grid>
        <Grid
          className='flex-justify-flex-end'
          size={{ xs: 12, sm: 12, md: 6, lg: 6 }}
          gap={1.3}
        >
          <DatePicker
            name='selectDate'
            value={selectDate}
            onChange={(date: any) => {
              setSelectDate(date);
            }}
            onAccept={() => {
              refresh(selectDate);
              router.push(
                `/coach-dashboard${`?date=${moment(selectDate).format(
                  DATE_FORMATE.MM_DD_YYYY
                )}`}`
              );
            }}
            width={180}
            disableClearable
          />
        </Grid>
      </Grid>
      <Table
        loading={loading}
        usersList={usersList}
        setLoading={setLoading}
        refresh={() => refresh(selectDate)}
      />
    </Box>
  );
};

export default ClientInformation;
