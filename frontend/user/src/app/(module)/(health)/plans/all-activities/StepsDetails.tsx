'use client';

// React
import { Fragment, useEffect, useState } from 'react';

// Third-party Libraries
import { useFormik } from 'formik';
import * as Yup from 'yup';
import moment from 'moment';

// MUI Components
import Box from '@mui/material/Box';
import Grid from '@mui/material/Grid';

// Contexts and Hooks
import useAuth from '@/contexts/useAuth';
import { useTranslation } from '@/contexts/LangContext';
import { useApiQueries } from '@/api';
import { useErrorToast, useServerToast } from '@/utils/serverError';

// Constants and Mocks
import {
  BUTTON_TYPE,
  BUTTON_VARIANT_TYPE,
  NULL,
} from '@common/constants/defaults';
import { stepsList, timeFormate } from '@common/mocks/defaults';

// Components
import BigCalendar from '@/components/BigCalendar';
import Button from '@/components/Button';
import DatePicker from '@/components/DatePicker';
import Input from '@/components/Input';
import SelectBox from '@/components/SelectBox';

// Styles
import { Form } from '@/styles/common';

const StepsDetails = ({ ActName, getplans }: any) => {
  const { addUpdateQuery, getListQuery } = useApiQueries();
  const { user } = useAuth();
  const { t } = useTranslation();
  const [loading, setLoading] = useState(false);
  const [buttonloading, setButtonLoading] = useState(false);
  const serverErrorToast = useServerToast();
  const successToast = useErrorToast('success');
  const errorToast = useErrorToast('error');
  const [collectDate, setCollectDate] = useState<any>(null);
  const [statData, setStatData] = useState<any>({});
  const [listData, setListData] = useState([]);
  const [defaultDate, setDefaultDate] = useState<any>(new Date());
  const [statRecordData, setStatRecordData] = useState<any>({});

  const activityTypeName =
    ActName?.activity_id === 15 ||
    ActName?.activity_id === 11 ||
    ActName?.activity_id === 24
      ? 'Walking'
      : ActName?.activity_id === 7 || ActName?.activity_id === 9
      ? 'Activity Tracker'
      : ActName?.activity_id === 16
      ? 'Running'
      : ActName?.activity_id === 17
      ? 'Cycling'
      : ActName?.activity_id === 18
      ? 'Swimming'
      : null;

  const initialValues = {
    activityDate: moment(),
    timeFormat: timeFormate[0],
    activityUnit: stepsList[0],
    startTimeHr: '',
    startTimeMin: '',
    durationTimeHr: '',
    durationTimeMin: '',
    durationTimeSec: '',
    activityDistance: null,
    activityCalories: '',
    activityName: activityTypeName,
    collectionDate: null,
  };

  const handleSelect = (slotInfo: any) => {
    if (!slotInfo) return;

    const selectedDate = moment(slotInfo.start);
    setCollectDate(selectedDate.format('YYYY-MM-DD'));
    fetchTableData(selectedDate.format('YYYY-MM-DD'));
  };

  const validationSchema = Yup.object({
    activityDistance: Yup.number().required('Distance is required'),
  });

  const formik = useFormik({
    initialValues: initialValues,
    validationSchema: validationSchema,
    onSubmit: async (values: any) => {
      const startEndTime =
        values?.startTimeHr || values?.startTimeMin
          ? `${values?.startTimeHr}:${values?.startTimeMin}`
          : '';
      const selectactivityDate = moment(values.activityDate);
      setLoading(true);
      try {
        const createActivityFeed: any = await addUpdateQuery(
          'tracker/activity-feeds/create',
          {
            startTime: startEndTime,
            activityName: activityTypeName,
            duration:
              moment
                .duration({
                  hours: values.durationTimeHr,
                  minutes: values.durationTimeMin,
                  seconds: values.durationTimeSec,
                })
                .asSeconds() * 1000,
            userId: user?.id,
            timeFormat: values.timeFormat?.id,
            calories: values.activityCalories,
            distance: values.activityDistance,
            unit: values.activityUnit?.id,
            activityTypeId: ActName?.activity_id,
            collectionDate:
              selectactivityDate.format('YYYY-MM-DD') || collectDate,
            user_id: user?.id,
            org_id: user?.org_id,
          }
        );

        if (createActivityFeed?.data?.success === 1) {
          successToast(createActivityFeed?.data?.message);
          formik.resetForm();
          fetchTableData(defaultDate);
          setCollectDate(NULL);
          getplans();
        }
      } catch (error) {
        return serverErrorToast(error);
      } finally {
        setLoading(false);
      }
    },
  });

  const fetchGraphStat: any = async (date: any) => {
    setLoading(true);
    try {
      const listStatResponse = await getListQuery(
        'tracker/activity-feeds/graph-stat',
        {
          user_id: user?.id,
          date,
        }
      );
      if (listStatResponse?.data?.success === 1) {
        setStatData(listStatResponse?.data?.data?.calenderData);
        setStatRecordData(listStatResponse?.data?.data);
      }
    } catch (error) {
      serverErrorToast(error);
    } finally {
      setLoading(false);
    }
  };
  const fetchTableData = async (collectionDate: any) => {
    setLoading(true);
    try {
      setDefaultDate(collectionDate);
      const listDataResponse = await getListQuery(
        'tracker/activity-feeds/list',
        {
          userId: user?.id,
          collectionDate,
        }
      );
      if (listDataResponse?.data?.success === 1) {
        setListData(listDataResponse?.data?.data);
        fetchGraphStat(collectionDate);
      }
    } catch (error) {
      serverErrorToast(error);
    } finally {
      setLoading(false);
    }
  };

  const handleChangeMonth = (date: Date) => {
    const fatchedDate = moment(date).format('YYYY-MM-DD');
    fetchTableData(fatchedDate);
  };

  const handleCancel = () => {
    formik.resetForm();
    setCollectDate(null);
  };

  useEffect(() => {
    fetchGraphStat();
  }, []);

  return (
    <Fragment>
      <Grid container spacing={3} columns={{ xs: 6, sm: 6, md: 12 }}>
        <Grid size={{ xs: 12 }}>
          <Form onSubmit={formik.handleSubmit} noValidate>
            <Grid container spacing={2}>
              <Grid size={{ xs: 12 }}>
                <DatePicker
                  formik={formik}
                  name='activityDate'
                  label='Backdate here'
                  minDate={moment(ActName?.start_date)}
                  maxDate={moment(ActName?.end_date)}
                  required
                  disableFuture
                />
              </Grid>
              <Grid size={{ xs: 4 }}>
                <Input
                  formik={formik}
                  name='activityDistance'
                  type='number'
                  placeHolder='Distance'
                  height={56}
                  minValue={0}
                />
              </Grid>
              <Grid size={{ xs: 8 }}>
                <SelectBox
                  mb='0'
                  formik={formik}
                  name='activityUnit'
                  list={stepsList}
                  optionKey='value'
                  placeHolder='Select'
                  disableClearable={true}
                  size={14}
                  height={56}
                />
              </Grid>
            </Grid>
            <Box mt={3} flexGrow={1}>
              <Button
                type={BUTTON_TYPE.SUBMIT}
                loading={buttonloading}
                variant={BUTTON_VARIANT_TYPE.CONTAINED}
                text='Log'
                formik={formik}
                effect='progress'
                width={57}
                mr={10}
              />
              <Button
                className='outline-primary'
                onClick={handleCancel}
                width={79}
                text={'Cancel'}
              />
            </Box>
          </Form>
        </Grid>
        <Grid size={{ xs: 12 }}>
          <BigCalendar
            defaultDate={defaultDate}
            calendarData={statData}
            onSelectSlot={(slotInfo) => handleSelect(slotInfo)}
            onNavigate={(date: Date) => handleChangeMonth(date)}
          />
        </Grid>
      </Grid>
    </Fragment>
  );
};

export default StepsDetails;
