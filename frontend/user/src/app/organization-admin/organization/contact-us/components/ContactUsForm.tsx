import Input from '@/components/Input';
import useMediaQuery from '@mui/material/useMediaQuery';
import Box from '@mui/material/Box';
import Stack from '@mui/material/Stack';
import { Fragment, useEffect, useState } from 'react';
import Button from '@/components/Button';
import {
  BUTTON_TYPE,
  DAYS_TYPE,
  EMPTY_STRING,
  NULL,
  SCREEN_SOLUTION,
  TIME_FORMATE,
  UNDEFINED,
  validContactNumber,
} from '@common/constants/defaults';
import Typography from '@mui/material/Typography';
import { useFormik } from 'formik';
import { useSearchParams } from 'next/navigation';
import { useRouter } from 'next/navigation';
import { ORG_ROUTE } from '@/utils/routeConstant';
import TextFormatter from '@/components/TextFormatter';
import * as yup from 'yup';
import useAuth from '@/contexts/useAuth';
import {
  addUpdateContactSupport,
  getContactSupportData,
  getOneContactSupport,
} from '@/redux/actions/oragnizationActions/organization';
import { useErrorToast, useServerToast } from '@/utils/serverError';
import { RootState, useDispatch, useSelector } from '@/redux/store';
import _isEmpty from 'lodash/isEmpty';
import _find from 'lodash/find';
import SelectBox from '@/components/SelectBox';
import TimePicker from '@/components/TimePicker';
import Grid from '@mui/material/Grid';
import { useTranslation } from '@/contexts/LangContext';
import { getUpdatedFields } from '@common/helpers/defaults';
import { checkKeyExitOrNot } from '@common/helpers/date';
import { setTimeZonesList } from '@/redux/slices/commonSlice';
import _size from 'lodash/size';
import moment from 'moment';
import FocusError from '@/components/FocusError';
import ContactUsList from './ContactUsList';
import { useApiQueries } from '@/api';

