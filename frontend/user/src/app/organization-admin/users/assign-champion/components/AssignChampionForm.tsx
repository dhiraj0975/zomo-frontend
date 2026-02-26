import Stack from '@mui/material/Stack';
import { PropsWithChildren, useEffect, useState } from 'react';
import Button from '@/components/Button';
import {
  BUTTON_TYPE,
  EMPTY_ARRAY,
  NULL,
  UNDEFINED,
} from '@common/constants/defaults';
import { useFormik } from 'formik';
import SelectBox from '@/components/SelectBox';
import ModalStyled from '@/components/Modal';
import { useServerToast } from '@/utils/serverError';
import {
  assignChampion,
  getChampionUserList,
} from '@/redux/actions/oragnizationActions/users';
import RadioButton from '@/components/RadioButton';
import { setChampionUserList } from '@/redux/slices/organizationSlices/usersSlice';
import useAuth from '@/contexts/useAuth';
import { RootState, useDispatch, useSelector } from '@/redux/store';
import {
  getDepartmentsList,
  getLocationsList,
} from '@/redux/actions/oragnizationActions/organization';
import {
  setDepartmentList,
  setLocationList,
} from '@/redux/slices/organizationSlices/organizationSlice';
import _isEmpty from 'lodash/isEmpty';
import { getMultipleSelectBoxIds } from '@common/helpers/defaults';
import { useApiQueries } from '@/api';

interface AssignChampionProps {
  title: string;
  open: boolean;
  close: () => void;
  refresh: () => void;
}

