'use client';

import { useFormik } from 'formik';
import { useEffect, useState } from 'react';
import DatePicker from '@/components/DatePicker';
import _map from 'lodash/map';
import _includes from 'lodash/includes';
import Stack from '@mui/material/Stack';
import {
  BUTTON_TYPE,
  CH_BIO_TYPE,
  CH_TYPE,
  DATE_FORMATE,
  EMPTY_STRING,
  NULL,
} from '@common/constants/defaults';
import PageContainer from '@/components/Container/pageContainer';
import Button from '@/components/Button';
import moment from 'moment';
import * as Yup from 'yup';
import {
  addUpdateScheduleChallenge,
  getEndDateFromStartDate,
  getOneScheduleChallenge,
} from '@/redux/actions/oragnizationActions/Challenges';
import { ORG_ROUTE } from '@/utils/routeConstant';
import { useParams, useRouter } from 'next/navigation';
import { useErrorToast, useServerToast } from '@/utils/serverError';
import _size from 'lodash/size';
import useAuth from '@/contexts/useAuth';
import WithRole from '@/utils/withRole';
import { useApiQueries } from '@/api';
import IconButtonStyled from '@/components/IconButton';
import { BackSvg } from '@/images/module';
import { getDateFormat, setDatePicker } from '@common/helpers/date';
import { modulesAccess } from '@/utils/allowRoles';
import { RootState, useSelector } from '@/redux/store';

