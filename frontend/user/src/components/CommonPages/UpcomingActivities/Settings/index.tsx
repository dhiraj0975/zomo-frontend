// Libraries
import React, { Fragment, useEffect, useState } from 'react';
import { useFormik } from 'formik';
import Skeleton from '@mui/material/Skeleton';
import Stack from '@mui/material/Stack';
import Typography from '@mui/material/Typography';
import Grid from '@mui/material/Grid';
import styled from '@emotion/styled';
import _map from 'lodash/map';
import _size from 'lodash/size';
import _find from 'lodash/find';

// Common Components
import CustomizedSwitch from '@/components/Switch/Switch';
import SelectBox from '@/components/SelectBox';
import Button from '@/components/Button';

// Contexts
import useAuth from '@/contexts/useAuth';
import { useTranslation } from '@/contexts/LangContext';

// Utils
import { BUTTON_TYPE, EMPTY_ARRAY, NULL } from '@common/constants/defaults';
import { useErrorToast, useServerToast } from '@/utils/serverError';
import { ApiCrudResponse } from '@common/types/defaults';
import {
  UpcomingActivitiesSettingsProps,
  ViewListItem,
  ViewListData,
  DashboardSettings,
  DashboardSettingsResponse,
} from '../types';

// Redux
import {
  addUpdateUpcomingActivitiesSettings,
  getUpcomingActivitiesSettings,
} from '@/redux/actions/oragnizationActions/upcomingActivities';

// API
import { useApiQueries } from '@/api';

// Icons
import {
  ChallengesSVG,
  EventSVG,
  IncentiveSVG,
  ManualActivitiesSVG,
} from '@/images/module';

const StyledCard = styled(Stack)`
  height: 100%;
  gap: 8px;
  padding: 24px;
  border-radius: 12px;
  background-color: var(--module-card-back-color);
  cursor: pointer;
`;

const IconBox = styled(Stack)`
  width: 36px;
  height: 36px;
  justify-content: center;
  align-items: center;
  border-radius: 50%;
  background: var(--action-background-color);

  & svg {
    width: 20px;
    height: 20px;
  }
`;

const Loading = () => (
  <Stack direction={'column'} gap={3}>
    <Skeleton variant='rounded' width={'100%'} height={56} />
    <Grid container spacing={'24px'}>
      {_map([1, 2, 3, 4], (activity, index) => (
        <Grid key={activity} size={{ xs: 12, sm: 6, md: 4, lg: 3 }}>
          <StyledCard>
            <Stack
              direction={'row'}
              justifyContent={'space-between'}
              alignItems={'center'}
            >
              <Skeleton variant='circular' width={36} height={36} />
              <Skeleton variant='rounded' width={36} height={22} />
            </Stack>
            <Skeleton variant='rounded' width={'100%'} height={25} />
            <Skeleton variant='rounded' width={'100%'} height={48} />
            <Skeleton variant='rounded' width={'100%'} height={25} />
          </StyledCard>
        </Grid>
      ))}
    </Grid>
    <Stack direction={'row'} mt={'8px'} gap={'14px'} flexWrap={'wrap'}>
      <Skeleton variant='rounded' width={100} height={42} />
      <Skeleton variant='rounded' width={100} height={42} />
    </Stack>
  </Stack>
);

