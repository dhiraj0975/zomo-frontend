'use client';

import {
  createBingoWeeksLabel,
  getOneScheduleChallenge,
} from '@/redux/actions/oragnizationActions/Challenges';
import { useEffect, useState } from 'react';
import ZomoLoadingScreen from '@/components/Zomo_Loading';
import _size from 'lodash/size';
import PageContainer from '@/components/Container/pageContainer';
import { setDatePicker } from '@common/helpers/date';
import { useErrorToast, useServerToast } from '@/utils/serverError';
import { useFormik } from 'formik';
import { useParams, useRouter } from 'next/navigation';
import _map from 'lodash/map';
import Input from '@/components/Input';
import Stack from '@mui/material/Stack';
import Grid from '@mui/material/Grid';
import Button from '@/components/Button';
import {
  BUTTON_TYPE,
  EMPTY_ARRAY,
  EMPTY_STRING,
} from '@common/constants/defaults';
import { ORG_ROUTE } from '@/utils/routeConstant';
import _isEmpty from 'lodash/isEmpty';
import _forEach from 'lodash/forEach';
import _includes from 'lodash/includes';
import _filter from 'lodash/filter';
import useAuth from '@/contexts/useAuth';
import WithRole from '@/utils/withRole';
import { useApiQueries } from '@/api';
import IconButtonStyled from '@/components/IconButton';
import { BackSvg } from '@/images/module';
import { modulesAccess } from '@/utils/allowRoles';
import { RootState, useSelector } from '@/redux/store';
import { useTranslation } from '@/contexts/LangContext';

const AddFitnessWeek = () => {
  const { t } = useTranslation();
  const { addUpdateQuery, getOneQuery } = useApiQueries();
  const { id } = useParams<any>();
  const { user } = useAuth();
  const [loading, setLoading] = useState(false);
  const [addLoading, setAddLoading] = useState(false);
  const scheduleId = _size(id) > 0 ? parseInt(id[0]) : null;
  const router = useRouter();
  const serverErrorToast = useServerToast();
  const successToast = useErrorToast('success');
  const [challengeData, setChallengeData] = useState<any>();
  const { tableFilter } = useSelector((state: RootState) => state.commonSlice);

  useEffect(() => {
    if (scheduleId) {
      setDefaultData(scheduleId);
    }
  }, [scheduleId]);

  const setDefaultData = async (id: any) => {
    setLoading(true);
    const res = await getOneScheduleChallenge(getOneQuery, {
      id,
      org_id: user?.org_id,
    });
    if (res?.success === 1) {
      const challengeData = res?.data;
      setChallengeData(challengeData);
      let weeksLabel: any[] = [];

      const start =
        challengeData.start_date && setDatePicker(challengeData.start_date);
      const end =
        challengeData.end_date && setDatePicker(challengeData.end_date);
      const week = end.diff(start, 'weeks') + 1;
      _map(new Array(week), (_, index) => {
        weeksLabel.push({
          week_no: index + 1,
          schedule_id: scheduleId,
          week_custom_name: EMPTY_STRING,
        });
      });

      let newData = [...weeksLabel];
      if (!_isEmpty(challengeData.weeklabel)) {
        _forEach(challengeData.weeklabel, (weekData: any) => {
          const index = weekData.week_no - 1;
          newData[index] = weekData;
        });
      }

      formik.setFieldValue('week_labels_list', newData);
    } else {
      serverErrorToast(res);
    }
    setLoading(false);
  };

  const formik = useFormik<any>({
    initialValues: {
      week_labels_list: EMPTY_ARRAY,
    },
    onSubmit: (values) => {
      handleSubmit(values);
    },
  });

  const handleSubmit = async (values: any) => {
    setAddLoading(true);

    const weeks = _filter(values.week_labels_list, (week: any) => {
      if (week.id) {
        return true;
      } else {
        return !_isEmpty(week.week_custom_name);
      }
    });

    if (_isEmpty(weeks)) {
      setAddLoading(false);
      return serverErrorToast({
        message: 'Please fill at least one week name',
      });
    }

    const payload = {
      id: scheduleId,
      challenge_id: challengeData.challenge_id,
      weeks: weeks,
    };
    const res = await createBingoWeeksLabel(addUpdateQuery, payload);
    if (res?.success === 1) {
      successToast(res?.message);
      setDefaultData(scheduleId);
    } else {
      serverErrorToast(res);
    }
    setAddLoading(false);
  };

  if (loading) {
    return <ZomoLoadingScreen />;
  }

  return (
    <PageContainer
      moduleTitle='Challenges'
      pageTitle='Week Details'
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
        <Grid container spacing={2}>
          {_map(formik.values.week_labels_list, (Data, index) => {
            return (
              <Grid size={{ xs: 12, sm: 12, md: 6, lg: 4 }}>
                <Input
                  formik={formik}
                  name={`week_labels_list[${index}].week_custom_name`}
                  value={Data['week_custom_name']}
                  label={`${t('Week')} ${index + 1}`}
                  onChange={(value: string) => {
                    formik.setFieldValue(
                      `week_labels_list[${index}].week_custom_name`,
                      value
                    );
                  }}
                />
              </Grid>
            );
          })}
        </Grid>
        <Stack direction={'row'} mt={'8px'} gap={'14px'} flexWrap={'wrap'}>
          <Button
            type={BUTTON_TYPE.SUBMIT}
            loading={addLoading || loading}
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
    </PageContainer>
  );
};

export default WithRole(AddFitnessWeek, modulesAccess.challenges);