const ChangeDate = () => {
  const { addUpdateQuery, getOneQuery } = useApiQueries();
  const [loading, setLoading] = useState(false);
  const router = useRouter();
  const { id } = useParams<any>();
  const { user } = useAuth();
  const editId = _size(id) > 0 ? parseInt(id[0]) : NULL;
  const [challengeData, setChallengeData] = useState<any>(NULL);
  const [endDate, setEndDate] = useState<any>(NULL);
  const successToast = useErrorToast('success');
  const serverErrorToast = useServerToast();
  const { tableFilter } = useSelector((state: RootState) => state.commonSlice);

  const validationSchema = Yup.object().shape({
    start_date: Yup.date()
      .typeError('Please enter a valid date in the format MM-DD-YYYY')
      .required('Challenge Start Date is required'),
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
      .required('Challenge End Date is required'),
    reg_start_date: Yup.date()
      .typeError('Please enter a valid date in the format MM-DD-YYYY')
      .required('Registration Start Date is required'),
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
      .required('Registration End Date is required'),
  });

  const formik = useFormik({
    initialValues: {
      start_date: NULL,
      end_date: NULL,
      reg_start_date: NULL,
      reg_end_date: NULL,
    },
    validationSchema: validationSchema,
    onSubmit: (values) => {
      handleSubmit(values);
    },
  });

  const maxDate = (weektimeframe: any, weeksteps: any) => {
    if (challengeData?.challenge?.bio_challenge_type === CH_BIO_TYPE.OLYMPICS) {
      return endDate || NULL;
    }
    if (
      challengeData?.challenge?.bio_challenge_type !==
        CH_BIO_TYPE.BINGO_LAYOUT &&
      challengeData?.challenge?.bio_challenge_type !== CH_BIO_TYPE.MOVE_MORE
    ) {
      const startDate = moment(formik.values.start_date).startOf('day');
      if (startDate) {
        if (weektimeframe) {
          return startDate?.add(weektimeframe, 'weeks');
        } else if (_size(weeksteps) > 0) {
          return weeksteps[0]?.week_steps !== 0
            ? startDate?.add(_size(weeksteps), 'weeks').subtract(1, 'day')
            : NULL;
        } else {
          return NULL;
        }
      } else {
        return NULL;
      }
    }
  };

  const handleChangeStartDate = async (date: any) => {
    if (
      challengeData?.challenge?.bio_challenge_type === CH_BIO_TYPE.OLYMPICS ||
      (challengeData?.challenge?.challenge_type === CH_TYPE.H &&
        challengeData?.challenge?.bio_challenge_type ===
          CH_BIO_TYPE.HEALTHY_HABIT_WEEK_LAYOUT)
    ) {
      const res = await getEndDateFromStartDate(getOneQuery, {
        challenge_id: challengeData?.challenge_id,
        sdate: getDateFormat(date, DATE_FORMATE.YYYY_MM_DD),
      });
      if (res?.success === 1) {
        formik.setFieldValue('end_date', setDatePicker(res?.data));
        setEndDate(setDatePicker(res?.data));
      } else {
        serverErrorToast(res);
      }
    }

    if (
      !_includes(
        [CH_BIO_TYPE.BINGO_LAYOUT, CH_BIO_TYPE.MOVE_MORE, CH_BIO_TYPE.FITNESS],
        challengeData?.challenge?.bio_challenge_type
      )
    ) {
      const startDate = moment(date).startOf('day');
      if (challengeData?.weektimeframe) {
        formik.setFieldValue(
          'end_date',
          startDate.add(challengeData?.weektimeframe, 'weeks')
        );
      }
      if (_size(challengeData?.weekstep) > 0) {
        if (challengeData?.weekstep[0]?.week_steps !== 0) {
          formik.setFieldValue(
            'end_date',
            startDate
              .add(_size(challengeData?.weekstep), 'weeks')
              .subtract(1, 'day')
          );
        }
      }
      if (_size(challengeData?.checkpoint) > 0) {
        const daysinfo = _map(challengeData?.checkpoint, 'checkpointdays');
        const dayscount = Math.max(...daysinfo) - 1;

        formik.setFieldValue('end_date', startDate.add(dayscount, 'days'));
      }
    }
  };

  useEffect(() => {
    if (editId) {
      setDefaultData(editId);
    }
  }, [editId]);

  const setDefaultData = async (editId: any) => {
    setLoading(true);
    const res = await getOneScheduleChallenge(getOneQuery, {
      id: editId,
      org_id: user?.org_id,
    });
    if (res?.success === 1) {
      setChallengeData(res?.data);
    } else {
      serverErrorToast(res);
    }
    setLoading(false);
  };

  const handleSubmit = async (values: any) => {
    setLoading(true);
    const formData = new FormData();
    formData.append('id', JSON.stringify(editId));
    formData.append('challenge_id', challengeData?.challenge_id);
    formData.append('org_id', user.org_id);
    formData.append('is_copy', '0');
    values.reg_end_date &&
      formData.append(
        'reg_end_date',
        moment(values.reg_end_date).startOf('day').format('YYYY-MM-DD HH:mm:ss')
      );
    values.reg_start_date &&
      formData.append(
        'reg_start_date',
        moment(values.reg_start_date)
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

    formData.append('updateType', '3');
    const res = await addUpdateScheduleChallenge(
      addUpdateQuery,
      formData,
      editId
    );
    if (res?.success === 1) {
      successToast(res?.message);
      router.push(ORG_ROUTE.SCHEDULE_CHALLENGES);
    } else {
      serverErrorToast(res);
    }
    setLoading(false);
  };

  return (
    <PageContainer
      moduleTitle='Challenges'
      pageTitle='Change Date'
      plugin='Challenge'
      startIcon={
        <IconButtonStyled
          onClick={() => {
            router.back();
          }}
          sx={{ mr: 1 }}
        >
          <BackSvg fillColor='var(--icon-opacity)' />
        </IconButtonStyled>
      }
    >
      <Stack component={'form'} gap={'16px'} onSubmit={formik.handleSubmit}>
        <Stack
          direction={{ sm: 'column', md: 'row' }}
          gap={{ xs: '16px', md: '24px' }}
        >
          <DatePicker
            formik={formik}
            name='start_date'
            label='Challenge Start Date'
            maxDate={formik.values.end_date}
            onChange={handleChangeStartDate}
            disablePast
            required
          />
          <DatePicker
            formik={formik}
            name='end_date'
            minDate={formik.values.start_date}
            maxDate={maxDate(
              challengeData?.weektimeframe,
              challengeData?.weeksteps
            )}
            label='Challenge End Date'
            disablePast
            required
          />
        </Stack>
        <Stack
          direction={{ sm: 'column', md: 'row' }}
          gap={{ xs: '16px', md: '24px' }}
        >
          <DatePicker
            formik={formik}
            name='reg_start_date'
            label='Registration Start Date'
            maxDate={formik.values.start_date}
            required
          />
          <DatePicker
            formik={formik}
            name='reg_end_date'
            minDate={formik.values.reg_start_date}
            label='Registration End Date'
            required
          />
        </Stack>
        <Stack direction={'row'} mt={'8px'} gap={'14px'} flexWrap={'wrap'}>
          <Button
            type={BUTTON_TYPE.SUBMIT}
            loading={loading}
            text={'Save'}
            formik={formik}
            effect='progress'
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
    </PageContainer>
  );
};

export default WithRole(ChangeDate, modulesAccess.challenges);
