'use client';

// Libraries
import * as Yup from 'yup';
import { useState, useEffect } from 'react';
import { useFormik } from 'formik';
import { useRouter, useParams } from 'next/navigation';
import Typography from '@mui/material/Typography';
import Box from '@mui/material/Box';
import Grid from '@mui/material/Grid';
import Stack from '@mui/material/Stack';
import moment from 'moment';
import _find from 'lodash/find';
import _size from 'lodash/size';
import _isEmpty from 'lodash/isEmpty';

// Common Components
import Switch from '@/components/Switch';
import Input from '@/components/Input';
import CheckBoxGroupButtons from '@/components/CheckBox/groupButtons';
import SelectBox from '@/components/SelectBox';
import DatePicker from '@/components/DatePicker';
import TimePicker from '@/components/TimePicker';
import RadioGroupButtons from '@/components/RadioButton/groupButtons';
import Button from '@/components/Button';
import FocusError from '@/components/FocusError';
import { Form, StatusSectionStyled } from '@/styles/common';
import LoadingScreen from '@/components/Loader';

// Utils
import { modulesAccess } from '@/utils/allowRoles';
import withRole from '@/utils/withRole';
import {
  BUTTON_TYPE,
  BUTTON_VARIANT_TYPE,
  EMPTY_STRING,
  EMPTY_ARRAY,
  DATE_FORMATE,
  TIME_FORMATE,
  NO_CHANGES_FOUND,
  UNDEFINED,
  NULL,
} from '@common/constants/defaults';
import Meta from '@/utils/meta';
import { quizAssignAdd } from '@/utils/breadcrumbList';
import { useServerToast, useErrorToast } from '@/utils/serverError';
import { quizCheckList } from '@common/mocks/quiz';
import {
  getCheckListValues,
  getMultipleSelectBoxIds,
  setDefaultCheckList,
} from '@common/helpers/defaults';
import {
  setDatePickerFormat,
  passDateFormatInRequest,
  passTimeFormatInRequest,
} from '@common/helpers/date';
import { useBreadcrumb } from '@/utils/useBreadcrumb';
import { getUpdatedFields } from '@common/helpers/defaults';

// Redux
import { useDispatch, useSelector, RootState } from '@/redux/store';
import {
  setOrganizationsList,
  setTimezonesList,
} from '@/redux/slices/commonSlice';
import { setSchedulesListRefetch } from '@/redux/slices/questionsSlice';

// API
import { useApiQueries } from '@/api';
import { endpoints } from '@/api/endpoints';

