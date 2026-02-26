'use client';
import Button from '@/components/Button';
import ControlledCheckbox from '@/components/CheckBox';
import CheckBoxGroup from '@/components/CheckBox/groupButtons';
import PageContainer from '@/components/Container/pageContainer';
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
import Grid from '@mui/material/Grid';
import { useFormik } from 'formik';
import { useParams, useRouter } from 'next/navigation';
import React, { Fragment, useEffect, useState } from 'react';
import SelectBox from '@/components/SelectBox';
import * as Yup from 'yup';
import { eligibilityList } from '@common/mocks/defaults';
import { selectFrequencyRadio } from '@common/mocks/reports';
import useLangTranslation from '@/contexts/useLangTranslation';
import {
  getDepartmentsList,
  getLocationsList,
} from '@/redux/actions/oragnizationActions/organization';
import useAuth from '@/contexts/useAuth';
import { useErrorToast, useServerToast } from '@/utils/serverError';
import {
  addUpdateSurveyPopup,
  getSurveyPopup,
} from '@/redux/actions/oragnizationActions/users';
import _size from 'lodash/size';
import _map from 'lodash/map';
import _filter from 'lodash/filter';
import _includes from 'lodash/includes';
import { getTimeFormat } from '@common/helpers/date';
import ConfirmationModal from '@/components/Modal/ConfirmtionModal';
import moment from 'moment';
import _find from 'lodash/find';
import WithRole from '@/utils/withRole';
import { useApiQueries } from '@/api';
import { modulesAccess } from '@/utils/allowRoles';
import { RootState, useSelector } from '@/redux/store';
import IconButtonStyled from '@/components/IconButton';
import { BackSvg } from '@/images/module';

