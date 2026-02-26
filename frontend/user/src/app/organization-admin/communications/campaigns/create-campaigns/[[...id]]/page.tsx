'use client';

import Stack from '@mui/material/Stack';
import { useFormik } from 'formik';
import React, { useEffect, useState } from 'react';
import { useParams, useRouter } from 'next/navigation';
import * as Yup from 'yup';
import _size from 'lodash/size';
import _find from 'lodash/find';

import PageContainer from '@/components/Container/pageContainer';
import SelectBox from '@/components/SelectBox';
import Button from '@/components/Button';
import Input from '@/components/Input';
import RadioButton from '@/components/RadioButton';
import useLangTranslation from '@/contexts/useLangTranslation';
import {
  addUpdateCampaign,
  getOneCampaign,
} from '@/redux/actions/oragnizationActions/communication';
import useAuth from '@/contexts/useAuth';

import { ORG_ROUTE } from '@/utils/routeConstant';
import {
  BUTTON_TYPE,
  EMPTY_ARRAY,
  EMPTY_STRING,
  NULL,
  UNDEFINED,
} from '@common/constants/defaults';
import { communicationCheckList } from '@common/mocks/communication';
import { useErrorToast, useServerToast } from '@/utils/serverError';
import { getHealthPlansList } from '@/redux/actions/oragnizationActions/users';
import {
  getDepartmentsList,
  getLocationsList,
} from '@/redux/actions/oragnizationActions/organization';
import _filter from 'lodash/filter';
import _map from 'lodash/map';
import WithRole from '@/utils/withRole';
import { useApiQueries } from '@/api';
import { modulesAccess } from '@/utils/allowRoles';

