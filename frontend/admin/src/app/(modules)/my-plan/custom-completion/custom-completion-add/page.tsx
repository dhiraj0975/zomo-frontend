'use client';

// Libraries
import * as Yup from 'yup';
import { useState, useRef } from 'react';
import { useFormik } from 'formik';
import Typography from '@mui/material/Typography';
import Box from '@mui/material/Box';
import Grid from '@mui/material/Grid';
import _map from 'lodash/map';
import _size from 'lodash/size';
import _debounce from 'lodash/debounce';
import _includes from 'lodash/includes';

// Common Components
import SelectBox from '@/components/SelectBox';
import SingleButton from '@/components/CheckBox/singleButton';
import Button from '@/components/Button';
import FocusError from '@/components/FocusError';
import { Form, StatusSectionStyled } from '@/styles/common';

// Utils
import ROLE from '@common/constants/roles';
import { modulesAccess } from '@/utils/allowRoles';
import withRole from '@/utils/withRole';
import {
  BUTTON_TYPE,
  BUTTON_VARIANT_TYPE,
  EMPTY_ARRAY,
  NULL,
  UNDEFINED,
} from '@common/constants/defaults';
import Meta from '@/utils/meta';
import { customCompletionAddTable } from '@/utils/breadcrumbList';
import { useServerToast, useErrorToast } from '@/utils/serverError';
import { getMultipleSelectBoxIds } from '@common/helpers/defaults';
import { useBreadcrumb } from '@/utils/useBreadcrumb';

// Hook
import useAuth from '@/contexts/useAuth';

// Redux
import { useDispatch, useSelector, RootState } from '@/redux/store';
import {
  setOrganizationsList,
  setGlobalCoachOrganizationsList,
} from '@/redux/slices/commonSlice';
import { setCompletionsListRefetch } from '@/redux/slices/myPlanSlice';

// API
import { useApiQueries } from '@/api';