const AddSurvey = () => {
  const { addUpdateQuery, getListQuery, getOneQuery } = useApiQueries();
  useLangTranslation({
    menu: ['OrgAdmin'],
    sub_menu: {
      OrgAdmin: ['Menu', 'User'],
    },
  });
  const { tableFilter } = useSelector((state: RootState) => state.commonSlice);

  const router = useRouter();
  const { user } = useAuth();
  const { id } = useParams<any>();
  const editId = _size(id) > 0 ? parseInt(id[0]) : NULL;
  const [loading, setLoading] = useState(false);
  const [deptLoading, setDeptLoading] = useState(false);
  const [departmentList, setDepartmentList] = useState<any>([]);
  const [locLoading, setLocLoading] = useState(false);
  const [locationList, setLocationList] = useState<any>([]);
  const [confirmModal, setConfirmModal] = useState(false);
  const serverErrorToast = useServerToast();
  const successToast = useErrorToast('success');

  const showRequiredRadio = [
    {
      name: 'No',
      value: 0,
    },
    {
      name: 'Yes',
      value: 1,
    },
  ];

  const validationSchema = Yup.object().shape({
    title: Yup.string().required('Title is required'),
    email_added: Yup.string().email('Invalid email'),
  });

  const formik = useFormik({
    initialValues: {
      title: EMPTY_STRING,
      description: EMPTY_STRING,
      additional_note: EMPTY_STRING,
      department_string: EMPTY_ARRAY,
      location_string: EMPTY_ARRAY,
      pass_need_text: EMPTY_STRING,
      pass_need_check: 0,
      pass_need_desc: EMPTY_STRING,
      fail_need_text: EMPTY_STRING,
      fail_need_check: 0,
      fail_need_desc: EMPTY_STRING,
      is_eligibility: eligibilityList[0],
      status: 0,
      email_setting: 0,
      email_added: EMPTY_STRING,
      selected_frequency: selectFrequencyRadio[0]?.value,
      selected_frequency_time: NULL,
      selectedweekday: NULL,
      show_login_time: NULL,
      popup_header_image: NULL,
      show_required: showRequiredRadio[0]?.value,
    },
    validationSchema,
    onSubmit: (values) => {
      if (values.status === 1) {
        setConfirmModal(true);
      } else {
        handleAddUpdateSurvey(values);
      }
    },
  });

  const surveyCheckBoxOptions = [
    {
      key: 'status',
      name: 'Show User Survey Popup',
      isCheck: formik.values.status,
    },
    {
      key: 'email_setting',
      name: 'Enable Email For Failed User Survey',
      isCheck: formik.values.email_setting,
    },
  ];

  const handleAddUpdateSurvey = async (values: any) => {
    setLoading(true);
    const formData = new FormData();
    if (editId) {
      formData.append('id', JSON.stringify(editId));
    }
    formData.append('org_id', user.org_id);

    _map(values, (value, key) => {
      switch (key) {
        case 'department_string':
        case 'location_string':
          return formData.append(
            key,
            _size(value) > 0
              ? JSON.stringify(_map(value, (item) => JSON.stringify(item.id)))
              : EMPTY_STRING
          );
        case 'is_eligibility':
          return formData.append(key, value?.id);
        case 'selectedweekday':
          return value?.day && formData.append(key, value?.day);
        case 'selected_frequency_time':
          return (
            value && formData.append(key, getTimeFormat(value, 'HH:mm:ss'))
          );
        case 'popup_header_image':
          return value?.file && formData.append(key, value?.file);
        case 'show_login_time':
          return value && formData.append(key, value);
        default:
          return formData.append(key, value);
      }
    });

    const res = await addUpdateSurveyPopup(addUpdateQuery, formData, editId);
    if (res?.success === 1) {
      successToast(res?.message);
      router.push(ORG_ROUTE.SURVEY_POPUP);
    } else {
      serverErrorToast(res);
    }
    setLoading(false);
  };

  const getDepartments = async (defaultValue?: string[]) => {
    setDeptLoading(true);
    if (_size(departmentList) === 0) {
      const res = await getDepartmentsList(getListQuery, {
        company_id: user.org_id,
        status: 1,
      });
      if (res?.success === 1) {
        formik.setFieldValue(
          'department_string',
          _filter(res?.data, (item) =>
            _includes(defaultValue, JSON.stringify(item.id))
          )
        );
        setDepartmentList(res?.data);
      } else {
        serverErrorToast(res);
      }
    } else {
      formik.setFieldValue(
        'department_string',
        _filter(departmentList, (item) =>
          _includes(defaultValue, JSON.stringify(item.id))
        )
      );
    }
    setDeptLoading(false);
  };

  const getLocations = async (defaultValue?: string[]) => {
    setLocLoading(true);
    if (_size(locationList) === 0) {
      const res = await getLocationsList(getListQuery, {
        company_id: user.org_id,
        status: 1,
      });
      if (res?.success === 1) {
        formik.setFieldValue(
          'location_string',
          _filter(res?.data, (item) =>
            _includes(defaultValue, JSON.stringify(item.id))
          )
        );
        setLocationList(res?.data);
      } else {
        serverErrorToast(res);
      }
    } else {
      formik.setFieldValue(
        'location_string',
        _filter(locationList, (item) =>
          _includes(defaultValue, JSON.stringify(item.id))
        )
      );
    }
    setLocLoading(false);
  };

  useEffect(() => {
    if (editId) {
      setDefaultValues(editId);
    } else {
      getDepartments();
      getLocations();
    }
  }, [editId]);

  const setDefaultValues = async (editId: number) => {
    setLoading(true);
    const response = await getSurveyPopup(getOneQuery, {
      id: editId,
      org_id: user?.org_id,
    });
    if (response?.success === 1) {
      const data = response?.data;
      const department = data.department_string
        ? JSON.parse(data.department_string)
        : [];
      const location = data.location_string
        ? JSON.parse(data.location_string)
        : [];
      formik.setFieldValue('title', data.title);
      formik.setFieldValue('description', data.description);
      formik.setFieldValue('additional_note', data.additional_note);
      getDepartments(department);
      getLocations(location);
      formik.setFieldValue('pass_need_text', data.pass_need_text);
      formik.setFieldValue('pass_need_check', data.pass_need_check);
      formik.setFieldValue('pass_need_desc', data.pass_need_desc);
      formik.setFieldValue('fail_need_text', data.fail_need_text);
      formik.setFieldValue('fail_need_check', data.fail_need_check);
      formik.setFieldValue('fail_need_desc', data.fail_need_desc);
      formik.setFieldValue(
        'is_eligibility',
        _find(eligibilityList, { id: data.is_eligibility }) ||
          eligibilityList[0]
      );
      formik.setFieldValue('email_added', data.email_added);
      formik.setFieldValue('selected_frequency', data.selected_frequency);
      formik.setFieldValue(
        'selected_frequency_time',
        data.selected_frequency_time
          ? moment(data.selected_frequency_time, 'HH:mm:ss')
          : NULL
      );
      formik.setFieldValue('status', data.status);
      formik.setFieldValue('email_setting', data.email_setting);
      formik.setFieldValue(
        'selectedweekday',
        _find(DAYS_TYPE, { day: data.selectedweekday }) || NULL
      );
      formik.setFieldValue('show_login_time', data.show_login_time);
      formik.setFieldValue('popup_header_image', {
        file: NULL,
        fileView: data.popup_header_image,
      });
      formik.setFieldValue('show_required', data.show_required);
    } else {
      serverErrorToast(response);
    }
    setLoading(false);
  };

  return (
    <Fragment>
      {confirmModal && (
        <ConfirmationModal
          openModal={confirmModal}
          title='Are you sure you want to activate this survey popup?'
          titleStyle
          loading={loading}
          toggle={() => {
            setConfirmModal(false);
          }}
          description='Old all active survey popup will be deactivated.'
          action={() => handleAddUpdateSurvey(formik.values)}
        />
      )}
      <PageContainer
        moduleTitle='Users'
        pageTitle='Survey Popup'
        startIcon={
          <IconButtonStyled
            onClick={() => {
              router.push(
                `${ORG_ROUTE.SURVEY_POPUP}/${
                  tableFilter.surveyPopup || EMPTY_STRING
                }`
              );
            }}
            sx={{ mr: 1 }}
          >
            <BackSvg fillColor='var(--icon-opacity)' />
          </IconButtonStyled>
        }
      >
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
              />
            </Grid>
            <Grid size={{ xs: 12, md: 6 }}>
              <TextFormatter
                formik={formik}
                name={`additional_note`}
                value={formik?.values?.additional_note}
                placeholder='Additional Note'
                label='Additional Note'
              />
            </Grid>
          </Grid>
          <Grid container rowSpacing={'16px'} columnSpacing={'24px'}>
            <Grid size={{ xs: 12, md: 6 }}>
              <SelectBox
                list={departmentList}
                deptLoading={deptLoading}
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
                label='Location'
                optionKey='location_name'
                mb={'0'}
                multiple
                filterSelectedOptions
              />
            </Grid>
          </Grid>
          <Input
            formik={formik}
            name='pass_need_text'
            label='Pass Pop-up Text'
          />
          <ControlledCheckbox
            formik={formik}
            name='pass_need_check'
            label='Pass Text & Description Show / Hide'
            tooltip={false}
          />
          <TextFormatter
            formik={formik}
            name={`pass_need_desc`}
            value={formik?.values?.pass_need_desc}
            placeholder='Pass Pop-Up Description'
          />
          <Input
            formik={formik}
            name='fail_need_text'
            label='Failed Pop-up Text'
          />
          <ControlledCheckbox
            formik={formik}
            name='fail_need_check'
            label='Failed Text & Description Show / Hide'
            tooltip={false}
          />
          <TextFormatter
            formik={formik}
            name={`fail_need_desc`}
            value={formik?.values?.fail_need_desc}
            placeholder='Failed Pop-Up Description'
          />

          <SelectBox
            list={eligibilityList}
            formik={formik}
            name={`is_eligibility`}
            value={formik?.values?.is_eligibility}
            label='Eligibility'
            optionKey='name'
            mb={'0'}
            disableClearable
          />

          <CheckBoxGroup
            list={surveyCheckBoxOptions}
            onClick={(newList: any) => {
              _map(newList, (item: any) => {
                formik.setFieldValue(item.key, item.isCheck);
              });
            }}
          />
          <Input formik={formik} name='email_added' label='xyz@gmail.com' />
          <RadioButton
            formik={formik}
            list={selectFrequencyRadio}
            name='selected_frequency'
            label='Select from the option below'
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
                label='Select A Weeks Days'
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
            helperText={'PNG/JPEG Only (size: 200x50px)'}
            accept={{
              'image/*': ['.jpg', '.jpeg', '.png', '.gif'],
            }}
            uploadedFile={formik?.values?.popup_header_image}
            uploadFile={(file: any) =>
              formik.setFieldValue('popup_header_image', file)
            }
          />
          <RadioButton
            formik={formik}
            list={showRequiredRadio}
            name='show_required'
            label='Required?'
            size={'small'}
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
                router.push(ORG_ROUTE.SURVEY_POPUP);
              }}
            />
          </Stack>
        </Stack>
      </PageContainer>
    </Fragment>
  );
};

export default WithRole(AddSurvey, modulesAccess.users.surveyPopup);