const CreateCampaign = () => {
  const { addUpdateQuery, getListQuery, getOneQuery } = useApiQueries();
  useLangTranslation({
    menu: ['OrgAdmin'],
    sub_menu: {
      OrgAdmin: ['Menu', 'Communications'],
    },
  });
  const { userRole, user } = useAuth();
  const router = useRouter();
  const { id } = useParams<any>();
  const editId = _size(id) > 0 ? parseInt(id[0]) : null;
  const hash = _size(id) > 1 ? id[1] : null;
  const [loading, setLoading] = React.useState(false);
  const serverErrorToast = useServerToast();
  const successToast = useErrorToast('success');

  const [healthPlans, setHealthPlans] = useState<any>([]);
  const [healthPlansLoading, setHealthPlansLoading] = useState(false);
  const [departments, setDepartments] = useState<any>([]);
  const [departmentsLoading, setDepartmentsLoading] = useState(false);
  const [locations, setLocations] = useState<any>([]);
  const [locationsLoading, setLocationsLoading] = useState(false);

  const validationSchema = Yup.object().shape({
    campaign_title: Yup.string().required('Required'),
  });

  const handleSubmit = async (values: any) => {
    setLoading(true);
    const payload = {
      id: editId || UNDEFINED,
      hash: hash || UNDEFINED,
      campaign_title: values.campaign_title,
      with_option: 1,
      for_org_id: user.org_id,
      department: _map(values.department, (item) => item.id).join(','),
      location: _map(values.location, (item) => item.id).join(','),
      on_health_plan: values.on_health_plan,
      health_plan_name: _map(values.health_plan_name, (item) => item.name).join(
        ','
      ),
      gender: values.gender,
      terminated: values.terminated,
      eligibility: values.eligibility.id,
    };

    const res = await addUpdateCampaign(addUpdateQuery, payload, editId);

    if (res?.success === 1) {
      successToast(res?.message);
      router.push(
        `${ORG_ROUTE.CAMPAIGN_SCHEDULE}/${res?.data.id}/${res?.data.hash}`
      );
    } else {
      serverErrorToast(res);
    }
    setLoading(false);
  };

  const formik = useFormik({
    initialValues: {
      campaign_title: EMPTY_STRING,
      department: EMPTY_ARRAY,
      location: EMPTY_ARRAY,
      on_health_plan: communicationCheckList.onHealthPlan[0]?.value,
      gender: communicationCheckList.gender[0]?.value,
      terminated: communicationCheckList.terminatedUserRadio[0]?.value,
      eligibility: communicationCheckList.eligibilityList[0],
      health_plan_name: EMPTY_ARRAY,
      segmentation: NULL,
    },
    validationSchema: validationSchema,
    onSubmit: handleSubmit,
  });

  const setDefaultValues = async (editId: number, hash: string) => {
    setLoading(true);

    const res = await getOneCampaign(getOneQuery, { id: editId, hash: hash });

    if (res?.success === 1) {
      const campaignData = res?.data?.campaignRequests;
      const filteredData = JSON.parse(campaignData?.org_filter_data);
      formik.setFieldValue('campaign_title', campaignData.campaign_title);
      getHealthPlans(filteredData.health_plan_name || EMPTY_ARRAY);
      getDepartments(filteredData.department || EMPTY_ARRAY);
      getLocations(filteredData.location || EMPTY_ARRAY);

      formik.setFieldValue(
        'on_health_plan',
        parseInt(filteredData.on_health_plan) ||
          communicationCheckList.onHealthPlan[0]?.value
      );
      formik.setFieldValue(
        'gender',
        filteredData.gender || communicationCheckList.gender[0]?.value
      );
      formik.setFieldValue(
        'terminated',
        parseInt(filteredData.terminated) ||
          communicationCheckList.terminatedUserRadio[0]?.value
      );
      formik.setFieldValue(
        'eligibility',
        _find(communicationCheckList.eligibilityList, {
          id: parseInt(filteredData.eligibility),
        }) || communicationCheckList.eligibilityList[0]
      );
    } else {
      serverErrorToast(res);
    }
    setLoading(false);
  };

  useEffect(() => {
    if (editId && hash) {
      setDefaultValues(editId, hash);
    }
  }, [editId, hash]);

  const getHealthPlans = async (data: any) => {
    setHealthPlansLoading(true);
    const res = await getHealthPlansList(getListQuery, {
      org_id: `${user.org_id}`,
      status: 1,
    });
    if (res?.success === 1) {
      const updatedRes = _map(res?.data, (item, key) => ({
        id: key,
        name: item,
      }));
      setHealthPlans(updatedRes);
      formik.setFieldValue(
        'health_plan_name',
        _filter(updatedRes, (item) => data?.includes(item?.name)) || EMPTY_ARRAY
      );
    } else {
      serverErrorToast(res);
    }
    setHealthPlansLoading(false);
  };

  const getDepartments = async (data: any) => {
    setDepartmentsLoading(true);
    const res = await getDepartmentsList(getListQuery, {
      company_id: user.org_id,
      status: 1,
    });
    if (res?.success === 1) {
      formik.setFieldValue(
        'department',
        _filter(res?.data, (item) => data?.includes(item?.id?.toString())) ||
          EMPTY_ARRAY
      );
      setDepartments(res?.data);
    } else {
      serverErrorToast(res);
    }
    setDepartmentsLoading(false);
  };

  const getLocations = async (data: any) => {
    setLocationsLoading(true);
    const res = await getLocationsList(getListQuery, {
      company_id: user.org_id,
      status: 1,
    });
    if (res?.success === 1) {
      formik.setFieldValue(
        'location',
        _filter(res?.data, (item) => data?.includes(item?.id?.toString())) ||
          EMPTY_ARRAY
      );
      setLocations(res?.data);
    } else {
      serverErrorToast(res);
    }
    setLocationsLoading(false);
  };

  return (
    <PageContainer
      moduleTitle='Communication'
      pageTitle='Add Campaigns'
      plugin='Communication'
    >
      <Stack
        component={'form'}
        onSubmit={formik.handleSubmit}
        direction={'column'}
        gap={'16px'}
      >
        <Input
          formik={formik}
          name='campaign_title'
          label='Add Campaign Name'
          required
        />

        <RadioButton
          formik={formik}
          list={communicationCheckList.onHealthPlan}
          name='on_health_plan'
          label={'On Health Plan'}
          size={'small'}
        />
        {formik?.values?.on_health_plan === 1 && (
          <SelectBox
            list={healthPlans}
            loading={healthPlansLoading}
            formik={formik}
            name={`health_plan_name`}
            value={formik?.values?.health_plan_name}
            label='Health Plan'
            onDropdownOpen={getHealthPlans}
            optionKey='name'
            mb={'0'}
            multiple
            filterSelectedOptions
          />
        )}
        <RadioButton
          formik={formik}
          list={communicationCheckList.gender}
          name='gender'
          label={'Gender'}
          size={'small'}
        />
        <RadioButton
          formik={formik}
          list={communicationCheckList.terminatedUserRadio}
          name='terminated'
          label={'Terminated Users'}
          size={'small'}
        />
        <Stack
          direction={{ sm: 'column', md: 'row' }}
          gap={{ xs: '16px', md: '24px' }}
        >
          <SelectBox
            list={departments}
            loading={departmentsLoading}
            formik={formik}
            name={`department`}
            value={formik?.values?.department}
            label='Department'
            onDropdownOpen={getDepartments}
            optionKey='dept_name'
            mb={'0'}
            multiple
            filterSelectedOptions
          />
          <SelectBox
            list={locations}
            loading={locationsLoading}
            formik={formik}
            name={`location`}
            value={formik?.values?.location}
            onDropdownOpen={getLocations}
            label='Location'
            optionKey='location_name'
            mb={'0'}
            multiple
            filterSelectedOptions
          />
        </Stack>
        <SelectBox
          list={communicationCheckList.eligibilityList}
          formik={formik}
          name={`eligibility`}
          value={formik?.values?.eligibility}
          label='Eligibility'
          optionKey='name'
          mb={'0'}
          disableClearable
        />
        <Stack direction={'row'} mt={'8px'} gap={'14px'} flexWrap={'wrap'}>
          <Button
            type={BUTTON_TYPE.SUBMIT}
            loading={
              loading ||
              healthPlansLoading ||
              departmentsLoading ||
              locationsLoading
            }
            formik={formik}
            effect='progress'
            text={'Next'}
          />
          <Button
            className='outline-primary'
            text='Cancel'
            onClick={() => {
              router.push(ORG_ROUTE.CAMPAIGN);
            }}
          />
        </Stack>
      </Stack>
    </PageContainer>
  );
};

export default WithRole(CreateCampaign, modulesAccess.communication);
