'use client';

import { Fragment, useState } from 'react';
import Stack from '@mui/material/Stack';
import Button from '@/components/Button';
import { useRouter } from 'next/navigation';
import useAuth from '@/contexts/useAuth';
import _size from 'lodash/size';
import _isEmpty from 'lodash/isEmpty';
import { useErrorToast, useServerToast } from '@/utils/serverError';
import * as Yup from 'yup';
import { useFormik } from 'formik';
import { BUTTON_TYPE, EMPTY_ARRAY, NULL } from '@common/constants/defaults';
import SelectBox from '@/components/SelectBox';
import Input from '@/components/Input';
import DatePicker from '@/components/DatePicker';
import Grid from '@mui/material/Grid';
import WithRole from '@/utils/withRole';
import {
  createCustomPoint,
  getCampaignsActivityList,
  getCampaignsList,
  getCampaignUsersList,
} from '@/redux/actions/oragnizationActions/incentive';
import ControlledCheckbox from '@/components/CheckBox';
import { getMultipleSelectBoxIds } from '@common/helpers/defaults';
import { getDateFormat } from '@common/helpers/date';
import { RootState, useDispatch, useSelector } from '@/redux/store';
import {
  setCampaignList,
  setCampaignUsersList,
  setCustomPointPaginateRefetch,
} from '@/redux/slices/organizationSlices/incentiveSlice';
import { useApiQueries } from '@/api';
import { modulesAccess } from '@/utils/allowRoles';