const AddRule = () => {
  const { addUpdateQuery, getListQuery } = useApiQueries();
  const dispatch = useDispatch();
  const { user, userRole }: any = useAuth();
  const { isLoading, organizationsList } = useSelector(
    (state: RootState) => state.commonReducer
  );

  const serverErrorToast = useServerToast();
  const successToast = useErrorToast('success');

  const isGlobalCoach = _includes([ROLE.GLOBAL_COACH], userRole);
  useBreadcrumb('My Plan', customCompletionAddTable(isGlobalCoach));

  const [buttonLoading, setButtonLoading] = useState(false);
  const [checkAllUsers, setCheckAllUsers] = useState(false);
  const [checkCompletion, setCheckCompletion] = useState(false);
  const [plansListLoading, setPlansListLoading] = useState(false);
  const [usersListLoading, setUsersListLoading] = useState(false);
  const [activitiesListLoading, setActivitiesListLoading] = useState(false);
  const [plansList, setPlansList] = useState(EMPTY_ARRAY);
  const [usersList, setUsersList] = useState(EMPTY_ARRAY);
  const [activitiesList, setActivitiesList] = useState(EMPTY_ARRAY);
  const [initialValues] = useState<any>({
    organization: NULL,
    plan: NULL,
    users: EMPTY_ARRAY,
    activities: EMPTY_ARRAY,
  });

  const resetMultipleSelectBoxValues = () => {
    setPlansList(EMPTY_ARRAY);
    setUsersList(EMPTY_ARRAY);
    setActivitiesList(EMPTY_ARRAY);
    formik.setFieldValue('plan', NULL);
    formik.setFieldValue('users', EMPTY_ARRAY);
    formik.setFieldValue('activities', EMPTY_ARRAY);
  };

  const delayedQuery = useRef(
    _debounce((org: any) => {
      if (!org) {
        return resetMultipleSelectBoxValues();
      }
      resetMultipleSelectBoxValues();
      getPlansList(org);
    }, 1000)
  ).current;

  const resetMultipleSelectBoxValuesForPlan = () => {
    setActivitiesList(EMPTY_ARRAY);
    formik.setFieldValue('activities', EMPTY_ARRAY);
  };

  const delayedQueryForPlan = useRef(
    _debounce((org: any, plan: any) => {
      if (_size(org) === 0) {
        return resetMultipleSelectBoxValuesForPlan();
      }
      resetMultipleSelectBoxValuesForPlan();
      getActivitiesList(org, plan);
    }, 1000)
  ).current;

  const getPlansList = async (org: any) => {
    setPlansListLoading(true);
    try {
      const response: any = await getListQuery('/my-plan/plans/list', {
        org_id: `${org?.id}`,
        order: 'ASC',
        order_by: 'id',
      });
      if (response?.data?.success) {
        setPlansList(response?.data?.data);
        return setPlansListLoading(false);
      }
      setPlansListLoading(false);
      serverErrorToast(response);
    } catch (error) {
      setPlansListLoading(false);
      return serverErrorToast(error);
    }
  };

  const getUsersList = async (organizationId: number, searchValue: string) => {
    if (!searchValue) return;
    setUsersListLoading(true);
    try {
      const response: any = await getListQuery('/user/list', {
        org_id: organizationId,
        role_id: [ROLE.REGISTERED, ROLE.SPOUSE],
        search_str: searchValue,
        order_by: 'username',
        order: 'ASC',
        type: 2,
      });
      if (response?.data?.success) {
        setUsersList(response?.data?.data);
        return setUsersListLoading(false);
      }
      setUsersListLoading(false);
      serverErrorToast(response);
    } catch (error) {
      setUsersListLoading(false);
      return serverErrorToast(error);
    }
  };

  const getActivitiesList = async (organization: any, plan: any) => {
    setActivitiesListLoading(true);
    try {
      const response: any = await getListQuery(
        '/my-plan/assign-activity/list',
        {
          org_id: organization?.id,
          plan_id: plan?.id,
        }
      );
      if (response?.data?.success) {
        setActivitiesList(response?.data?.data);
        return setActivitiesListLoading(false);
      }
      setActivitiesListLoading(false);
      serverErrorToast(response);
    } catch (error) {
      setActivitiesListLoading(false);
      return serverErrorToast(error);
    }
  };

  const validationSchema = Yup.object().shape({
    organization: Yup.object().required('Organization is required.'),
    plan: Yup.object().required('Plan is required.'),
    users: Yup.array().when('$condition', (condition, schema) =>
      !checkAllUsers
        ? schema
            .required('User is required.')
            .min(1, 'Please select at least one user.')
        : schema.notRequired()
    ),
    activities: Yup.array()
      .required('Activity is required.')
      .min(1, 'Please select at least one activity.'),
  });

  const resetForm = () => {
    formik.resetForm();
    setCheckAllUsers(false);
    setCheckCompletion(false);
  };

  const formik = useFormik({
    initialValues,
    validationSchema,
    onSubmit: async (values) => {
      setButtonLoading(true);
      try {
        const response: any = await addUpdateQuery(
          '/my-plan/complete-activity/create',
          {
            org_id: values?.organization?.id,
            plan_id: values?.plan?.id,
            all_user: checkAllUsers ? 1 : 0,
            user_id: !checkAllUsers
              ? getMultipleSelectBoxIds(values?.users)
              : UNDEFINED,
            activity_name: _map(values?.activities, 'name'),
            aftercompletestatus: checkCompletion ? 1 : 0,
            flag: 2,
          }
        );
        if (response?.data?.success) {
          resetForm();
          successToast('Custom completion has been added successfully.');
          dispatch(setCompletionsListRefetch(true));
          return setButtonLoading(false);
        }
        setButtonLoading(false);
        serverErrorToast(response);
      } catch (error) {
        setButtonLoading(false);
        return serverErrorToast(error);
      }
    },
  });

  return (
    <Box>
      <Meta title='My Plan' description='' />
      <Form onSubmit={formik.handleSubmit} noValidate>
        <FocusError formik={formik} />
        <Grid container alignItems='center' spacing={2} marginBottom={2.5}>
          <Grid size={{ xs: 12, sm: 12, md: 4, lg: 4 }}>
            <Typography variant='h2'>Add Custom Completion</Typography>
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
              loading={buttonLoading}
              width={85}
            />
            <Button
              variant={BUTTON_VARIANT_TYPE.CONTAINED}
              text='Cancel'
              backgroundColor='var(--color-button-background-secondary)'
              textColor='var(--color-button-text-secondary)'
              borderColor='var(--color-button-background-secondary)'
              onClick={resetForm}
              width={85}
            />
          </Grid>
        </Grid>
        <Box maxWidth={{ lg: '90%', xl: '80%' }}>
          <SelectBox
            list={organizationsList}
            formik={formik}
            name='organization'
            label='Select Organization'
            placeHolder='-Select Organization-'
            onDropdownOpen={() => {
              if (isGlobalCoach) {
                dispatch(
                  setGlobalCoachOrganizationsList(user?.id, getListQuery)
                );
              } else {
                dispatch(setOrganizationsList(getListQuery));
              }
            }}
            onChange={(value: any) => delayedQuery(value)}
            optionKey='company_name'
            loading={
              isLoading ===
              (isGlobalCoach ? 'globalCoachOrganizations' : 'organizations')
            }
            marginBottom={15}
            required
          />
          {formik?.values?.organization?.id && (
            <Box>
              <SelectBox
                list={plansList}
                formik={formik}
                name='plan'
                label='Select Plan'
                placeHolder='Select Select Plan'
                optionKey='name'
                onChange={(value: any) =>
                  delayedQueryForPlan(formik?.values?.organization, value)
                }
                loading={plansListLoading}
                marginBottom={15}
                required
              />
              <SingleButton
                title='Check All Users'
                checked={checkAllUsers}
                onClick={() => setCheckAllUsers(!checkAllUsers)}
                marginBottom={2}
              />
              {!checkAllUsers && (
                <SelectBox
                  list={usersList}
                  formik={formik}
                  name='users'
                  label='Select Users'
                  placeHolder='Search for a users...'
                  inputOnChange={(value: string) =>
                    getUsersList(formik?.values?.organization?.id, value)
                  }
                  optionKey='full_name'
                  loading={usersListLoading}
                  marginBottom={15}
                  reFetchSearchList
                  multiple
                  required
                />
              )}
              <SelectBox
                list={activitiesList}
                formik={formik}
                name='activities'
                label='Select Activities'
                placeHolder='Select Select Activities'
                optionKey='name'
                loading={activitiesListLoading}
                marginBottom={15}
                multiple
                required
              />
              <SingleButton
                title='Check to add completion credit to be included in the previous my plans.'
                checked={checkCompletion}
                onClick={() => setCheckCompletion(!checkCompletion)}
              />
            </Box>
          )}
        </Box>
      </Form>
    </Box>
  );
};

export default withRole(
  AddRule,
  modulesAccess?.myPlan?.customCompletion?.customCompletionAdd
);
