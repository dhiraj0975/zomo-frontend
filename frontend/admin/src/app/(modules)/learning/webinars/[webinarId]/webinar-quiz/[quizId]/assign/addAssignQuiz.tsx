// Libraries
import * as Yup from 'yup';
import { useState } from 'react';
import { useFormik } from 'formik';
import { useRouter } from 'next/navigation';
import Typography from '@mui/material/Typography';
import Box from '@mui/material/Box';
import Grid from '@mui/material/Grid';

// Common Components
import Input from '@/components/Input';
import CheckBoxGroupButtons from '@/components/CheckBox/groupButtons';
import SelectBox from '@/components/SelectBox';
import DatePicker from '@/components/DatePicker';
import TimePicker from '@/components/TimePicker';
import RadioGroupButtons from '@/components/RadioButton/groupButtons';
import Button from '@/components/Button';
import FocusError from '@/components/FocusError';
import { Form, StatusSectionStyled } from '@/styles/common';

// Utils
import {
  BUTTON_TYPE,
  BUTTON_VARIANT_TYPE,
  EMPTY_STRING,
  EMPTY_ARRAY,
  TIME_FORMATE,
  UNDEFINED,
  NULL,
} from '@common/constants/defaults';
import { useServerToast, useErrorToast } from '@/utils/serverError';
import { quizCheckList } from '@common/mocks/quiz';
import {
  getCheckListValues,
  getMultipleSelectBoxIds,
} from '@common/helpers/defaults';
import {
  setDatePickerFormat,
  passDateFormatInRequest,
  passTimeFormatInRequest,
} from '@common/helpers/date';

// Redux
import { useDispatch, useSelector, RootState } from '@/redux/store';
import {
  setOrganizationsList,
  setTimezonesList,
} from '@/redux/slices/commonSlice';

// API
import { useApiQueries } from '@/api';
import { endpoints } from '@/api/endpoints';

