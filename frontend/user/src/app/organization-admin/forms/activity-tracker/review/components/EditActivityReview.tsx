import ModalStyled from '@/components/Modal';
import {
  BUTTON_TYPE,
  NULL,
  PRIVATE_BUCKET_IMAGE_TYPE,
} from '@common/constants/defaults';
import Stack from '@mui/material/Stack';
import Button from '@/components/Button';
import { useFormik } from 'formik';
import { PropsWithChildren, useEffect, useState } from 'react';
import * as Yup from 'yup';
import SelectBox from '@/components/SelectBox';
import { useErrorToast, useServerToast } from '@/utils/serverError';
import {
  getActivitiesList,
  getActivityFormList,
  singleActivityReviewData,
  updateActivityReview,
} from '@/redux/actions/oragnizationActions/forms';
import useAuth from '@/contexts/useAuth';
import { setMultipleSelectBoxIds } from '@common/helpers/defaults';
import { setDatePicker, getDateFormat } from '@common/helpers/date';
import _filter from 'lodash/filter';
import _find from 'lodash/find';
import _isEmpty from 'lodash/isEmpty';
import DatePicker from '@/components/DatePicker';
import StyledDropZone from '@/components/DropZone';
import moment from 'moment';
import { useApiQueries } from '@/api';

interface AddActivityReviewProps {
  title: string;
  editId: number;
  open: boolean;
  close: () => void;
  refreshData: () => void;
}