const AssignChampionForm = ({
  title,
  open,
  close,
  refresh,
}: PropsWithChildren<AssignChampionProps>) => {
  const { getListQuery } = useApiQueries();
  const { user } = useAuth();
  const dispatch = useDispatch();
  const [loading, setLoading] = useState(false);
  const [deptLoading, setDeptLoading] = useState(false);
  const [locLoading, setLocLoading] = useState(false);
  const [championUsersLoading, setChampionUsersLoading] = useState(false);
  const [stateList, setStateList] = useState<any>([]);
  const [cityList, setCityList] = useState<any>([]);
  const { championUsersList } = useSelector((state: RootState) => state.users);
  const { departmentList, locationList } = useSelector(
    (state: RootState) => state.organization
  );
  const serverErrorToast = useServerToast();
  const assignOptionRadio = [
    {
      name: 'Organization',
      value: 0,
    },
    {
      name: 'Locations',
      value: 1,
    },
    {
      name: 'Departments',
      value: 2,
    },
    {
      name: 'State',
      value: 3,
    },
    {
      name: 'City',
      value: 4,
    },
  ];

  const assignChampionRole = async (values: any) => {
    setLoading(true);
    const payload = {
      org_id: user.org_id,
      assign_to: values.assign_to,
      user_id: values.user_id?.id,
      location:
        values.assign_to === 1
          ? getMultipleSelectBoxIds(values.location)
          : UNDEFINED,
      department:
        values.assign_to === 2
          ? getMultipleSelectBoxIds(values.department)
          : UNDEFINED,
      state:
        values.assign_to === 3
          ? getMultipleSelectBoxIds(values.state, 'state')
          : UNDEFINED,
      city:
        values.assign_to === 4
          ? getMultipleSelectBoxIds(values.city, 'city')
          : UNDEFINED,
    };

    const res = await assignChampion(getListQuery, payload);
    if (res?.success === 1) {
      refresh();
      close();
    } else {
      serverErrorToast(res);
    }
    setLoading(false);
  };

  const formik = useFormik({
    initialValues: {
      user_id: NULL,
      assign_to: assignOptionRadio[0]?.value,
      location: EMPTY_ARRAY,
      department: EMPTY_ARRAY,
      state: EMPTY_ARRAY,
      city: EMPTY_ARRAY,
    },
    onSubmit: assignChampionRole,
  });

  const getChampionsUser = async () => {
    setChampionUsersLoading(true);
    const res = await getChampionUserList(getListQuery, {
      membership_code: user.membership_code,
    });
    if (res?.success === 1) {
      dispatch(setChampionUserList(res?.data));
    } else {
      serverErrorToast(res);
    }
    setChampionUsersLoading(false);
  };

  const getDepartments = async () => {
    if (!_isEmpty(departmentList)) {
      return;
    }
    setDeptLoading(true);
    const res = await getDepartmentsList(getListQuery, {
      company_id: user.org_id,
      status: 1,
      order_by: 'id',
      order: 'ASC',
    });
    if (res?.success === 1) {
      dispatch(setDepartmentList(res?.data));
    } else {
      serverErrorToast(res);
    }
    setDeptLoading(false);
  };

  useEffect(() => {
    if (!_isEmpty(locationList)) {
      const stateMap = Object.values(
        locationList?.reduce((acc: any, item: any) => {
          if (!acc[item.state]) {
            acc[item.state] = {
              id: item.id,
              state: item.state,
            };
          }
          return acc;
        }, {})
      );
      const cityMap = Object.values(
        locationList?.reduce((acc: any, item: any) => {
          if (!acc[item.city]) {
            acc[item.city] = { id: item.id, city: item.city };
          }
          return acc;
        }, {})
      );
      setStateList(stateMap);
      setCityList(cityMap);
    }
  }, [locationList]);

  const getLocations = async () => {
    if (!_isEmpty(locationList)) {
      return;
    }
    setLocLoading(true);
    const res = await getLocationsList(getListQuery, {
      company_id: user.org_id,
      status: 1,
      order_by: 'id',
      order: 'ASC',
    });
    if (res?.success === 1) {
      dispatch(setLocationList(res?.data));
    } else {
      serverErrorToast(res);
    }
    setLocLoading(false);
  };

  return (
    <ModalStyled open={open} width={1000} onClose={close} title={title}>
      <Stack component={'form'} gap={'16px'} onSubmit={formik.handleSubmit}>
        <SelectBox
          list={championUsersList}
          loading={championUsersLoading}
          onDropdownOpen={getChampionsUser}
          formik={formik}
          name={`user_id`}
          value={formik?.values?.user_id}
          label='Champion Assignment'
          optionKey='full_name'
          mb={'0'}
          maxWidth={'500px'}
          required
          disablePortal={false}
        />
        <RadioButton
          formik={formik}
          list={assignOptionRadio}
          label={'Assign To'}
          name={'assign_to'}
          size={'small'}
        />
        {formik.values.assign_to === 1 && (
          <SelectBox
            list={locationList}
            loading={locLoading}
            onDropdownOpen={getLocations}
            formik={formik}
            name={`location`}
            value={formik?.values?.location}
            label='Locations'
            optionKey='location_name'
            mb={'0'}
            maxWidth={'500px'}
            multiple
            required
            disablePortal={false}
          />
        )}
        {formik.values.assign_to === 2 && (
          <SelectBox
            list={departmentList}
            loading={deptLoading}
            onDropdownOpen={getDepartments}
            formik={formik}
            name={`department`}
            value={formik?.values?.department}
            label='Departments'
            optionKey='dept_name'
            mb={'0'}
            maxWidth={'500px'}
            multiple
            required
            disablePortal={false}
          />
        )}
        {formik.values.assign_to === 3 && (
          <SelectBox
            list={stateList}
            loading={locLoading}
            onDropdownOpen={getLocations}
            formik={formik}
            name={`state`}
            value={formik?.values?.state}
            label='States'
            optionKey='state'
            mb={'0'}
            maxWidth={'500px'}
            multiple
            required
            disablePortal={false}
          />
        )}
        {formik.values.assign_to === 4 && (
          <SelectBox
            list={cityList}
            loading={locLoading}
            onDropdownOpen={getLocations}
            formik={formik}
            name={`city`}
            value={formik?.values?.city}
            label='Cities'
            optionKey='city'
            mb={'0'}
            maxWidth={'500px'}
            multiple
            required
            disablePortal={false}
          />
        )}
        <Stack direction={'row'} mt={'8px'} gap={'14px'} flexWrap={'wrap'}>
          <Button
            type={BUTTON_TYPE.SUBMIT}
            formik={formik}
            effect='progress'
            loading={loading}
            text='Assign'
          />
          <Button
            className='outline-primary'
            text='Cancel'
            onClick={() => {
              close();
            }}
          />
        </Stack>
      </Stack>
    </ModalStyled>
  );
};

export default AssignChampionForm;