const UpcomingActivitiesSettings = ({
  organizationId,
  isReadOnly = false,
}: UpcomingActivitiesSettingsProps) => {
  const { addUpdateQuery, getOneQuery } = useApiQueries();

  const { t } = useTranslation();
  const { user } = useAuth();

  const [settingDetails, setSettingDetails] =
    useState<DashboardSettings | null>(NULL);
  const [viewList, setViewList] = useState<Array<ViewListItem>>(EMPTY_ARRAY);
  const [loading, setLoading] = useState<boolean>(false);
  const [addLoading, setAddLoading] = useState<boolean>(false);

  const serverErrorToast = useServerToast();
  const successToast = useErrorToast('success');

  const timeLineList: any[] = [
    { id: 1, title: '1 month' },
    { id: 2, title: '2 month' },
    { id: 3, title: '3 month' },
    { id: 6, title: '6 month' },
    { id: 9, title: '9 month' },
    { id: 12, title: '12 month' },
  ];

  const setDefaultViewList = (data?: ViewListData) => {
    return setViewList([
      {
        id: 1,
        activity: 'Events',
        icon: <EventSVG fillColor='var(--body-text-color)' />,
        description: 'Display Upcoming Events On The Dashboard',
        status: data?.events ?? 0,
      },
      {
        id: 2,
        activity: 'Challenges',
        icon: <ChallengesSVG fillColor='var(--body-text-color)' />,
        description: 'Display Upcoming Challenges On The Dashboard',
        status: data?.challenges ?? 0,
      },
      {
        id: 3,
        activity: 'Manual Activities',
        icon: <ManualActivitiesSVG fillColor='var(--body-text-color)' />,
        description: 'Display Upcoming Manual Activities On The Dashboard',
        status: data?.manual_entry ?? 0,
      },
      {
        id: 4,
        activity: 'Incentive',
        icon: <IncentiveSVG fillColor='var(--body-text-color)' />,
        description: 'Display Upcoming Incentive On The Dashboard',
        status: data?.incentive ?? 0,
      },
    ]);
  };

  const [initialValues] = useState<any>({
    timeline: NULL,
  });

  const setDefaultValue = async () => {
    setLoading(true);
    const response: DashboardSettingsResponse =
      await getUpcomingActivitiesSettings(getOneQuery, {
        org_id: organizationId || user.org_id,
      });
    if (response?.success === 1) {
      setSettingDetails(response?.data);
      setDefaultViewList(response?.data);
      formik.setFieldValue(
        'timeline',
        _find(timeLineList, (list) => list?.id === response?.data?.timeline) ||
          NULL
      );
    } else {
      serverErrorToast(response);
    }
    setLoading(false);
  };

  useEffect(() => {
    setDefaultValue();
    setDefaultViewList();
  }, []);

  const formik = useFormik({
    initialValues: initialValues,
    onSubmit: async (values) => {
      setAddLoading(true);
      const response: ApiCrudResponse =
        await addUpdateUpcomingActivitiesSettings(
          addUpdateQuery,
          {
            id: settingDetails?.id,
            org_id: organizationId || user.org_id,
            events: viewList[0]?.status,
            challenges: viewList[1]?.status,
            manual_entry: viewList[2]?.status,
            incentive: viewList[3]?.status,
            timeline: values?.timeline?.id,
          },
          settingDetails?.id
        );
      if (response?.success === 1) {
        successToast(response?.message);
      } else {
        serverErrorToast(response);
      }
      setAddLoading(false);
    },
  });

  const changeStatus = (id: number, status: number) => {
    const updatedList = _map(viewList, (record: any) => {
      if (record.id === id) {
        return {
          ...record,
          status,
        };
      }
      return record;
    });
    setViewList(updatedList);
  };

  return (
    <Fragment>
      {loading ? (
        <Loading />
      ) : (
        <Stack component={'form'} gap={'16px'} onSubmit={formik.handleSubmit}>
          <SelectBox
            list={timeLineList}
            formik={formik}
            name={`timeline`}
            value={formik?.values?.timeline}
            label='Timeline'
            optionKey='name'
            mb={'0'}
          />
          <Grid container spacing={'24px'}>
            {_map(viewList, (activity: ViewListItem, index) => (
              <Grid key={activity.id} size={{ xs: 12, sm: 6, md: 4, lg: 3 }}>
                <StyledCard>
                  <Stack
                    direction={'row'}
                    justifyContent={'space-between'}
                    alignItems={'center'}
                  >
                    <IconBox>{activity.icon}</IconBox>
                    <CustomizedSwitch
                      defaultChecked={activity.status ? true : false}
                      onChange={() => {
                        changeStatus(
                          activity?.id,
                          activity?.status === 1 ? 0 : 1
                        );
                      }}
                    />
                  </Stack>
                  <Typography variant='body2' fontWeight={500}>
                    {t(activity.activity)}
                  </Typography>
                  <Typography fontWeight={400}>
                    {t(activity.description)}
                  </Typography>
                  <Typography
                    fontWeight={400}
                    color={activity.status === 1 ? '#1DC894' : '#F1416C'}
                    textAlign={'center'}
                    mt={2}
                  >
                    {activity.status === 1 ? t('Visible') : t('Not Visible')}
                  </Typography>
                </StyledCard>
              </Grid>
            ))}
          </Grid>
          {!isReadOnly && (
            <Stack direction={'row'} mt={'8px'} gap={'14px'} flexWrap={'wrap'}>
              <Button
                type={BUTTON_TYPE.SUBMIT}
                formik={formik}
                effect='progress'
                loading={loading || addLoading}
                text={'Save'}
              />
              <Button
                className='outline-primary'
                text={'Cancel'}
                onClick={() => formik.resetForm()}
              />
            </Stack>
          )}
        </Stack>
      )}
    </Fragment>
  );
};

export default UpcomingActivitiesSettings;
