// Libraries
import * as Yup from 'yup';
import { useState, useEffect } from 'react';
import { useFormik } from 'formik';
import { useParams } from 'next/navigation';
import Typography from '@mui/material/Typography';
import Box from '@mui/material/Box';
import Grid from '@mui/material/Grid';
import moment from 'moment';
import _isEmpty from 'lodash/isEmpty';
import _size from 'lodash/size';
import _find from 'lodash/find';

// Common Components
import DatePicker from '@/components/DatePicker';
import SelectBox from '@/components/SelectBox';
import Button from '@/components/Button';
import File from '@/components/Input/file';
import { Form, StatusSectionStyled } from '@/styles/common';
import LoadingScreen from '@/components/Loader';

// Utils
import {
  BUTTON_TYPE,
  BUTTON_VARIANT_TYPE,
  EMPTY_STRING,
  SUPPORTED_IMAGE_EXTENSIONS,
  EMPTY_ARRAY,
  NULL,
} from '@common/constants/defaults';
import Meta from '@/utils/meta';
import { useServerToast, useErrorToast } from '@/utils/serverError';
import {
  setDatePickerFormat,
  passDateFormatInRequest,
} from '@common/helpers/date';

// API
import { useApiQueries } from '@/api';

const EditForm = ({ onBack }: { onBack: () => void }) => {
  const params = useParams<{
    userId: string;
  }>();
  const userId = params?.userId ? parseInt(params?.userId) : NULL;

  const { getOneQuery, getListQuery, addUpdateQuery } = useApiQueries();

  const serverErrorToast = useServerToast();
  const successToast = useErrorToast('success');
  const errorToast = useErrorToast('error');

  const [loading, setLoading] = useState(false);
  const [listLoading, setListLoading] = useState<boolean | string>(false);
  const [formList, setFormList] = useState<any>(EMPTY_ARRAY);
  const [activitiesList, setActivitiesList] = useState<any>(EMPTY_ARRAY);
  const [buttonLoading, setButtonLoading] = useState(false);
  const [initialValues, setInitialValues] = useState<any>({
    organizationId: NULL,
    showDate: false,
    showAttachment: false,
    selectForm: NULL,
    selectActivity: NULL,
    activityDate: moment(),
    attachment: NULL,
  });

  const resetSingleSelectBoxValue = async (
    setter: React.Dispatch<any>,
    formikField: string
  ) => {
    await Promise.resolve(setter(EMPTY_ARRAY));
    await formik.setFieldValue(formikField, NULL);
  };

  const getFormList = async (orgId: number) => {
    setListLoading('forms');
    try {
      const response: any = await getListQuery(
        '/activitytracker/create-forms/form-list',
        {
          org_id: orgId,
        }
      );
      if (response?.data?.success) {
        setFormList(response?.data?.data);
        return setListLoading(false);
      }
      setListLoading(false);
      serverErrorToast(response);
    } catch (error) {
      setListLoading(false);
      return serverErrorToast(error);
    }
  };

  const getActivitiesList = async (activityId: string) => {
    setListLoading('activities');
    try {
      const response: any = await getListQuery('/activity/list', {
        id: activityId,
      });
      if (response?.data?.success) {
        setActivitiesList(response?.data?.data);
        return setListLoading(false);
      }
      setListLoading(false);
      serverErrorToast(response);
    } catch (error) {
      setListLoading(false);
      return serverErrorToast(error);
    }
  };

  const setDefaultValue = async () => {
    setLoading(true);
    try {
      const response: any = await getOneQuery(
        '/activitytracker/submit-forms/get-one',
        {
          id: userId,
        }
      );
      if (response?.data?.success) {
        const newInitialValues = {
          organizationId: response?.data?.data?.org_id,
          showDate:
            response?.data?.data?.createForm?.activity_date === 1
              ? true
              : false,
          showAttachment:
            response?.data?.data?.createForm?.attachments === 1 ? true : false,
          selectForm: response?.data?.data?.createForm || NULL,
          selectActivity: response?.data?.data?.activity || NULL,
          activityDate: setDatePickerFormat(
            response?.data?.data?.activity_date
          ),
          attachment: response?.data?.data?.attachments
            ? {
                file: NULL,
                uploadedFileView: `${
                  response?.data?.data?.attachments
                }?${Date.now()}`,
              }
            : NULL,
        };
        setInitialValues(newInitialValues);
        setLoading(false);
        return;
      }
      serverErrorToast(response);
    } catch (error) {
      setLoading(false);
      return serverErrorToast(error);
    }
  };

  useEffect(() => {
    if (!userId) {
      setLoading(true);
      return errorToast('User id is required.');
    }
    setDefaultValue();
  }, []);

  const validationSchema = Yup.object().shape({
    selectForm: Yup.object().required('Select form is required.'),
    selectActivity: Yup.object().required('Select activity is required.'),
    activityDate: Yup.date().when('showDate', (condition, schema) =>
      condition[0]
        ? schema.required('Activity date is required.')
        : schema.notRequired()
    ),
    attachment: Yup.object().when('showAttachment', (condition, schema) =>
      condition[0]
        ? schema.required('Attachment is required.')
        : schema.notRequired()
    ),
  });

  const formik = useFormik({
    initialValues,
    validationSchema,
    enableReinitialize: userId ? true : false,
    onSubmit: async (values) => {
      setButtonLoading(true);
      let data: any = new FormData();
      data.append('id', userId);
      data.append('form_id', values?.selectForm?.id || EMPTY_STRING);
      data.append('activity_id', values?.selectActivity?.id || EMPTY_STRING);
      data.append(
        'activity_date',
        passDateFormatInRequest(values?.activityDate)
      );
      if (values?.attachment?.file)
        data.append('attachments', values?.attachment?.file);
      try {
        const response: any = await addUpdateQuery(
          '/activitytracker/submit-forms/update',
          data,
          'put'
        );
        if (response?.data?.success) {
          successToast('Form has been updated successfully.');
          return onBack();
        }
        setButtonLoading(false);
        serverErrorToast(response);
      } catch (error) {
        setButtonLoading(false);
        return serverErrorToast(error);
      }
    },
  });

  if (loading) return <LoadingScreen />;

  return (
    <Box>
      <Meta title='Edit Form' description='' />
      <Form onSubmit={formik.handleSubmit} noValidate>
        <Grid container alignItems='center' spacing={2} marginBottom={2.5}>
          <Grid size={{ xs: 12, sm: 12, md: 4, lg: 4 }}>
            <Typography variant='h2'>Edit Form</Typography>
          </Grid>
          <Grid
            size={{ xs: 12, sm: 12, md: 8, lg: 8 }}
            gap={1.3}
            sx={StatusSectionStyled}
          >
            <Box>
              <Button
                type={BUTTON_TYPE.SUBMIT}
                variant={BUTTON_VARIANT_TYPE.CONTAINED}
                text='Update'
                backgroundColor='var(--color-button-background-alt)'
                borderColor='var(--color-button-background-alt)'
                loading={buttonLoading}
                width={85}
              />
            </Box>
            <Box>
              <Button
                variant={BUTTON_VARIANT_TYPE.CONTAINED}
                text='Cancel'
                backgroundColor='var(--color-button-background-secondary)'
                textColor='var(--color-button-text-secondary)'
                borderColor='var(--color-button-background-secondary)'
                onClick={onBack}
                width={85}
              />
            </Box>
          </Grid>
        </Grid>
        <Box maxWidth={{ lg: '90%', xl: '80%' }}>
          <SelectBox
            list={formList}
            formik={formik}
            name='selectForm'
            label='Select Form'
            placeHolder='-Select Form-'
            onDropdownOpen={() => getFormList(formik?.values?.organizationId)}
            onChange={() =>
              resetSingleSelectBoxValue(setActivitiesList, 'selectActivity')
            }
            optionKey='title'
            loading={listLoading === 'forms'}
            marginBottom={15}
            required
          />
          <SelectBox
            list={activitiesList}
            formik={formik}
            name='selectActivity'
            label='Select Activity'
            placeHolder='-Select Activity-'
            onDropdownOpen={() =>
              formik?.values?.selectForm?.activity_id &&
              getActivitiesList(formik?.values?.selectForm?.activity_id)
            }
            optionKey='activity_name'
            loading={listLoading === 'activities'}
            marginBottom={15}
            required
          />
          {formik?.values?.showDate && (
            <DatePicker
              formik={formik}
              name='activityDate'
              label='Activity Date'
              marginBottom={15}
              disableFuture
              required
            />
          )}
          {formik?.values?.showAttachment && (
            <File
              formik={formik}
              name='attachment'
              label='Attachment'
              acceptFile={SUPPORTED_IMAGE_EXTENSIONS}
              message='(Type : JPG, PNG, or JPEG only)'
              fileSize={2}
              marginBottom={15}
              required
            />
          )}
        </Box>
      </Form>
    </Box>
  );
};

export default EditForm;
