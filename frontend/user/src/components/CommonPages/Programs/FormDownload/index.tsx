// Libraries
import { Fragment, useEffect, useState } from 'react';
import Stack from '@mui/material/Stack';
import { useFormik } from 'formik';
import { useRouter } from 'next/navigation';
import * as Yup from 'yup';
import moment from 'moment';
import _map from 'lodash/map';
import _isEmpty from 'lodash/isEmpty';
import _filter from 'lodash/filter';
import _size from 'lodash/size';

// Common Components
import CheckBoxGroup from '@/components/CheckBox/groupButtons';
import DatePicker from '@/components/DatePicker';
import SelectBox from '@/components/SelectBox';
import RadioButton from '@/components/RadioButton';
import Input from '@/components/Input';
import Button from '@/components/Button';

// Contexts
import useAuth from '@/contexts/useAuth';

// Utils
import { BROKER_ADMIN_ROUTE } from '@/utils/routeConstant';
import { useErrorToast, useServerToast } from '@/utils/serverError';
import { getCheckListValuesForArray } from '@common/helpers/defaults';
import { getDateFormat } from '@common/helpers/date';
import {
  BUTTON_TYPE,
  EMPTY_ARRAY,
  EMPTY_STRING,
  NULL,
  UNDEFINED,
} from '@common/constants/defaults';
import { ApiCrudResponse } from '@common/types/defaults';
import {
  FormDownloadProps,
  DepartmentsFromLocationData,
  DepartmentItem,
  LocationItem,
} from '../types';

// Redux
import {
  createFormDownload,
  getDepartmentsFromLocationId,
} from '@/redux/actions/oragnizationActions/programs';

// API
import { useApiQueries } from '@/api';