const AssignQuiz = () => {
  const params = useParams<{ id: string[] }>();
  const scheduleId = params?.id?.[0] ? parseInt(params.id[0]) : NULL;

  const { getListQuery, getOneQuery, addUpdateQuery } = useApiQueries();

  useBreadcrumb('Learning', quizAssignAdd);
  const dispatch = useDispatch();
  const { isLoading, organizationsList, timezonesList, tableFilter } =
    useSelector((state: RootState) => state.commonReducer);

  const router = useRouter();
  const serverErrorToast = useServerToast();
  const successToast = useErrorToast('success');
  const errorToast = useErrorToast('error');

  const [loading, setLoading] = useState(false);
  const [buttonLoading, setButtonLoading] = useState(false);
  const [listingLoading, setListingLoading] = useState<boolean | string>(false);
  const [quizList, setQuizList] = useState(EMPTY_ARRAY);
  const [webinarList, setWebinarList] = useState(EMPTY_ARRAY);
  const [status, setStatus] = useState(true);
  const [initialValues, setInitialValues] = useState<any>({
    quiz: NULL,
    organizations: EMPTY_ARRAY,
    editOrganization: NULL,
    timezone: NULL,
    startDate: NULL,
    startTime: NULL,
    endDate: NULL,
    endTime: NULL,
    checkList: quizCheckList?.scheduleCheckList,
    allowRetakes: quizCheckList?.allowRetakes[1],
    numberOfRetakes: EMPTY_STRING,
    timer: quizCheckList?.timer[1],
    totalQuizTime: NULL,
    passingScore: EMPTY_STRING,
    publishResult: quizCheckList?.publishResult[1],
    isPopup: quizCheckList?.isPopup[0],
    isWebinar: quizCheckList?.isWebinar[0],
    forPreviewVideoLinkMessage: EMPTY_STRING,
    videoLink: NULL,
    previewVideoLink: EMPTY_STRING,
  });

  const getQuizList = async () => {
    setListingLoading('quizList');
    try {
      const response: any = await getListQuery(endpoints?.learning?.quiz?.list);
      if (response?.data?.success) {
        setQuizList(response?.data?.data);
        return setListingLoading(false);
      }
      setListingLoading(false);
      serverErrorToast(response);
    } catch (error) {
      setListingLoading(false);
      return serverErrorToast(error);
    }
  };

  const getWebinarList = async () => {
    setListingLoading('webinarList');
    try {
      const response: any = await getListQuery(
        endpoints?.learning?.webinars?.list
      );
      if (response?.data?.success) {
        setWebinarList(response?.data?.data);
        return setListingLoading(false);
      }
      setListingLoading(false);
      serverErrorToast(response);
    } catch (error) {
      setListingLoading(false);
      return serverErrorToast(error);
    }
  };

  const setDefaultValue = async () => {
    setLoading(true);
    try {
      const response: any = await getOneQuery(
        endpoints?.learning?.scheduling?.getOne,
        {
          id: scheduleId,
        }
      );
      if (response?.data?.success) {
        const newInitialValues = {
          quiz: response?.data?.data?.quiz || NULL,
          editOrganization: response?.data?.data?.company || NULL,
          timezone: response?.data?.data?.timezone || NULL,
          startDate: setDatePickerFormat(response?.data?.data?.start_date),
          startTime: setDatePickerFormat(
            response?.data?.data?.start_time,
            true
          ),
          endDate: setDatePickerFormat(response?.data?.data?.end_date),
          endTime: setDatePickerFormat(response?.data?.data?.end_time, true),
          checkList: setDefaultCheckList(
            formik?.values?.checkList,
            response?.data?.data
          ),
          allowRetakes:
            _find(quizCheckList?.allowRetakes, {
              value: response?.data?.data?.allow_retakes,
            }) || quizCheckList?.allowRetakes[1],
          numberOfRetakes: response?.data?.data?.retakes || EMPTY_STRING,
          timer:
            _find(quizCheckList?.timer, {
              value: response?.data?.data?.time_dependent,
            }) || quizCheckList?.timer[1],
          totalQuizTime: setDatePickerFormat(
            response?.data?.data?.quiz_time,
            true
          ),
          passingScore: response?.data?.data?.passing_score || EMPTY_STRING,
          publishResult:
            _find(quizCheckList?.publishResult, {
              value: response?.data?.data?.publish_result,
            }) || quizCheckList?.publishResult[0],
          isPopup:
            _find(quizCheckList?.isPopup, {
              value: response?.data?.data?.is_popup,
            }) || quizCheckList?.isPopup[0],
          isWebinar:
            _find(quizCheckList?.isWebinar, {
              value: response?.data?.data?.is_webinar,
            }) || quizCheckList?.isWebinar[0],
          forPreviewVideoLinkMessage:
            response?.data?.data?.vmsg || EMPTY_STRING,
          videoLink: response?.data?.data?.webinar_details || NULL,
          previewVideoLink:
            response?.data?.data?.is_webinar !== 1
              ? response?.data?.data?.vlink || EMPTY_STRING
              : EMPTY_STRING,
        };
        setInitialValues(newInitialValues);
        setStatus(response?.data?.data?.status ? true : false);
        return setLoading(false);
      }
      serverErrorToast(response);
    } catch (error) {
      setLoading(false);
      return serverErrorToast(error);
    }
  };

  useEffect(() => {
    if (scheduleId) setDefaultValue();
  }, []);

  const validationSchema = Yup.object().shape({
    quiz: Yup.object().required('Quiz is required.'),
    organizations: Yup.array().when('$condition', (condition, schema) =>
      !scheduleId
        ? schema
            .required('Organization is required.')
            .min(1, 'Please select at least one organization.')
        : schema.notRequired()
    ),
    editOrganization: Yup.object().when('$condition', (condition, schema) =>
      scheduleId
        ? schema.required('Organization is required.')
        : schema.notRequired()
    ),
    timezone: Yup.object().required('Time zone is required.'),
    startDate: Yup.date().required('Start date is required.'),
    endDate: Yup.date().required('End date is required.'),
    startTime: Yup.date().required('Start time is required'),
    endTime: Yup.date().required('End time is required'),
    numberOfRetakes: Yup.string().when('allowRetakes', (condition, schema) =>
      condition[0]?.value === 1
        ? schema.required('Number of retakes is required.')
        : schema.notRequired()
    ),
    totalQuizTime: Yup.object().when('timer', (condition, schema) =>
      condition[0]?.value === 1
        ? schema.required('Total quiz time is required.')
        : schema.notRequired()
    ),
  });

  const formik = useFormik({
    initialValues,
    validationSchema,
    enableReinitialize: scheduleId ? true : false,
    onSubmit: async (values) => {
      const updatedFields = getUpdatedFields(initialValues, values);
      if (_isEmpty(updatedFields)) return errorToast(NO_CHANGES_FOUND);
      setButtonLoading(true);
      try {
        const response: any = await addUpdateQuery(
          scheduleId
            ? endpoints?.learning?.scheduling?.update
            : endpoints?.learning?.scheduling?.create,
          {
            id: scheduleId ? scheduleId : UNDEFINED,
            quiz_id: updatedFields?.quiz?.id,
            organization_id: scheduleId
              ? `${values?.editOrganization?.code}`
              : getMultipleSelectBoxIds(values?.organizations, 'code'),
            timezone: updatedFields?.timezone?.id,
            start_date: passDateFormatInRequest(updatedFields?.startDate),
            end_date: passDateFormatInRequest(updatedFields?.endDate),
            start_time: passTimeFormatInRequest(
              updatedFields?.startTime,
              TIME_FORMATE.HH_MM_SS
            ),
            end_time: passTimeFormatInRequest(
              updatedFields?.endTime,
              TIME_FORMATE.HH_MM_SS
            ),
            allow_retakes: updatedFields?.allowRetakes?.value,
            retakes:
              values?.allowRetakes?.value === 1
                ? updatedFields?.numberOfRetakes
                : UNDEFINED,
            time_dependent: updatedFields?.timer?.value,
            quiz_time:
              values?.timer?.value === 1 && updatedFields?.totalQuizTime
                ? passTimeFormatInRequest(
                    updatedFields.totalQuizTime,
                    TIME_FORMATE.HH_MM_SS
                  )
                : UNDEFINED,
            passing_score: updatedFields?.passingScore,
            publish_result: updatedFields?.publishResult?.value,
            is_popup: updatedFields?.isPopup?.value,
            is_webinar: updatedFields?.isWebinar?.value,
            webinar_id: updatedFields?.videoLink?.id,
            vmsg: updatedFields?.forPreviewVideoLinkMessage,
            vlink: updatedFields?.previewVideoLink,
            status: status ? 1 : 0,
            ...getCheckListValues(values?.checkList),
          },
          scheduleId ? 'put' : UNDEFINED
        );
        if (response?.data?.success) {
          successToast(
            scheduleId
              ? 'Quiz has been updated successfully.'
              : 'Quiz has been created successfully.'
          );
          dispatch(setSchedulesListRefetch(true));
          return router.push(
            `/learning/scheduling${tableFilter?.quizScheduling || EMPTY_STRING}`
          );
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
      <Meta title='Assign Quiz' description='' />
      <Form onSubmit={formik.handleSubmit} noValidate>
        <FocusError formik={formik} />
        <Grid container alignItems='center' spacing={2} marginBottom={2.5}>
          <Grid size={{ xs: 12, sm: 12, md: 4, lg: 4 }}>
            <Typography variant='h2'>
              {scheduleId ? 'Edit' : EMPTY_STRING} Assign Quiz
            </Typography>
          </Grid>
          <Grid
            size={{ xs: 12, sm: 12, md: 8, lg: 8 }}
            gap={1.3}
            sx={StatusSectionStyled}
          >
            {scheduleId && (
              <Stack
                direction='row'
                alignItems='center'
                spacing={1.3}
                className='cursor-pointer'
              >
                <Switch
                  defaultChecked={status}
                  onChange={() => setStatus(!status)}
                />
                <Typography color='var(--color-title)'>Status</Typography>
              </Stack>
            )}
            <Button
              type={BUTTON_TYPE.SUBMIT}
              variant={BUTTON_VARIANT_TYPE.CONTAINED}
              text={scheduleId ? 'Update' : 'Create'}
              backgroundColor='var(--color-button-background-alt)'
              borderColor='var(--color-button-background-alt)'
              loading={buttonLoading}
              width={85}
            />
            <Button
              variant={BUTTON_VARIANT_TYPE.CONTAINED}
              text='Cancel'
              backgroundColor='var(--color-button-background-secondary)'
              textColor='var(--color-button-text-secondary)'
              borderColor='var(--color-button-background-secondary)'
              onClick={() =>
                router.push(
                  `/learning/scheduling${
                    tableFilter?.quizScheduling || EMPTY_STRING
                  }`
                )
              }
              width={85}
            />
          </Grid>
        </Grid>
        <Box maxWidth={{ lg: '90%', xl: '80%' }}>
          <SelectBox
            list={quizList}
            formik={formik}
            name='quiz'
            label='Quiz'
            placeHolder='-Select Quiz-'
            onDropdownOpen={getQuizList}
            optionKey='quiz_name'
            loading={listingLoading === 'quizList'}
            marginBottom={15}
            required
          />
          <SelectBox
            list={organizationsList}
            formik={formik}
            name={scheduleId ? 'editOrganization' : 'organizations'}
            label={scheduleId ? 'Organization' : 'Organizations'}
            onDropdownOpen={() => dispatch(setOrganizationsList(getListQuery))}
            placeHolder={
              scheduleId ? '-Select Organization-' : '-Select Organizations-'
            }
            optionKey='company_name'
            loading={isLoading === 'organizations'}
            marginBottom={15}
            multiple={!scheduleId}
            required
          />
          <SelectBox
            list={timezonesList}
            formik={formik}
            name='timezone'
            label='Timezone'
            placeHolder='-Select Timezone-'
            onDropdownOpen={() => dispatch(setTimezonesList(getListQuery))}
            optionKey='timezone_name'
            loading={isLoading === 'timezones'}
            marginBottom={15}
            required
          />
          <Grid container columnSpacing={2.5}>
            <Grid size={{ xs: 12, sm: 6, md: 6, lg: 3 }}>
              <DatePicker
                formik={formik}
                name='startDate'
                label='Start Date'
                maxDate={setDatePickerFormat(formik?.values?.endDate)}
                marginBottom={15}
                disablePast
                required
              />
            </Grid>
            <Grid size={{ xs: 12, sm: 6, md: 6, lg: 3 }}>
              <TimePicker
                formik={formik}
                name='startTime'
                label='Start Time'
                placeHolder='HH:MM AM'
                marginBottom={15}
                required
              />
            </Grid>
            <Grid size={{ xs: 12, sm: 6, md: 6, lg: 3 }}>
              <DatePicker
                formik={formik}
                name='endDate'
                label='End Date'
                minDate={setDatePickerFormat(formik?.values?.startDate)}
                marginBottom={15}
                disablePast
                required
              />
            </Grid>
            <Grid size={{ xs: 12, sm: 6, md: 6, lg: 3 }}>
              <TimePicker
                formik={formik}
                name='endTime'
                label='End Time'
                placeHolder='HH:MM AM'
                marginBottom={15}
                required
              />
            </Grid>
          </Grid>
          <CheckBoxGroupButtons
            list={formik?.values?.checkList}
            onClick={(newList: any) =>
              formik.setFieldValue('checkList', newList)
            }
            marginBottom={2}
          />
          <RadioGroupButtons
            label='Allow Retakes'
            list={quizCheckList?.allowRetakes}
            checked={formik?.values?.allowRetakes}
            onClick={(value: any) =>
              formik.setFieldValue('allowRetakes', value)
            }
            marginBottom={2}
          />
          {formik?.values?.allowRetakes?.value === 1 && (
            <Input
              formik={formik}
              type='number'
              name='numberOfRetakes'
              label='Number of Retakes'
              minValue={1}
              marginBottom={15}
              required
            />
          )}
          <RadioGroupButtons
            label='Timer?'
            list={quizCheckList?.timer}
            checked={formik?.values?.timer}
            onClick={(value: any) => formik.setFieldValue('timer', value)}
            marginBottom={2}
          />
          {formik?.values?.timer?.value === 1 && (
            <TimePicker
              formik={formik}
              name='totalQuizTime'
              label='Total Quiz Time?'
              format={TIME_FORMATE.HH_MM_SS}
              marginBottom={15}
              timer
              required
            />
          )}
          <Input
            formik={formik}
            type='number'
            name='passingScore'
            label='Passing Score'
            minValue={1}
            maxValue={100}
            marginBottom={15}
          />
          <RadioGroupButtons
            label='Publish Result'
            list={quizCheckList?.publishResult}
            checked={formik?.values?.publishResult}
            onClick={(value: any) =>
              formik.setFieldValue('publishResult', value)
            }
            marginBottom={2}
          />
          <RadioGroupButtons
            label='Is Popup?'
            list={quizCheckList?.isPopup}
            checked={formik?.values?.isPopup}
            onClick={(value: any) => formik.setFieldValue('isPopup', value)}
            marginBottom={2}
          />
          <RadioGroupButtons
            label='Select Video Link Type'
            list={quizCheckList?.isWebinar}
            checked={formik?.values?.isWebinar}
            onClick={(value: any) => formik.setFieldValue('isWebinar', value)}
            marginBottom={2}
          />
          {formik?.values?.isWebinar?.value === 1 ? (
            <SelectBox
              list={webinarList}
              formik={formik}
              name='videoLink'
              label='Video Link'
              placeHolder='-Select Video Link-'
              onDropdownOpen={getWebinarList}
              optionKey='title'
              loading={listingLoading === 'webinarList'}
              marginBottom={15}
            />
          ) : (
            <Input
              formik={formik}
              type='textarea'
              name='previewVideoLink'
              label='Preview Video Link'
              maxRows={5}
              height={150}
              marginBottom={15}
              multiline
            />
          )}
          <Input
            formik={formik}
            type='textarea'
            name='forPreviewVideoLinkMessage'
            label='For Preview Video Link Message'
            maxRows={5}
            height={150}
            multiline
          />
        </Box>
      </Form>
    </Box>
  );
};

export default withRole(
  AssignQuiz,
  modulesAccess?.questions?.quizzes?.scheduling?.assignQuiz
);