const EditActivityReviewModal = ({
  title,
  editId,
  open,
  close,
  refreshData,
}: PropsWithChildren<AddActivityReviewProps>) => {
  const { addUpdateQuery, getListQuery, getOneQuery } = useApiQueries();
  const { user } = useAuth();
  const [activityForms, setActivityForms] = useState<any>([]);
  const [activityFormsLoading, setActivityFormsLoading] = useState(false);
  const [activities, setActivities] = useState<any>([]);
  const [activitiesLoading, setActivitiesLoading] = useState(false);
  const [loading, setLoading] = useState(false);
  const serverErrorToast = useServerToast();
  const successToast = useErrorToast('success');

  const validationSchema = Yup.object().shape({
    form_id: Yup.object().required('Activity Form is required'),
    activity_id: Yup.object().required('Activity is required'),
    activity_date: Yup.date().when('isShowActivityDate', (condition, schema) =>
      condition[0] === 1
        ? schema.required('Activity Date is required.')
        : schema.notRequired()
    ),
    attachments: Yup.mixed().when('isAttachmentRequired', (condition, schema) =>
      condition[0] === 1
        ? schema.required('Attachments are required.')
        : schema.notRequired()
    ),
  });

  const formik = useFormik({
    initialValues: {
      form_id: NULL,
      activity_id: NULL,
      activity_date: NULL,
      attachments: NULL,
      org_id: NULL,
      user_id: NULL,
      isShowActivityDate: 1,
      isShowAttachments: 1,
      isAttachmentRequired: 0,
    },
    onSubmit: (values) => {
      if (editId) {
        let data = new FormData();
        data.append('id', JSON.stringify(editId));
        values.org_id && data.append('org_id', values.org_id);
        values.user_id && data.append('user_id', values.user_id);
        values?.activity_date &&
          data.append(
            'activity_date',
            values?.activity_date
              ? moment(values?.activity_date).format('MM-DD-YYYY') +
                  ' ' +
                  moment().format('HH:mm:ss')
              : moment().format('MM-DD-YYYY HH:mm:ss')
          );
        data.append('form_id', values?.form_id?.['id'] || '');
        data.append('activity_id', values?.activity_id?.['id'] || '');
        if (values?.attachments?.['file']) {
          data.append('attachments', values?.attachments?.['file'] || '');
        } else {
          data.append('attachments', '');
        }
        addAndUpdateActivity(data);
      }
    },
    validationSchema,
  });

  const addAndUpdateActivity = async (payload: any) => {
    setLoading(true);

    const res = await updateActivityReview(addUpdateQuery, payload);
    if (res?.success === 1) {
      successToast(res?.message);
      close();
      refreshData();
    } else {
      serverErrorToast(res);
    }
    setLoading(false);
  };

  const getActivityList = async (list?: any) => {
    setActivitiesLoading(true);
    const res = await getActivitiesList(getListQuery, {
      org_id: user.org_id,
      enable_activity_tracker: 1,
      activity_display: 0,
    });
    if (res?.success === 1) {
      const selectedIds = setMultipleSelectBoxIds(list);
      setActivities(
        _filter(res?.data, (list) => selectedIds.includes(list?.id))
      );
    } else {
      serverErrorToast(res);
    }
    setActivitiesLoading(false);
  };

  const getFormsList = async (formId: any) => {
    setActivityFormsLoading(true);
    const res = await getActivityFormList(getListQuery, {
      org_id: user.org_id,
    });
    if (res?.success === 1) {
      const selectedForm: any = _find(res?.data, (list) => list?.id === formId);
      setActivityForms(res?.data);
      getActivityList(selectedForm?.activity_id);
    } else {
      serverErrorToast(res);
    }
    setActivityFormsLoading(false);
  };

  const getSingleReviewData = async (id: any) => {
    setLoading(true);
    const res = await singleActivityReviewData(getOneQuery, {
      id,
      org_id: user.org_id,
    });
    if (res?.success === 1) {
      getFormsList(res?.data?.form_id);
      formik.setFieldValue('org_id', res?.data?.org_id);
      formik.setFieldValue('user_id', res?.data?.user_id);
      formik.setFieldValue('form_id', res?.data?.createForm);
      formik.setFieldValue('activity_id', res?.data?.activity);
      formik.setFieldValue(
        'activity_date',
        setDatePicker(res?.data?.activity_date)
      );
      formik.setFieldValue(
        'attachments',
        res?.data?.attachments.trim()
          ? {
              file: NULL,
              fileView: res?.data?.attachments,
              bucketImage: res?.data?.attachments,
              bucketImageType: PRIVATE_BUCKET_IMAGE_TYPE.ACTIVITY_FORM,
              userId: res?.data?.user_id,
            }
          : NULL
      );
      formik.setFieldValue(
        'isShowActivityDate',
        res?.data?.createForm?.activity_date
      );
      formik.setFieldValue(
        'isShowAttachments',
        res?.data?.createForm?.attachments
      );
      formik.setFieldValue(
        'isShowAttachments',
        res?.data?.createForm?.attachments
      );
      formik.setFieldValue(
        'isAttachmentRequired',
        res?.data?.createForm?.attachment_req
      );
    } else {
      serverErrorToast(res);
    }
    setLoading(false);
  };

  useEffect(() => {
    getSingleReviewData(editId);
  }, [editId]);

  return (
    <ModalStyled open={open} width={800} onClose={close} title={title}>
      <Stack component={'form'} gap={'16px'} onSubmit={formik.handleSubmit}>
        <Stack
          direction={{ sm: 'column', md: 'row' }}
          gap={{ xs: '16px', md: '24px' }}
        >
          <SelectBox
            list={activityForms}
            formik={formik}
            name={`form_id`}
            value={formik?.values?.form_id}
            loading={activityFormsLoading}
            label='Select Forms'
            optionKey='activity_name'
            onChange={(e: any) => {
              formik.setFieldValue('activity_id', NULL);
              formik.setFieldValue('activity_date', moment());
              getActivityList(e?.activity_id);
            }}
            mb={'0'}
            maxWidth={{ lg: 'calc(50% - 12px)' }}
            required
          />
          {formik?.values?.form_id && (
            <SelectBox
              list={activities}
              formik={formik}
              name={`activity_id`}
              value={formik?.values?.activity_id}
              loading={activitiesLoading}
              label='Select Activity'
              optionKey='activity_name'
              mb={'0'}
              maxWidth={{ lg: 'calc(50% - 12px)' }}
              required
            />
          )}
        </Stack>
        {formik?.values?.isShowActivityDate === 1 && (
          <DatePicker
            formik={formik}
            name={`activity_date`}
            value={formik?.values?.activity_date}
            label='Activity Date'
            disableFuture
            required
          />
        )}
        {formik?.values?.isShowAttachments === 1 && (
          <StyledDropZone
            width={'auto'}
            helperText={'JPG, JPEG, PNG, PDF, HEIC, DOCX, or DOC (max. 2MB)'}
            accept={{
              'image/*': ['.jpg', '.jpeg', '.png', '.heic'],
              'application/pdf': ['.pdf'],
              'application/vnd.openxmlformats-officedocument.wordprocessingml.document':
                ['.docx'],
              'application/msword': ['.doc'],
            }}
            errorMsg={
              'Your selected attachment file type is not valid, Please select a .jpeg, .jpg, .png, .heic, .docx or .doc file type.'
            }
            uploadedFile={formik.values.attachments}
            uploadFile={(file: any) =>
              formik.setFieldValue('attachments', file)
            }
            isDragActive={true}
            error={formik.touched.attachments && formik.errors.attachments}
          />
        )}
        <Stack direction={'row'} mt={'8px'} gap={'14px'} flexWrap={'wrap'}>
          <Button
            type={BUTTON_TYPE.SUBMIT}
            loading={loading}
            formik={formik}
            effect='progress'
            text={editId ? 'Update' : 'Save'}
          />
          <Button className='outline-primary' text={'Cancel'} onClick={close} />
        </Stack>
      </Stack>
    </ModalStyled>
  );
};

export default EditActivityReviewModal;
