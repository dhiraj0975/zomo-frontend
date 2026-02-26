'use client';

import ControlledCheckbox from '@/components/CheckBox';
import Input from '@/components/Input';
import RadioButton from '@/components/RadioButton';
import {
  BUTTON_TYPE,
  EMPTY_ARRAY,
  EMPTY_STRING,
  NULL,
  UNDEFINED,
} from '@common/constants/defaults';
import Stack from '@mui/material/Stack';
import { useFormik } from 'formik';
import { useEffect, useState } from 'react';
import Button from '@/components/Button';
import * as Yup from 'yup';
import _filter from 'lodash/filter';
import { useParams, useRouter } from 'next/navigation';
import { ORG_ROUTE } from '@/utils/routeConstant';
import {
  addUpdateActivityForm,
  getActivitiesList,
  singleActivityFormData,
} from '@/redux/actions/oragnizationActions/forms';
import { useErrorToast, useServerToast } from '@/utils/serverError';
import useAuth from '@/contexts/useAuth';
import _map from 'lodash/map';
import SelectBox from '@/components/SelectBox';
import {
  getMultipleSelectBoxIds,
  setMultipleSelectBoxIds,
} from '@common/helpers/defaults';
import {
  formatCurrency,
  formatCurrencyIntoNumber,
} from '@common/helpers/setCurrency';
import WithRole from '@/utils/withRole';
import { useApiQueries } from '@/api';
import { modulesAccess } from '@/utils/allowRoles';