const AddCustomPoints = () => {
  const { addUpdateQuery, getListQuery } = useApiQueries();
  const router = useRouter();
  const { user } = useAuth();
  const dispatch = useDispatch();
  const [loading, setLoading] = useState(false);
  const { usersList, campaignsList } = useSelector(
    (state: RootState) => state.incentive
  );
  const [campaignLoading, setCampaignLoading] = useState(false);
  const [activityLoading, setActivityLoading] = useState(false);
  const [activityList, setActivityList] = useState<any>([]);
  const [userLoading, setUserLoading] = useState(false);
  const serverErrorToast = useServerToast();
  const successToast = useErrorToast('success');

  const validationSchema = Yup.object().shape({
    user_id: Yup.array().when('chk_all_users', (condition: any, schema) =>
      !condition[0]
        ? schema
            .min(
              1,
              'Please select at least one user or check all users checkbox.'
            )
            .required('Users is required.')
        : schema.notRequired()
    ),
    campaign_id: Yup.object().required('Please select campaign.'),
    activity_id: Yup.array()
      .min(1, 'Please select at least one activity')
      .required('Please Select activity.'),
    points: Yup.number()
      .required('Points is required.')
      .max(1000000, 'Accepted range is between 0 and 1,000,000.'),
    date: Yup.date().required('Date is required.'),
  });

  const formik = useFormik({
    initialValues: {
      chk_all_users: 0,
      user_id: EMPTY_ARRAY,
      campaign_id: NULL,
      activity_id: EMPTY_ARRAY,
      points: NULL,
      date: NULL,
    },
    validationSchema,
    onSubmit: (values) => {
      handleAddCustomPoint(values);
    },
  });

  const getUsers = async () => {
    setUserLoading(true);
    const res = await getCampaignUsersList(getListQuery, {
      org_id: user.org_id,
    });
    if (res?.success === 1) {
      dispatch(setCampaignUsersList(res?.data));
    } else {
      serverErrorToast(res);
    }
    setUserLoading(false);
  };

  const getCampaignList = async () => {
    setCampaignLoading(true);
    const res = await getCampaignsList(getListQuery, {
      company_id: user.org_id,
      status: 1,
    });
    if (res?.success === 1) {
      dispatch(setCampaignList(res?.data));
    } else {
      serverErrorToast(res);
    }
    setCampaignLoading(false);
  };

  const getCampaignActivityList = async (campaign_id: any) => {
    if (!campaign_id) return;
    setActivityLoading(true);
    const res = await getCampaignsActivityList(getListQuery, {
      org_id: user.org_id,
      campaign_id: campaign_id,
      status: 1,
    });
    if (res?.success === 1) {
      setActivityList(res?.data);
    } else {
      serverErrorToast(res);
    }
    setActivityLoading(false);
  };

  const handleAddCustomPoint = async (values: any) => {
    setLoading(true);
    const payload = {
      org_id: user.org_id,
      selected_users:
        values.chk_all_users || _isEmpty(values?.user_id)
          ? 'all'
          : getMultipleSelectBoxIds(values.user_id),
      campaign_id: values.campaign_id.id,
      activity_ids: getMultipleSelectBoxIds(values.activity_id),
      points: values.points,
      date: getDateFormat(values.date),
    };

    const res = await createCustomPoint(addUpdateQuery, payload);
    if (res?.success === 1) {
      successToast(res.message);
      dispatch(setCustomPointPaginateRefetch(true));
      formik.resetForm();
    } else {
      serverErrorToast(res);
    }
    setLoading(false);
  };

  return (
    <Fragment>
      <Stack
        component={'form'}
        onSubmit={formik.handleSubmit}
        direction={'column'}
        gap={'16px'}
      >
        <ControlledCheckbox
          formik={formik}
          name='chk_all_users'
          label='Check All Users'
          tooltip={false}
        />
        {formik.values.chk_all_users === 0 && (
          <SelectBox
            list={usersList}
            loading={userLoading}
            formik={formik}
            name={`user_id`}
            value={formik?.values?.user_id}
            label='All User'
            onDropdownOpen={getUsers}
            optionKey='full_name'
            mb={'0'}
            required
            multiple
            filterSelectedOptions
          />
        )}
        <Grid container rowSpacing={'16px'} columnSpacing={'24px'}>
          <Grid size={{ xs: 12, md: 6 }}>
            <SelectBox
              list={campaignsList}
              loading={campaignLoading}
              onDropdownOpen={getCampaignList}
              formik={formik}
              name={`campaign_id`}
              value={formik?.values?.campaign_id}
              onChange={(newValue: any) => {
                getCampaignActivityList(newValue?.id);
              }}
              label='Campaign'
              optionKey='campaign_name'
              required
              mb={'0'}
            />
          </Grid>
          <Grid size={{ xs: 12, md: 6 }}>
            <SelectBox
              list={activityList}
              loading={activityLoading}
              formik={formik}
              name={`activity_id`}
              value={formik?.values?.activity_id}
              fieldTouched={
                formik.touched.campaign_id || formik.touched.activity_id
              }
              fieldError={formik.errors.activity_id}
              label='All Activity'
              optionKey='cust_name'
              mb={'0'}
              required
              multiple
              filterSelectedOptions
            />
          </Grid>
        </Grid>
        <Stack
          direction={{ sm: 'column', md: 'row' }}
          gap={{ xs: '16px', md: '24px' }}
        >
          <Input
            formik={formik}
            required
            name='points'
            label='Points'
            minValue={0}
            step={0.1}
            type='number'
          />
          <DatePicker
            formik={formik}
            name='date'
            label='Date'
            maxDate={formik.values.date}
            disableFuture
            required
          />
        </Stack>

        <Stack direction={'row'} mt={'8px'} gap={'14px'} flexWrap={'wrap'}>
          <Button
            type={BUTTON_TYPE.SUBMIT}
            loading={loading}
            formik={formik}
            effect='progress'
            text='Save'
            width={119}
          />
          <Button
            className='outline-primary'
            text='Cancel'
            onClick={() => {
              formik.resetForm();
            }}
          />
        </Stack>
      </Stack>
    </Fragment>
  );
};

export default WithRole(
  AddCustomPoints,
  modulesAccess.incentive.addCustomPoint
);