const ContactUsForm = () => {
  const { addUpdateQuery, getListQuery, getOneQuery } = useApiQueries();
  const { t } = useTranslation();
  const isMobile = useMediaQuery(SCREEN_SOLUTION.MOBILE);
  const router = useRouter();
  const searchParams = useSearchParams();
  const editId = Number(searchParams.get('editId'));
  const { user } = useAuth();
  const serverErrorToast = useServerToast();
  const successToast = useErrorToast('success');
  const dispatch = useDispatch();
  const { isLoading, timeZonesList } = useSelector(
    (state: RootState) => state.commonSlice
  );
  const [initialValues, setInitialValues] = useState<any>({
    title: EMPTY_STRING,
    contactPerson: EMPTY_STRING,
    phoneNumber: EMPTY_STRING,
    email: EMPTY_STRING,
    start_day: NULL,
    end_day: NULL,
    start_time: NULL,
    end_time: NULL,
    timezone: NULL,
    hours_of_operation: EMPTY_STRING,
    message: EMPTY_STRING,
    atLeastOneFilled: EMPTY_STRING,
  });
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    if (_size(timeZonesList) === 0) dispatch(setTimeZonesList(getListQuery));
  }, []);

  const supportValidationSchema = yup.object().shape({
    title: yup.string(),
    contactPerson: yup.string(),
    phoneNumber: yup
      .string()
      .matches(validContactNumber, 'Invalid Phone Number')
      .min(10, 'invalid Phone Number'),
    email: yup.string().email('Invalid Email'),
    message: yup.string(),
    atLeastOneFilled: yup
      .mixed() // This will be used to validate at least one of the other fields
      .test(
        'atLeastOne',
        'At least one of Title, Contact Person, Phone Number, or Email must be filled.',
        function () {
          const { title, contactPerson, phoneNumber, email } = this.parent;
          return (
            title?.trim() ||
            contactPerson?.trim() ||
            phoneNumber?.trim() ||
            email?.trim()
          );
        }
      ),
  });

  const formik = useFormik({
    initialValues,
    enableReinitialize: true,
    onSubmit: (values) => {
      if (loading) return;
      handleContactSubmit(values);
    },
    validationSchema: supportValidationSchema,
  });

  const resetForm = () => {
    if (!editId) {
      return formik.resetForm();
    } else {
      return setInitialValues({
        title: EMPTY_STRING,
        contactPerson: EMPTY_STRING,
        phoneNumber: EMPTY_STRING,
        email: EMPTY_STRING,
        start_day: NULL,
        end_day: NULL,
        start_time: NULL,
        end_time: NULL,
        timezone: NULL,
        hours_of_operation: EMPTY_STRING,
        message: EMPTY_STRING,
        atLeastOneFilled: EMPTY_STRING,
      });
    }
  };

  const handleContactSubmit = async (values: any) => {
    formik.setFieldTouched('atLeastOneFilled', true);
    const updatedField = getUpdatedFields(initialValues, values);
    setLoading(true);
    const payload = {
      id: editId || UNDEFINED,
      org_id: user.org_id,
      title: updatedField?.title,
      cname: updatedField?.contactPerson,
      email: updatedField?.email,
      ph_number: updatedField?.phoneNumber,
      start_day: checkKeyExitOrNot('start_day', updatedField, 'select', 'id'),
      end_day: checkKeyExitOrNot('end_day', updatedField, 'select', 'id'),
      start_time: checkKeyExitOrNot('start_time', updatedField, 'time'),
      end_time: checkKeyExitOrNot('end_time', updatedField, 'time'),
      timezone: checkKeyExitOrNot('timezone', updatedField, 'select'),
      message: updatedField?.message,
    };

    const res = await addUpdateContactSupport(addUpdateQuery, payload, editId);

    if (res?.success) {
      successToast(res?.message);
      resetForm();
      dispatch(getContactSupportData(getListQuery, { org_id: user.org_id }));
      router.replace(ORG_ROUTE.CONTACT_US);
    } else {
      serverErrorToast(res);
    }
    setLoading(false);
  };

  useEffect(() => {
    if (editId && _size(timeZonesList) > 0) {
      editableData();
    }
    if (!editId) {
      setInitialValues({
        title: EMPTY_STRING,
        contactPerson: EMPTY_STRING,
        phoneNumber: EMPTY_STRING,
        email: EMPTY_STRING,
        start_day: NULL,
        end_day: NULL,
        start_time: NULL,
        end_time: NULL,
        timezone: NULL,
        hours_of_operation: EMPTY_STRING,
        message: EMPTY_STRING,
        atLeastOneFilled: EMPTY_STRING,
      });
    }
  }, [editId, timeZonesList]);

  const editableData = async () => {
    const res = await getOneContactSupport(getOneQuery, {
      id: editId,
      org_id: user?.org_id,
    });

    if (res?.success) {
      const data = res?.data;
      setInitialValues({
        title: data.title || EMPTY_STRING,
        contactPerson: data.cname || EMPTY_STRING,
        phoneNumber: data.ph_number || EMPTY_STRING,
        email: data.email || EMPTY_STRING,
        start_day: _find(DAYS_TYPE, { id: data?.start_day }) || NULL,
        end_day: _find(DAYS_TYPE, { id: data?.end_day }) || NULL,
        start_time: data.start_time
          ? moment(data.start_time, TIME_FORMATE.HH_MM_SS)
          : NULL,
        end_time: data.end_time
          ? moment(data.end_time, TIME_FORMATE.HH_MM_SS)
          : NULL,
        timezone: _find(timeZonesList, { id: data.timezone }) || NULL,
        hours_of_operation: data.operation,
        message: data.message || EMPTY_STRING,
      });
    } else {
      serverErrorToast(res);
    }
  };

  return (
    <Fragment>
      <Stack
        component={'form'}
        onSubmit={formik.handleSubmit}
        direction={'column'}
        gap={'16px'}
      >
        <FocusError formik={formik} />
        <Box
          display='flex'
          flexDirection={isMobile ? 'column' : 'row'}
          gap={'16px'}
        >
          <Input formik={formik} name='title' label='Title' />
          <Input formik={formik} name='contactPerson' label='Contact Person' />
        </Box>
        <Box
          display='flex'
          flexDirection={isMobile ? 'column' : 'row'}
          gap={'16px'}
        >
          <Input formik={formik} name='phoneNumber' label='Phone Number' />
          <Input formik={formik} name='email' label='Email' />
        </Box>
        <Stack gap={'16px'}>
          <Typography color={'var(--placeholder-text-color)'}>
            {t('Hours of Operation')}
          </Typography>
          <Grid container spacing={'16px'}>
            <Grid size={{ xs: 12, sm: 6, md: 2.4 }}>
              <SelectBox
                list={DAYS_TYPE}
                formik={formik}
                name={'start_day'}
                label={'Start Day'}
                optionKey='title'
                mb={'0'}
              />
            </Grid>
            <Grid size={{ xs: 12, sm: 6, md: 2.4 }}>
              <SelectBox
                list={DAYS_TYPE}
                formik={formik}
                name={'end_day'}
                label={'End Day'}
                optionKey='title'
                mb={'0'}
              />
            </Grid>
            <Grid size={{ xs: 12, sm: 6, md: 2.4 }}>
              <TimePicker
                formik={formik}
                name='start_time'
                label='Start Time'
              />
            </Grid>
            <Grid size={{ xs: 12, sm: 6, md: 2.4 }}>
              <TimePicker formik={formik} name='end_time' label='End Time' />
            </Grid>
            <Grid size={{ xs: 12, sm: 6, md: 2.4 }}>
              <SelectBox
                list={timeZonesList}
                formik={formik}
                name='timezone'
                label='Timezone'
                placeHolder='Select Timezone'
                optionKey='alias'
                loading={isLoading}
                mb={'0'}
              />
            </Grid>
          </Grid>
        </Stack>
        <TextFormatter
          formik={formik}
          name={`message`}
          value={formik?.values?.message}
          placeholder='Message'
        />

        {(formik?.touched?.atLeastOneFilled ||
          formik?.touched?.title ||
          formik?.touched?.contactPerson ||
          formik?.touched?.phoneNumber ||
          formik?.touched?.email) &&
          formik?.errors.atLeastOneFilled && (
            <Typography variant='caption' color='var(--error-text-color)'>
              {typeof formik?.errors?.['atLeastOneFilled'] === 'string' &&
                formik?.errors?.['atLeastOneFilled']}
            </Typography>
          )}
        <Stack direction={'row'} mt={'8px'} gap={'14px'} flexWrap={'wrap'}>
          <Button
            type={BUTTON_TYPE.SUBMIT}
            loading={loading}
            text='Save Changes'
            formik={formik}
            effect='progress'
            width={119}
            mr={10}
          />
          <Button
            className='outline-primary'
            text={'Cancel'}
            onClick={() => {
              resetForm();
              router.replace(ORG_ROUTE.CONTACT_US);
              setLoading(false);
            }}
          />
        </Stack>
      </Stack>
      <ContactUsList formik={formik} />
    </Fragment>
  );
};

export default ContactUsForm;
