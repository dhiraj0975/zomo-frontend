// Libraries
import React, { PropsWithChildren, useState } from 'react';
import Stack from '@mui/material/Stack';
import * as Yup from 'yup';
import { useFormik } from 'formik';
import _isEmpty from 'lodash/isEmpty';

// Common Components
import Button from '@/components/Button';
import SelectBox from '@/components/SelectBox';
import ModalStyled from '@/components/Modal';
import RadioButton from '@/components/RadioButton';

// Utils
import ROLE from '@common/constants/roles';
import { useServerToast } from '@/utils/serverError';
import { getMultipleSelectBoxIds } from '@common/helpers/defaults';
import {
  BUTTON_TYPE,
  EMPTY_ARRAY,
  NULL,
  UNDEFINED,
} from '@common/constants/defaults';

// Redux
import {
  assignBroker,
  getBrokerUsersList,
} from '@/redux/actions/brokerActions/firmManagement';
import {
  getDepartmentsList,
  getLocationsList,
} from '@/redux/actions/oragnizationActions/organization';

// API
import { useApiQueries } from '@/api';
import useAuth from '@/contexts/useAuth';

interface AssignBrokerProps {
  organizationId: number | null;
  title: string;
  open: boolean;
  close: () => void;
  refresh: () => void;
}

const AssignBrokerForm = ({
  organizationId,
  title,
  open,
  close,
  refresh,
}: PropsWithChildren<AssignBrokerProps>) => {
  const { getListQuery } = useApiQueries();
  const [loading, setLoading] = useState(false);
  const [deptLoading, setDeptLoading] = useState(false);
  const [locLoading, setLocLoading] = useState(false);
  const [brokerUsersLoading, setBrokerUsersLoading] = useState(false);
  const [brokerUsersList, setBrokerUsersList] = useState<any>(EMPTY_ARRAY);
  const { user } = useAuth();

  const [departmentList, setDepartmentList] = useState(EMPTY_ARRAY);
  const [locationList, setLocationList] = useState(EMPTY_ARRAY);
  const [stateList, setStateList] = useState(EMPTY_ARRAY);
  const [cityList, setCityList] = useState(EMPTY_ARRAY);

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
      org_id: organizationId,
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
      assign_org: user.assign_org,
    };

    const res = await assignBroker(getListQuery, payload);
    if (res?.success === 1) {
      refresh();
      close();
    } else {
      serverErrorToast(res);
    }
    setLoading(false);
  };

  const validationSchema = Yup.object().shape({
    user_id: Yup.object().required('Broker is required'),
  });

  const formik = useFormik({
    initialValues: {
      user_id: NULL,
      assign_to: assignOptionRadio[0]?.value ?? 0,
      location: EMPTY_ARRAY,
      department: EMPTY_ARRAY,
      state: EMPTY_ARRAY,
      city: EMPTY_ARRAY,
    },
    validationSchema,
    onSubmit: assignChampionRole,
  });

  const getBrokersUser = async () => {
    setBrokerUsersLoading(true);
    const res = await getBrokerUsersList(getListQuery, {
      org_id: organizationId,
      type: 1,
      role_id: [ROLE.BROKER],
      assign_org: user.assign_org,
    });
    if (res?.success === 1) {
      setBrokerUsersList(res?.data);
    } else {
      serverErrorToast(res);
    }
    setBrokerUsersLoading(false);
  };

  const getDepartments = async () => {
    if (!_isEmpty(departmentList)) {
      return;
    }
    setDeptLoading(true);
    const res = await getDepartmentsList(getListQuery, {
      company_id: organizationId,
      status: 1,
      order_by: 'id',
      order: 'ASC',
      assign_org: user.assign_org,
    });
    if (res?.success === 1) {
      setDepartmentList(res?.data);
    } else {
      serverErrorToast(res);
    }
    setDeptLoading(false);
  };

  const getLocations = async () => {
    if (!_isEmpty(locationList)) return;
    setLocLoading(true);
    const res = await getLocationsList(getListQuery, {
      company_id: organizationId,
      status: 1,
      order_by: 'id',
      order: 'ASC',
      assign_org: user.assign_org,
    });
    if (res?.success === 1) {
      const stateMap: any = Object.values(
        res?.data?.reduce((acc: any, item: any) => {
          const state = item.state?.trim?.();
          if (state) {
            if (!acc[item.state]) {
              acc[item.state] = {
                id: item.id,
                state: item.state,
              };
            }
          }
          return acc;
        }, {})
      );
      const cityMap: any = Object.values(
        res?.data?.reduce((acc: any, item: any) => {
          const city = item.city?.trim?.();
          if (city) {
            if (!acc[city]) {
              acc[city] = { id: item.id, city };
            }
          }
          return acc;
        }, {})
      );
      setStateList(stateMap);
      setCityList(cityMap);
      setLocationList(res?.data);
    } else {
      serverErrorToast(res);
    }
    setLocLoading(false);
  };

  return (
    <ModalStyled open={open} width={800} onClose={close} title={title}>
      <Stack component={'form'} gap={'16px'} onSubmit={formik.handleSubmit}>
        <SelectBox
          list={brokerUsersList}
          loading={brokerUsersLoading}
          onDropdownOpen={getBrokersUser}
          formik={formik}
          name='user_id'
          value={formik?.values?.user_id}
          label='Select Broker'
          optionKey='full_name'
          mb='0'
          required
          disablePortal={false}
        />
        <RadioButton
          formik={formik}
          list={assignOptionRadio}
          label='Assign To'
          name='assign_to'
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
            mb='0'
            multiple
            disablePortal={false}
          />
        )}
        {formik.values.assign_to === 2 && (
          <SelectBox
            list={departmentList}
            loading={deptLoading}
            onDropdownOpen={getDepartments}
            formik={formik}
            name='department'
            value={formik?.values?.department}
            label='Departments'
            optionKey='dept_name'
            mb='0'
            multiple
            disablePortal={false}
          />
        )}
        {formik.values.assign_to === 3 && (
          <SelectBox
            list={stateList}
            loading={locLoading}
            onDropdownOpen={getLocations}
            formik={formik}
            name='state'
            value={formik?.values?.state}
            label='States'
            optionKey='state'
            mb='0'
            multiple
            disablePortal={false}
          />
        )}
        {formik.values.assign_to === 4 && (
          <SelectBox
            list={cityList}
            loading={locLoading}
            onDropdownOpen={getLocations}
            formik={formik}
            name='city'
            value={formik?.values?.city}
            label='Cities'
            optionKey='city'
            mb='0'
            multiple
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

export default AssignBrokerForm;
