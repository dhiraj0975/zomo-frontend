'use client';

import Button from '@/components/Button';
import Dropzone from '@/components/DropZone';
import Input from '@/components/Input';
import RadioButton from '@/components/RadioButton';
import TextFormatter from '@/components/TextFormatter';
import TimePicker from '@/components/TimePicker';
import {
  BUTTON_TYPE,
  DAYS_TYPE,
  EMPTY_ARRAY,
  EMPTY_STRING,
  NULL,
} from '@common/constants/defaults';
import { ORG_ROUTE } from '@/utils/routeConstant';
import Stack from '@mui/material/Stack';
import { useFormik } from 'formik';
import { useRouter } from 'next/navigation';
import { Fragment, useEffect, useState } from 'react';
import SelectBox from '@/components/SelectBox';
import * as Yup from 'yup';
import { eligibilityList } from '@common/mocks/defaults';
import { selectFrequencyRadio } from '@common/mocks/reports';
import useAuth from '@/contexts/useAuth';
import { useErrorToast, useServerToast } from '@/utils/serverError';
import _map from 'lodash/map';
import _isEmpty from 'lodash/isEmpty';
import _find from 'lodash/find';
import {
  addUpdateCovidSettings,
  getOneCovidSettings,
} from '@/redux/actions/oragnizationActions/covid';
import moment from 'moment';
import {
  getDepartmentsList,
  getLocationsList,
} from '@/redux/actions/oragnizationActions/organization';
import Grid from '@mui/material/Grid';
import { getTimeFormat } from '@common/helpers/date';
import ControlledCheckbox from '@/components/CheckBox';
import WithRole from '@/utils/withRole';
import { useApiQueries } from '@/api';
import { modulesAccess } from '@/utils/allowRoles';