const AddAssignQuiz = ({
  webinarId,
  quizId,
  refresh,
}: {
  webinarId: number | null;
  quizId: number | null;
  refresh: () => void;
}) => {
  const { getListQuery, addUpdateQuery } = useApiQueries();

  const dispatch = useDispatch();
  const { isLoading, organizationsList, timezonesList, tableFilter } =
    useSelector((state: RootState) => state.commonReducer);

  const router = useRouter();
  const serverErrorToast = useServerToast();
  const successToast = useErrorToast('success');

  const [buttonLoading, setButtonLoading] = useState(false);
  const [initialValues] = useState<any>({
    organizations: EMPTY_ARRAY,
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
    forPreviewVideoLinkMessage: EMPTY_STRING,
  });

  const validationSchema = Yup.object().shape({
    organizations: Yup.array()
      .required('Organization is required.')
      .min(1, 'Please select at least one organization.'),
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
    onSubmit: async (values) => {
      setButtonLoading(true);
      try {
        const response: any = await addUpdateQuery(
          endpoints?.learning?.scheduling?.create,
          {
            quiz_id: quizId,
            webinar_id: webinarId,
            organization_id: getMultipleSelectBoxIds(
              values?.organizations,
              'code'
            ),
            timezone: values?.timezone?.id,
            start_date: passDateFormatInRequest(values?.startDate),
            end_date: passDateFormatInRequest(values?.endDate),
            start_time: passTimeFormatInRequest(
              values?.startTime,
              TIME_FORMATE.HH_MM_SS
            ),
            end_time: passTimeFormatInRequest(
              values?.endTime,
              TIME_FORMATE.HH_MM_SS
            ),
            allow_retakes: values?.allowRetakes?.value,
            retakes:
              values?.allowRetakes?.value === 1
                ? values?.numberOfRetakes
                : UNDEFINED,
            time_dependent: values?.timer?.value,
            quiz_time:
              values?.timer?.value === 1 && values?.totalQuizTime
                ? passTimeFormatInRequest(
                    values.totalQuizTime,
                    TIME_FORMATE.HH_MM_SS
                  )
                : UNDEFINED,
            passing_score: values?.passingScore,
            publish_result: values?.publishResult?.value,
            is_popup: values?.isPopup?.value,
            is_webinar: 1,
            type: 'assignWebinarQuiz',
            vmsg: values?.forPreviewVideoLinkMessage,
            ...getCheckListValues(values?.checkList),
          }
        );
        if (response?.data?.success) {
          successToast('Webinar quiz has been assigned successfully.');
          formik.resetForm();
          refresh();
          return setButtonLoading(false);
        }
        setButtonLoading(false);
        serverErrorToast(response);
      } catch (error) {
        setButtonLoading(false);
        return serverErrorToast(error);
      }
    },
  });

  return (
    <Form onSubmit={formik.handleSubmit} noValidate>
      <FocusError formik={formik} />
      <Grid container alignItems='center' spacing={2} marginBottom={2.5}>
        <Grid size={{ xs: 12, sm: 12, md: 4, lg: 4 }}>
          <Typography variant='h2'>Assign Quiz</Typography>
        </Grid>
        <Grid
          size={{ xs: 12, sm: 12, md: 8, lg: 8 }}
          gap={1.3}
          sx={StatusSectionStyled}
        >
          <Button
            type={BUTTON_TYPE.SUBMIT}
            variant={BUTTON_VARIANT_TYPE.CONTAINED}
            text='Assign'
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
                `/learning/webinars/${webinarId}/webinar-quiz${
                  tableFilter?.quizList || EMPTY_STRING
                }`
              )
            }
            width={85}
          />
        </Grid>
      </Grid>
      <Box maxWidth={{ lg: '90%', xl: '80%' }}>
        <Grid container columnSpacing={2.5}>
          <Grid size={{ xs: 12, sm: 6, md: 6 }}>
            <SelectBox
              list={organizationsList}
              formik={formik}
              name='organizations'
              label='Organizations'
              onDropdownOpen={() =>
                dispatch(setOrganizationsList(getListQuery))
              }
              placeHolder='-Select Organizations-'
              optionKey='company_name'
              loading={isLoading === 'organizations'}
              marginBottom={15}
              multiple
              required
            />
          </Grid>
          <Grid size={{ xs: 12, sm: 6, md: 6 }}>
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
          </Grid>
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
          <Grid size={{ xs: 12, sm: 12, md: 12 }}>
            <CheckBoxGroupButtons
              list={formik?.values?.checkList}
              onClick={(newList: any) =>
                formik.setFieldValue('checkList', newList)
              }
              marginBottom={2}
            />
          </Grid>
          <Grid size={{ xs: 12, sm: 6, md: 6 }}>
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
          </Grid>
          <Grid size={{ xs: 12, sm: 6, md: 6 }}>
            <RadioGroupButtons
              label='Timer?'
              list={quizCheckList?.timer}
              checked={formik?.values?.timer}
              onClick={(value: any) => formik.setFieldValue('timer', value)}
              marginBottom={2}
            />
            <Grid container columnSpacing={2.5}>
              {formik?.values?.timer?.value === 1 && (
                <Grid size={{ xs: 12, sm: 6, md: 6 }}>
                  <TimePicker
                    formik={formik}
                    name='totalQuizTime'
                    label='Total Quiz Time?'
                    format={TIME_FORMATE.HH_MM_SS}
                    marginBottom={15}
                    timer
                    required
                  />
                </Grid>
              )}
              <Grid
                size={{
                  xs: 12,
                  sm: formik?.values?.timer?.value === 1 ? 6 : 12,
                  md: formik?.values?.timer?.value === 1 ? 6 : 12,
                }}
              >
                <Input
                  formik={formik}
                  type='number'
                  name='passingScore'
                  label='Passing Score'
                  minValue={1}
                  maxValue={100}
                  marginBottom={15}
                />
              </Grid>
            </Grid>
          </Grid>
          <Grid size={{ xs: 12, sm: 6, md: 3 }}>
            <RadioGroupButtons
              label='Publish Result'
              list={quizCheckList?.publishResult}
              checked={formik?.values?.publishResult}
              onClick={(value: any) =>
                formik.setFieldValue('publishResult', value)
              }
              marginBottom={2}
            />
          </Grid>
          <Grid size={{ xs: 12, sm: 6, md: 9 }}>
            <RadioGroupButtons
              label='Is Popup?'
              list={quizCheckList?.isPopup}
              checked={formik?.values?.isPopup}
              onClick={(value: any) => formik.setFieldValue('isPopup', value)}
              marginBottom={2}
            />
          </Grid>
          <Grid size={{ xs: 12, sm: 12, md: 12 }}>
            <Input
              formik={formik}
              type='textarea'
              name='forPreviewVideoLinkMessage'
              label='For Preview Video Link Message'
              maxRows={5}
              height={150}
              multiline
            />
          </Grid>
        </Grid>
      </Box>
    </Form>
  );
};

export default AddAssignQuiz;