const AddForm = () => {
  const { addUpdateQuery, getListQuery, getOneQuery } = useApiQueries();
  const { user } = useAuth();
  const [activities, setActivities] = useState<any>([]);
  const [activitiesLoading, setActivitiesLoading] = useState(false);
  const [loading, setLoading] = useState(false);
  const router = useRouter();
  const { id } = useParams<any>();
  const editId = id ? parseInt(id?.[0]) : NULL;

  const serverErrorToast = useServerToast();
  const successToast = useErrorToast('success');
  const showHideRadio = [
    { value: 1, name: 'Yes' },
    { value: 0, name: 'No' },
  ];

  const approvalTypeRadio = [
    { value: 0, name: 'Manual' },
    { value: 1, name: 'Auto' },
  ];

  const validationSchema = Yup.object().shape({
    title: Yup.string().required('Please enter title'),
    activity_id: Yup.array()
      .required('Activity is required.')
      .min(1, 'Please select at least one activity.'),
    act_reim_amount: Yup.number()
      .required('Amount is required')
      .min(0, 'Amount cannot be negative')
      .max(999999, 'Amount cannot exceed 6 digits'),
  });

  const formik = useFormik({
    initialValues: {
      title: EMPTY_STRING,
      description: EMPTY_STRING,
      activity_id: EMPTY_ARRAY,
      act_reim_amount: EMPTY_STRING,
      activity_date: showHideRadio[0]?.value,
      attachments: showHideRadio[0]?.value,
      attachment_req: 0,
      multiple_selection: 0,
      approval_type: approvalTypeRadio[0]?.value,
      status: 0,
    },
    validationSchema: validationSchema,
    onSubmit: (values) => {
      addAndUpdateForm(values);
    },
  });

  const addAndUpdateForm = async (values: any) => {
    setLoading(true);
    const payload = {
      id: editId || UNDEFINED,
      ...values,
      org_id: user.org_id,
      act_reim_amount: formatCurrencyIntoNumber(values?.act_reim_amount),
      activity_id: getMultipleSelectBoxIds(values.activity_id),
    };
    const res = await addUpdateActivityForm(
      addUpdateQuery,
      payload,
      editId,
      true
    );
    if (res?.success === 1) {
      successToast(res?.message);
      router.push(ORG_ROUTE.REIMBURSEMENTS_ACTIVITY_FORMS);
    } else {
      serverErrorToast(res);
    }
    setLoading(false);
  };

  const getActivityList = async (list?: any) => {
    setActivitiesLoading(true);
    const res = await getActivitiesList(getListQuery, {
      org_id: user.org_id,
      enable_reimbursement: 1,
      activity_display: 0,
      category_id: 82,
      status: 1,
    });
    if (res?.success === 1) {
      const selectedIds = setMultipleSelectBoxIds(list);
      setActivities(res?.data);
      formik.setFieldValue(
        'activity_id',
        _filter(res?.data, (list) => selectedIds.includes(list?.id))
      );
    } else {
      serverErrorToast(res);
    }
    setActivitiesLoading(false);
  };

  const singleActivityFormsForUpdate = async (id: any) => {
    setLoading(true);
    const res = await singleActivityFormData(
      getOneQuery,
      { id, org_id: user?.org_id },
      true
    );
    if (res?.success === 1) {
      getActivityList(res?.data?.activity_id);
      formik.setFieldValue('title', res?.data?.title);
      formik.setFieldValue('description', res?.data?.description);
      formik.setFieldValue(
        'act_reim_amount',
        formatCurrency(res?.data?.act_reim_amount)
      );
      formik.setFieldValue('activity_date', res?.data?.activity_date);
      formik.setFieldValue('attachments', res?.data?.attachments);
      formik.setFieldValue('attachment_req', res?.data?.attachment_req);
      formik.setFieldValue('multiple_selection', res?.data?.multiple_selection);
      formik.setFieldValue('approval_type', res?.data?.approval_type);
      formik.setFieldValue('status', res?.data?.status);
    } else {
      serverErrorToast(res);
    }
    setLoading(false);
  };

  useEffect(() => {
    if (editId) {
      singleActivityFormsForUpdate(editId);
    } else {
      getActivityList();
    }
  }, [editId]);

  return (
    <Stack component={'form'} gap={'16px'} onSubmit={formik.handleSubmit}>
      <Input
        formik={formik}
        name='title'
        label='Title'
        maxWidth={{ lg: 'calc(50% - 12px)' }}
        required
      />
      <Input
        formik={formik}
        name='description'
        label='Description'
        rows={4}
        maxRows={7}
        multiline
        height={'auto'}
        maxWidth={{ lg: 'calc(50% - 12px)' }}
      />
      <SelectBox
        list={activities}
        formik={formik}
        name={`activity_id`}
        value={formik?.values?.activity_id}
        loading={activitiesLoading}
        label='Select Activities'
        optionKey='activity_name'
        mb={'0'}
        maxWidth={{ lg: 'calc(50% - 12px)' }}
        required
        multiple
      />
      <Input
        formik={formik}
        type='number'
        name='act_reim_amount'
        label='Actual Amount ($)'
        maxWidth={{ lg: 'calc(50% - 12px)' }}
        mb={0}
        minValue={0}
        required
      />
      <RadioButton
        formik={formik}
        list={showHideRadio}
        name='activity_date'
        label={'Activity Date (Show / Hide)'}
        size={'small'}
      />
      <RadioButton
        formik={formik}
        list={showHideRadio}
        name='attachments'
        label={'Attachments (Show / Hide)'}
        size={'small'}
      />
      {formik.values.attachments == 1 && (
        <ControlledCheckbox
          formik={formik}
          label='Attachment Required'
          name='attachment_req'
          tooltip={false}
        />
      )}
      <ControlledCheckbox
        formik={formik}
        label='Allow multiple submission of single activities'
        name='multiple_selection'
        tooltip={false}
      />
      <RadioButton
        formik={formik}
        list={approvalTypeRadio}
        name='approval_type'
        label={'Approval'}
        size={'small'}
      />
      <ControlledCheckbox
        formik={formik}
        label='Active'
        name='status'
        tooltip={false}
      />
      <Stack direction={'row'} mt={'8px'} gap={'14px'} flexWrap={'wrap'}>
        <Button
          type={BUTTON_TYPE.SUBMIT}
          loading={loading}
          formik={formik}
          effect='progress'
          text={editId ? 'Update' : 'Add'}
        />
        <Button
          className='outline-primary'
          text={'Cancel'}
          onClick={() => router.push(ORG_ROUTE.REIMBURSEMENTS_ACTIVITY_FORMS)}
        />
      </Stack>
    </Stack>
  );
};

export default WithRole(AddForm, modulesAccess.forms);