const CovidSettings = () => {
  const { addUpdateQuery, getListQuery, getOneQuery } = useApiQueries();
  const router = useRouter();
  const { user } = useAuth();
  const [editId, setEditId] = useState<any>(NULL);

  const [loading, setLoading] = useState(false);
  const [deptLoading, setDeptLoading] = useState(false);
  const [departmentList, setDepartmentList] = useState<any>([]);
  const [locLoading, setLocLoading] = useState(false);
  const [locationList, setLocationList] = useState<any>([]);
  const serverErrorToast = useServerToast();
  const successToast = useErrorToast('success');

  const validationSchema = Yup.object().shape({
    title: Yup.string().required('Title is required'),
    no_need_checkup_text: Yup.string().required('Pass Pop-up Text is required'),
    need_checkup_text: Yup.string().required('Failed Pop-up Text is required'),
    is_eligibility: Yup.object().required('Eligibility is required'),
    email_added: Yup.string().email('Invalid email'),
  });

  const formik = useFormik({
    initialValues: {
      title: 'COVID-19 - Return to work screening',
      description: EMPTY_STRING,
      additional_note: EMPTY_STRING,
      department_string: EMPTY_ARRAY,
      location_string: EMPTY_ARRAY,
      no_need_checkup_text: EMPTY_STRING,
      no_need_checkup_desc: EMPTY_STRING,
      need_checkup_text: EMPTY_STRING,
      need_checkup_desc: EMPTY_STRING,
      is_eligibility: eligibilityList[0],
      status: 0,
      symptom_traker_setting: 0,
      email_setting: 0,
      email_added: EMPTY_STRING,
      selected_frequency: selectFrequencyRadio[0]?.value,
      selected_frequency_time: NULL,
      selectedweekday: NULL,
      show_login_time: NULL,
      popup_header_image: NULL,
    },
    validationSchema,
    onSubmit: (values) => {
      handleCovidSettings(values);
    },
  });
  const handleCovidSettings = async (values: any) => {
    setLoading(true);
    const formData = new FormData();
    if (editId) {
      formData.append('id', editId);
    }
    formData.append('org_id', user.org_id);
    formData.append('title', values.title);
    formData.append('description', values.description);
    formData.append('additional_note', values.additional_note);
    !_isEmpty(values.department_string) &&
      formData.append(
        'department_string',
        _map(values.department_string, 'id').join(',')
      );
    !_isEmpty(values.location_string) &&
      formData.append(
        'location_string',
        _map(values.location_string, 'id').join(',')
      );
    formData.append('no_need_checkup_text', values.no_need_checkup_text);
    formData.append('no_need_checkup_desc', values.no_need_checkup_desc);
    formData.append('need_checkup_text', values.need_checkup_text);
    formData.append('need_checkup_desc', values.need_checkup_desc);
    formData.append('is_eligibility', values.is_eligibility?.id);
    formData.append('status', values.status);
    formData.append('symptom_traker_setting', values.symptom_traker_setting);
    formData.append('email_setting', values.email_setting);
    formData.append('email_added', values.email_added);
    formData.append('selected_frequency', values.selected_frequency);
    values.selected_frequency_time &&
      formData.append(
        'selected_frequency_time',
        getTimeFormat(values.selected_frequency_time, 'HH:mm:ss')
      );
    values.selectedweekday?.day &&
      formData.append('selectedweekday', values.selectedweekday?.day);
    values.show_login_time &&
      formData.append('show_login_time', values.show_login_time);
    values.popup_header_image
      ? values.popup_header_image.file &&
        formData.append('popup_header_image', values.popup_header_image.file)
      : formData.append('popup_header_image', EMPTY_STRING);

    const res = await addUpdateCovidSettings(addUpdateQuery, formData, editId);

    if (res?.success === 1) {
      successToast(res?.message);
    } else {
      serverErrorToast(res);
    }
    setLoading(false);
  };

  const getDepartments = async () => {
    setDeptLoading(true);
    const res = await getDepartmentsList(getListQuery, {
      company_id: user.org_id,
      status: 1,
    });
    if (res?.success === 1) {
      setDepartmentList(res?.data);
    } else {
      serverErrorToast(res);
    }
    setDeptLoading(false);
  };

  const getLocations = async () => {
    setLocLoading(true);
    const res = await getLocationsList(getListQuery, {
      company_id: user.org_id,
      status: 1,
    });
    if (res?.success === 1) {
      setLocationList(res?.data);
    } else {
      serverErrorToast(res);
    }
    setLocLoading(false);
  };

  useEffect(() => {
    setDefaultValues();
  }, []);

  const setDefaultValues = async () => {
    setLoading(true);
    const res = await getOneCovidSettings(getOneQuery, {
      org_id: user.org_id,
    });
    if (res?.success === 1) {
      setEditId(res?.data?.id || NULL);
      formik.setFieldValue('title', res?.data?.title);
      formik.setFieldValue('description', res?.data?.description);
      formik.setFieldValue('additional_note', res?.data?.additional_note);
      formik.setFieldValue(
        'no_need_checkup_text',
        res?.data?.no_need_checkup_text
      );
      formik.setFieldValue(
        'no_need_checkup_desc',
        res?.data?.no_need_checkup_desc
      );
      formik.setFieldValue('need_checkup_text', res?.data?.need_checkup_text);
      formik.setFieldValue('need_checkup_desc', res?.data?.need_checkup_desc);
      formik.setFieldValue(
        'is_eligibility',
        _find(eligibilityList, { id: res?.data?.is_eligibility }) ||
          eligibilityList[0]
      );
      formik.setFieldValue('status', res?.data?.status);
      formik.setFieldValue(
        'symptom_traker_setting',
        res?.data?.symptom_traker_setting
      );
      formik.setFieldValue('email_setting', res?.data?.email_setting);
      formik.setFieldValue('email_added', res?.data?.email_added);
      formik.setFieldValue(
        'selected_frequency',
        res?.data?.selected_frequency || selectFrequencyRadio[0]?.value
      );
      formik.setFieldValue(
        'selected_frequency_time',
        moment(res?.data?.selected_frequency_time, 'HH:mm A')
      );
      formik.setFieldValue(
        'selectedweekday',
        _find(DAYS_TYPE, { day: res?.data?.selectedweekday })
      );
      formik.setFieldValue('show_login_time', res?.data?.show_login_time);
      formik.setFieldValue('popup_header_image', {
        file: NULL,
        fileView: res?.data?.popup_header_image,
      });
      formik.setFieldValue(
        'department_string',
        res?.data?.departments || EMPTY_ARRAY
      );
      formik.setFieldValue(
        'location_string',
        res?.data?.locations || EMPTY_ARRAY
      );
    } else {
      serverErrorToast(res);
    }
    setLoading(false);
  };

  return (
    <Stack
      component={'form'}
      onSubmit={formik.handleSubmit}
      direction={'column'}
      gap={'16px'}
    >
      <Input formik={formik} name='title' label='Title' required />
      <Grid container rowSpacing={'16px'} columnSpacing={'24px'}>
        <Grid size={{ xs: 12, md: 6 }}>
          <TextFormatter
            formik={formik}
            name={`description`}
            value={formik?.values?.description}
            placeholder='Description'
            label='Description'
            height={'150px'}
          />
        </Grid>
        <Grid size={{ xs: 12, md: 6 }}>
          <TextFormatter
            formik={formik}
            name={`additional_note`}
            value={formik?.values?.additional_note}
            placeholder='Additional Note'
            label='Additional Note'
            height={'150px'}
          />
        </Grid>
      </Grid>
      <Grid container rowSpacing={'16px'} columnSpacing={'24px'}>
        <Grid size={{ xs: 12, md: 6 }}>
          <SelectBox
            list={departmentList}
            loading={deptLoading}
            onDropdownOpen={getDepartments}
            formik={formik}
            name={`department_string`}
            value={formik?.values?.department_string}
            label='Department'
            optionKey='dept_name'
            mb={'0'}
            multiple
            filterSelectedOptions
          />
        </Grid>
        <Grid size={{ xs: 12, md: 6 }}>
          <SelectBox
            list={locationList}
            loading={locLoading}
            formik={formik}
            name={`location_string`}
            value={formik?.values?.location_string}
            onDropdownOpen={getLocations}
            label='Location'
            optionKey='location_name'
            mb={'0'}
            multiple
            filterSelectedOptions
          />
        </Grid>
      </Grid>

      <ControlledCheckbox
        formik={formik}
        name='status'
        label='Show Users COVID-19 Popup'
        tooltip={false}
      />

      <ControlledCheckbox
        formik={formik}
        name='symptom_traker_setting'
        label='COVID-19 Symptom Tracker'
        tooltip={false}
      />
      {formik?.values?.symptom_traker_setting === 1 && (
        <Fragment>
          <Grid container rowSpacing={'16px'} columnSpacing={'24px'}>
            <Grid size={{ xs: 12, md: 6 }}>
              <Input
                formik={formik}
                name='need_checkup_text'
                label='Failed Pop-up Text'
                required
              />
            </Grid>
            <Grid size={{ xs: 12, md: 6 }}>
              <Input
                formik={formik}
                name='no_need_checkup_text'
                label='Pass Pop-up Text'
                required
              />
            </Grid>
          </Grid>
          <Grid container rowSpacing={'16px'} columnSpacing={'24px'}>
            <Grid size={{ xs: 12, md: 6 }}>
              <TextFormatter
                formik={formik}
                name={`need_checkup_desc`}
                value={formik?.values?.need_checkup_desc}
                placeholder='Failed Pop-Up Description'
              />
            </Grid>
            <Grid size={{ xs: 12, md: 6 }}>
              <TextFormatter
                formik={formik}
                name={`no_need_checkup_desc`}
                value={formik?.values?.no_need_checkup_desc}
                placeholder='Pass Pop-Up Description'
              />
            </Grid>
          </Grid>
        </Fragment>
      )}

      <SelectBox
        list={eligibilityList}
        formik={formik}
        name={`is_eligibility`}
        value={formik?.values?.is_eligibility}
        label='Eligibility'
        optionKey='name'
        mb={'0'}
        disableClearable
        required
      />
      <ControlledCheckbox
        formik={formik}
        name='email_setting'
        label='Enable Email For COVID-19 Failed Survey'
        tooltip={false}
      />
      <Input formik={formik} name='email_added' label='xyz@gmail.com' />
      <RadioButton
        formik={formik}
        list={selectFrequencyRadio}
        name='selected_frequency'
        label='Select Frequency'
        size={'small'}
      />
      {formik?.values?.selected_frequency == 0 && (
        <TimePicker
          formik={formik}
          name='selected_frequency_time'
          label='Select Frequency Time'
        />
      )}
      {formik?.values?.selected_frequency == 1 && (
        <Stack
          direction={{ sm: 'column', md: 'row' }}
          gap={{ xs: '16px', md: '24px' }}
        >
          <SelectBox
            list={DAYS_TYPE}
            formik={formik}
            name={`selectedweekday`}
            value={formik?.values?.selectedweekday}
            label='Select A Week Day'
            optionKey='title'
            mb={'0'}
          />
          <TimePicker
            formik={formik}
            name={`selected_frequency_time`}
            label='Select Frequency Time'
          />
        </Stack>
      )}
      {formik?.values?.selected_frequency == 4 && (
        <Input
          formik={formik}
          type='number'
          name='show_login_time'
          label='Add Show Time'
        />
      )}
      <Dropzone
        minWidth={'100%'}
        helperText={'PNG, JPG or JPEG (max. 10MB)'}
        accept={{
          'image/*': ['.png', '.jpeg', '.jpg'],
        }}
        errorMsg={
          'Your selected file type is not valid, Please select a .jpeg, .jpg, .png file type.'
        }
        errorToastMsg={
          'Please try to upload a file smaller than 10 MB and in the following file formats: .jpg, .jpeg, .png. The selected file is rejected'
        }
        uploadedFile={formik?.values?.popup_header_image}
        uploadFile={(file: any) =>
          formik.setFieldValue('popup_header_image', file)
        }
        maxSize={10}
      />
      <Stack direction={'row'} mt={'8px'} gap={'14px'} flexWrap={'wrap'}>
        <Button
          type={BUTTON_TYPE.SUBMIT}
          loading={loading || deptLoading || locLoading}
          formik={formik}
          effect='progress'
          text='Save'
          width={119}
        />
        <Button
          className='outline-primary'
          text='Cancel'
          onClick={() => {
            router.push(ORG_ROUTE.DASHBOARD);
          }}
        />
      </Stack>
    </Stack>
  );
};

export default WithRole(CovidSettings, modulesAccess.covid);
