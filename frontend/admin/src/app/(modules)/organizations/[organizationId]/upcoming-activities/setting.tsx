'use client';

// Libraries
import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { useFormik } from 'formik';
import Typography from '@mui/material/Typography';
import Box from '@mui/material/Box';
import Grid from '@mui/material/Grid';
import Stack from '@mui/material/Stack';
import Skeleton from '@mui/material/Skeleton';
import _map from 'lodash/map';
import _find from 'lodash/find';

// Common Components
import Switch from '@/components/Switch';
import Button from '@/components/Button';
import SelectBox from '@/components/SelectBox';
import { Form, StatusSectionStyled } from '@/styles/common';

// Utils
import {
  BUTTON_TYPE,
  BUTTON_VARIANT_TYPE,
  EMPTY_STRING,
  EMPTY_ARRAY,
  NULL,
} from '@common/constants/defaults';
import { useServerToast, useErrorToast } from '@/utils/serverError';

// Redux
import { useSelector, RootState } from '@/redux/store';

// API
import { useApiQueries } from '@/api';

const timeLineList = [
  { id: 1, title: '1 month' },
  { id: 2, title: '2 month' },
  { id: 3, title: '3 month' },
  { id: 6, title: '6 month' },
  { id: 9, title: '9 month' },
  { id: 12, title: '12 month' },
];

const Setting = ({
  loading,
  organizationId,
  settingDetailsLoading,
  setSettingDetailsLoading,
  settingDetails,
}: any) => {
  const { addUpdateQuery } = useApiQueries();
  const router = useRouter();
  const serverErrorToast = useServerToast();
  const successToast = useErrorToast('success');

  const { tableFilter } = useSelector(
    (state: RootState) => state.commonReducer
  );

  const [viewList, setViewList] = useState<any>(EMPTY_ARRAY);
  const [initialValues] = useState<any>({
    timeLine: NULL,
  });

  const setSettingDetails = (data?: any) => {
    formik.setFieldValue(
      'timeLine',
      _find(timeLineList, { id: data?.timeline }) || NULL
    );
    setViewList([
      {
        id: 1,
        title: 'Events',
        status: data?.events,
      },
      {
        id: 2,
        title: 'Challenges',
        status: data?.challenges,
      },
      {
        id: 3,
        title: 'Manual Entry Activities',
        status: data?.manual_entry,
      },
      {
        id: 4,
        title: 'Incentive Campaign Rewards',
        status: data?.incentive,
      },
      {
        id: 5,
        title: 'Future-Nutrition and Exercise Plans',
        status: data?.future_plan,
      },
    ]);
  };

  useEffect(() => {
    setSettingDetails(settingDetails);
  }, [settingDetails]);

  const formik = useFormik({
    initialValues,
    onSubmit: async (values) => {
      setSettingDetailsLoading(true);
      try {
        const response: any = await addUpdateQuery(
          '/up-coming-activities/setting/update',
          {
            id: settingDetails?.id,
            org_id: organizationId,
            events: viewList[0]?.status,
            challenges: viewList[1]?.status,
            manual_entry: viewList[2]?.status,
            incentive: viewList[3]?.status,
            future_plan: viewList[4]?.status,
            timeline: values?.timeLine?.id,
          },
          'put'
        );
        if (response?.data?.success) {
          successToast('Setting has been updated successfully.');
          return setSettingDetailsLoading(false);
        }
        setSettingDetailsLoading(false);
        serverErrorToast(response);
      } catch (error) {
        setSettingDetailsLoading(false);
        return serverErrorToast(error);
      }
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
    <Form onSubmit={formik.handleSubmit} noValidate>
      <Grid container alignItems='center' spacing={2} marginBottom={3.7}>
        <Grid size={{ xs: 12, sm: 12, md: 4, lg: 4 }}>
          <Typography variant='h2'>Setting For Dashboard</Typography>
        </Grid>
        <Grid
          size={{ xs: 12, sm: 12, md: 8, lg: 8 }}
          gap={1.3}
          sx={StatusSectionStyled}
        >
          <Button
            type={BUTTON_TYPE.SUBMIT}
            variant={BUTTON_VARIANT_TYPE.CONTAINED}
            text='Save'
            backgroundColor='var(--color-button-background-alt)'
            borderColor='var(--color-button-background-alt)'
            loading={settingDetailsLoading}
            width={85}
          />
          <Button
            variant={BUTTON_VARIANT_TYPE.CONTAINED}
            text='Cancel'
            backgroundColor='var(--color-button-background-secondary)'
            textColor='var(--color-button-text-secondary)'
            borderColor='var(--color-button-background-secondary)'
            onClick={() =>
              router.push(
                `/organizations${tableFilter?.organizations || EMPTY_STRING}`
              )
            }
            width={85}
          />
        </Grid>
      </Grid>
      <Box maxWidth={{ lg: '30%', xl: '30%' }}>
        <Stack direction='row' spacing={2} marginBottom={2}>
          <Box flexGrow={1}>
            <Typography>Objects</Typography>
          </Box>
          <Box width={42}>
            <Typography>Action</Typography>
          </Box>
        </Stack>
        {_map(viewList, (item, index) => (
          <Stack direction='row' spacing={2} key={index} marginBottom={2}>
            <Box flexGrow={1}>
              <Typography color='var(--color-title)' fontWeight={600}>
                {item?.title}
              </Typography>
            </Box>
            <Box display='flex' justifyContent='center' width={40}>
              {loading ? (
                <Skeleton animation='wave' variant='text' width={100} />
              ) : (
                <Switch
                  defaultChecked={item?.status === 1 ? true : false}
                  onChange={() =>
                    changeStatus(item?.id, item?.status === 1 ? 0 : 1)
                  }
                />
              )}
            </Box>
          </Stack>
        ))}
        <SelectBox
          list={timeLineList}
          formik={formik}
          name='timeLine'
          label='Time Line'
          placeHolder='-Select Time Line-'
          optionKey='full_name'
        />
      </Box>
    </Form>
  );
};

export default Setting;
