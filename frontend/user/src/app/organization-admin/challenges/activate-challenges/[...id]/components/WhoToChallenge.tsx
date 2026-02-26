import { FormikProps } from 'formik';
import React, { useState } from 'react';
import SelectBox from '@/components/SelectBox';
import { challengeCheckList } from '@common/mocks/challenges';
import { EMPTY_ARRAY } from '@common/constants/defaults';
import ROLE from '@common/constants/roles';
import { getUsersList } from '@/redux/actions/oragnizationActions/users';
import { useServerToast } from '@/utils/serverError';
import useAuth from '@/contexts/useAuth';
import {
  getDepartmentsList,
  getLocationsList,
} from '@/redux/actions/oragnizationActions/organization';
import Grid from '@mui/material/Grid';
import { useApiQueries } from '@/api';

const WhoToChallenge = ({ formik }: { formik: FormikProps<any> }) => {
  const { getListQuery } = useApiQueries();
  const [users, setUsers] = useState(EMPTY_ARRAY);
  const [userLoading, setUserLoading] = useState(false);
  const [departments, setDepartments] = useState(EMPTY_ARRAY);
  const [departmentsLoading, setDepartmentsLoading] = useState(false);
  const [locations, setLocations] = useState(EMPTY_ARRAY);
  const [locationsLoading, setLocationsLoading] = useState(false);
  const { user } = useAuth();
  const serverErrorToast = useServerToast();

  const getUsers = async () => {
    setUserLoading(true);
    const res = await getUsersList(getListQuery, {
      role_id: [ROLE.REGISTERED, ROLE.SPOUSE],
      org_id: user.org_id,
      status: 1,
    });
    if (res?.success === 1) {
      setUsers(res?.data);
    } else {
      serverErrorToast(res);
    }
    setUserLoading(false);
  };

  const getDepartments = async () => {
    setDepartmentsLoading(true);
    const res = await getDepartmentsList(getListQuery, {
      company_id: user.org_id,
      status: 1,
    });
    if (res?.success === 1) {
      setDepartments(res?.data);
    } else {
      serverErrorToast(res);
    }
    setDepartmentsLoading(false);
  };

  const getLocations = async () => {
    setLocationsLoading(true);
    const res = await getLocationsList(getListQuery, {
      company_id: user.org_id,
      status: 1,
    });
    if (res?.success === 1) {
      setLocations(res?.data);
    } else {
      serverErrorToast(res);
    }
    setLocationsLoading(false);
  };

  return (
    <Grid container rowSpacing={'16px'} columnSpacing={'24px'}>
      <Grid size={{ xs: 12, md: 6 }}>
        <SelectBox
          list={challengeCheckList.whoToChallege}
          formik={formik}
          name={`challenge_who`}
          value={formik?.values?.challenge_who}
          label='Who Do You Want To Challenge?'
          optionKey='name'
          required
          disableClearable
          mb={'0'}
        />
      </Grid>
      <Grid size={{ xs: 12, md: 6 }}>
        {formik.values.challenge_who?.id === 'indi' && (
          <SelectBox
            list={users}
            loading={userLoading}
            formik={formik}
            name={`invite_user`}
            value={formik?.values?.invite_user}
            label='Invite User'
            onDropdownOpen={getUsers}
            optionKey='full_name'
            mb={'0'}
            required
            multiple
            filterSelectedOptions
          />
        )}
        {formik.values.challenge_who?.id === 'specdepart' && (
          <SelectBox
            list={departments}
            loading={departmentsLoading}
            formik={formik}
            name={`dpt_id`}
            value={formik?.values?.dpt_id}
            label='Department'
            onDropdownOpen={getDepartments}
            optionKey='dept_name'
            mb={'0'}
            multiple
            filterSelectedOptions
          />
        )}
        {formik.values.challenge_who?.id === 'speclocation' && (
          <SelectBox
            list={locations}
            loading={locationsLoading}
            formik={formik}
            name={`loc_id`}
            value={formik?.values?.loc_id}
            onDropdownOpen={getLocations}
            label='Location'
            optionKey='location_name'
            mb={'0'}
            multiple
            filterSelectedOptions
          />
        )}
      </Grid>
    </Grid>
  );
};

export default WhoToChallenge;