const FormDownload = ({
  organizationId,
  handleTabsChange,
  healthInstructionLoading,
  setHealthInstructionLoading,
  healthInstructionData,
}: FormDownloadProps) => {
  const { addUpdateQuery, getOneQuery } = useApiQueries();
  const { user } = useAuth();
  const router = useRouter();

  const [deptLocLoading, setDeptLocLoading] = useState(false);
  const [departmentList, setDepartmentList] = useState<DepartmentItem[]>([]);
  const [locationList, setLocationList] = useState<LocationItem[]>([]);

  const serverErrorToast = useServerToast();
  const successToast = useErrorToast('success');
  const warningToast = useErrorToast('warning');

  const programCheckBoxes = [
    { key: 1, name: 'Physician Form', isCheck: 1 },
    { key: 2, name: 'Dental Visit Form', isCheck: 1 },
    { key: 3, name: 'Optometrist Visit Form', isCheck: 1 },
    { key: 4, name: 'Tobacco Affidavit', isCheck: 1 },
  ];

  const searchByOption = [
    {
      id: 1,
      title: 'Departments',
    },
    {
      id: 2,
      title: 'Locations',
    },
    {
      id: 3,
      title: 'Departments by Locations',
    },
    {
      id: 5,
      title: 'Name',
    },
  ];

  const displayOptionRadio = [
    { name: 'All', value: 1 },
    { name: 'Date Range', value: 0 },
  ];

  const getDepartmentsFromLocations = async (locationId?: any) => {
    setDeptLocLoading(true);
    const response: DepartmentsFromLocationData =
      await getDepartmentsFromLocationId(getOneQuery, {
        org_id: organizationId || user.org_id,
        location_id: locationId || UNDEFINED,
      });
    if (response?.success === 1) {
      setDepartmentList(response?.data.department);
      setLocationList(response?.data.location);
    } else {
      serverErrorToast(response);
    }
    setDeptLocLoading(false);
  };

  const handleSubmit = async (values: any) => {
    const formType = values.form_type?.['id'];
    const payload = {
      org_id: organizationId || user.org_id,
      user_id: user.id,
      membership_code: user.membership_code,
      form_selection: getCheckListValuesForArray(values.form_selection),
      form_type: formType || UNDEFINED,
      s_department: !_isEmpty(values.s_department)
        ? _map(values.s_department, 'id').join(',')
        : UNDEFINED,
      s_location:
        formType === 3
          ? values.selected_location?.id
          : !_isEmpty(values.s_location)
          ? _map(values.s_location, 'id').join(',')
          : UNDEFINED,
      s_employee: values.s_employee || UNDEFINED,
      displayoption: values.displayoption,
      fstart_date: getDateFormat(values.fstart_date) || UNDEFINED,
      fend_date: getDateFormat(values.fend_date) || UNDEFINED,
      email: values.email || UNDEFINED,
    };
    setHealthInstructionLoading(true);
    const response: ApiCrudResponse = await createFormDownload(
      addUpdateQuery,
      payload
    );

    if (response?.success === 1) {
      successToast(response?.message);
    } else {
      serverErrorToast(response);
    }
    setHealthInstructionLoading(false);
  };

  const validationSchema = Yup.object().shape({
    form_selection: Yup.mixed().test(
      'is-Empty',
      'Please select at least one program selection option.',
      (value) => {
        const checked = _filter(value, (o: any) => o.isCheck === 1);
        if (_size(checked) > 0) {
          return true;
        }
        return false;
      }
    ),
    form_type: Yup.object().required('Form Type is required'),
    fstart_date: Yup.date()
      .nullable()
      .when(['displayoption'], (condition, schema) =>
        condition[0] == 0
          ? schema.test(
              'is-before-EndDate',
              'Beginning date must be before end date',
              (value, context) => {
                const { fend_date } = context.parent;
                if (fend_date && value) {
                  return moment(value).isSameOrBefore(moment(fend_date));
                }
                return true;
              }
            )
          : schema.notRequired()
      ),
    fend_date: Yup.date()
      .nullable()
      .when(['displayoption'], (condition, schema) =>
        condition[0] == 0
          ? schema.test(
              'is-after-startDate',
              'End date must be after beginning date',
              (value, context) => {
                const { fstart_date } = context.parent;
                if (fstart_date && value) {
                  return moment(value).isSameOrAfter(moment(fstart_date));
                }
                return true;
              }
            )
          : schema.notRequired()
      ),
    selected_location: Yup.object().when(['form_type'], (condition, schema) =>
      condition[0]?.['id'] == 3
        ? schema.required('Location is required')
        : schema.notRequired()
    ),
    s_employee: Yup.string().when(['form_type'], (condition, schema) =>
      condition[0]?.['id'] == 5
        ? schema.required('Employee Name is required')
        : schema.notRequired()
    ),
    email: Yup.string().email('Invalid email'),
  });

  const formik = useFormik({
    initialValues: {
      form_selection: programCheckBoxes,
      form_type: NULL,
      s_department: EMPTY_ARRAY,
      s_location: EMPTY_ARRAY,
      selected_location: NULL,
      s_employee: EMPTY_STRING,
      fstart_date: NULL,
      fend_date: NULL,
      displayoption: displayOptionRadio[0]?.value,
      email: EMPTY_STRING,
    },
    validationSchema,
    onSubmit: handleSubmit,
  });

  useEffect(() => {
    if (healthInstructionData) {
      const selectedPrograms =
        healthInstructionData?.program_selection?.split(',');
      formik.setFieldValue(
        'form_selection',
        _filter(programCheckBoxes, (item) => {
          return selectedPrograms?.includes(item.key.toString());
        })
      );
    } else {
      warningToast(
        'You cannot view Form Download until you complete Form Instructions.'
      );
      handleTabsChange(0);
    }
  }, [healthInstructionData]);

  return (
    <Stack
      component={'form'}
      onSubmit={formik.handleSubmit}
      direction={'column'}
      gap={'16px'}
    >
      <CheckBoxGroup
        list={formik?.values?.form_selection}
        onClick={(newList: any) => {
          formik.setFieldValue('form_selection', newList);
        }}
        gap={'8px'}
        label='Program Selection'
        labelDirection='column'
        error={formik.touched?.form_selection && formik.errors?.form_selection}
      />
      <SelectBox
        list={searchByOption}
        formik={formik}
        name={`form_type`}
        value={formik?.values?.form_type}
        label='Save Organized Folders By'
        onChange={() => {
          setDepartmentList([]);
          setLocationList([]);
          formik.setFieldValue('s_department', EMPTY_ARRAY);
          formik.setFieldValue('s_location', EMPTY_ARRAY);
        }}
        optionKey='title'
        mb={'0'}
      />
      {formik.values.form_type?.['id'] == 1 && (
        <SelectBox
          list={departmentList}
          deptLoading={deptLocLoading}
          formik={formik}
          name={`s_department`}
          value={formik?.values?.s_department}
          onDropdownOpen={() => getDepartmentsFromLocations()}
          label='Department'
          optionKey='dept_name'
          mb={'0'}
          multiple
          filterSelectedOptions
          helperText={
            'If no department is selected then forms will be generated for all departments.The department which does not contain any user will be excluded from the above list.'
          }
        />
      )}
      {formik.values.form_type?.['id'] == 2 && (
        <SelectBox
          list={locationList}
          loading={deptLocLoading}
          formik={formik}
          name={`s_location`}
          value={formik?.values?.s_location}
          onDropdownOpen={() => getDepartmentsFromLocations()}
          label='Location'
          optionKey='location_name'
          mb={'0'}
          multiple
          filterSelectedOptions
          helperText={
            'If no location is selected the forms will be generated for all locations.Those location Excluded who does not conatin any user.'
          }
        />
      )}
      {formik.values.form_type?.['id'] == 3 && (
        <Fragment>
          <SelectBox
            list={locationList}
            loading={deptLocLoading}
            formik={formik}
            name={`selected_location`}
            value={formik?.values?.selected_location}
            onDropdownOpen={() => getDepartmentsFromLocations()}
            label='Location'
            optionKey='location_name'
            mb={'0'}
            filterSelectedOptions
            required
          />
          {formik.values.selected_location &&
            formik.values.selected_location?.['id'] && (
              <SelectBox
                list={departmentList}
                deptLoading={deptLocLoading}
                formik={formik}
                name={`s_department`}
                value={formik?.values?.s_department}
                onDropdownOpen={() =>
                  getDepartmentsFromLocations(
                    formik.values.selected_location?.['id']
                  )
                }
                label='Department'
                optionKey='dept_name'
                mb={'0'}
                multiple
                filterSelectedOptions
                helperText={
                  'If no department is selected then forms will be generated for all departments.The department which does not contain any user will be excluded from the above list.'
                }
              />
            )}
        </Fragment>
      )}
      {formik.values.form_type?.['id'] == 5 && (
        <Input
          formik={formik}
          name='s_employee'
          label='Employee Name'
          required
        />
      )}
      <RadioButton
        formik={formik}
        list={displayOptionRadio}
        name='displayoption'
        label={'Date of Hire'}
        size={'small'}
      />
      {formik.values.displayoption == 0 && (
        <Stack
          direction={{ sm: 'column', md: 'row' }}
          gap={{ xs: '16px', md: '24px' }}
        >
          <DatePicker
            formik={formik}
            name={`fstart_date`}
            value={formik?.values?.fstart_date}
            maxDate={formik?.values?.fend_date}
            label='From'
          />
          <DatePicker
            formik={formik}
            name={`fend_date`}
            minDate={formik?.values?.fstart_date}
            value={formik?.values?.fend_date}
            label='To'
          />
        </Stack>
      )}
      <Input formik={formik} name='email' label='Notification Email' />
      <Stack direction={'row'} mt={'8px'} gap={'14px'} flexWrap={'wrap'}>
        <Button
          type={BUTTON_TYPE.SUBMIT}
          formik={formik}
          effect='progress'
          loading={healthInstructionLoading || deptLocLoading}
          text={'Download'}
        />
        <Button
          className='outline-primary'
          text='Cancel'
          onClick={() => {
            router.push(BROKER_ADMIN_ROUTE.DASHBOARD);
          }}
        />
      </Stack>
    </Stack>
  );
};

export default FormDownload;
