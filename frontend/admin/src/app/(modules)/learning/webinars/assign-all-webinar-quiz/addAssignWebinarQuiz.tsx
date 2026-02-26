// Libraries
import * as Yup from 'yup';
import { useState, useEffect } from 'react';
import { useFormik } from 'formik';
import { useRouter } from 'next/navigation';
import Typography from '@mui/material/Typography';
import Box from '@mui/material/Box';
import Grid from '@mui/material/Grid';
import styled from '@emotion/styled';
import _map from 'lodash/map';
import _filter from 'lodash/filter';
import _join from 'lodash/join';
import _size from 'lodash/size';

// Common Components
import Input from '@/components/Input';
import SelectBox from '@/components/SelectBox';
import DatePicker from '@/components/DatePicker';
import TimePicker from '@/components/TimePicker';
import CheckBoxGroupButtons from '@/components/CheckBox/groupButtons';
import RadioGroupButtons from '@/components/RadioButton/groupButtons';
import Button from '@/components/Button';
import FocusError from '@/components/FocusError';
import MultipleSelectButtons from '@/components/CheckBox/multipleSelectButtons';
import { Form, StatusSectionStyled } from '@/styles/common';

// Utils
import {
  TIME_FORMATE,
  BUTTON_TYPE,
  BUTTON_VARIANT_TYPE,
  EMPTY_STRING,
  EMPTY_ARRAY,
  UNDEFINED,
  NULL,
} from '@common/constants/defaults';
import { quizCheckList } from '@common/mocks/quiz';
import { useServerToast, useErrorToast } from '@/utils/serverError';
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

const WebinarsList = styled(Box)`
  background-color: var(--color-white);
  border-radius: 10px;

  .list {
    padding: 16px;
  }
`;

const AddAssignWebinarQuiz = ({
  listingLoading,
  webinarQuizList,
  setWebinarQuizList,
  refresh,
}: {
  listingLoading: boolean;
  webinarQuizList: any;
  setWebinarQuizList: (webinars: any) => void;
  refresh: () => void;
}) => {
  const { getListQuery, addUpdateQuery } = useApiQueries();

  const dispatch = useDispatch();
  const { isLoading, organizationsList, timezonesList, tableFilter } =
    useSelector((state: RootState) => state.commonReducer);

  const router = useRouter();
  const serverErrorToast = useServerToast();
  const successToast = useErrorToast('success');
  const errorToast = useErrorToast('error');

  const [buttonLoading, setButtonLoading] = useState(false);
  const [initialValues] = useState<any>({
    searchWebinar: EMPTY_STRING,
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

  const resetCheckboxes = () => {
    const reset: any = _map(webinarQuizList, (group: any) => ({
      ...group,
      isChecked: true,
      items: _map(group?.items, (item: any) => ({
        ...item,
        isChecked: true,
      })),
    }));
    setWebinarQuizList(reset);
  };

  const formik = useFormik({
    initialValues,
    validationSchema,
    onSubmit: async (values) => {
      const webinarQuizIds = _map(
        _filter(webinarQuizList?.[0]?.items, (item: any) => item?.isChecked),
        'id'
      );
      if (_size(webinarQuizIds) === 0)
        return errorToast('Please select at least one webinar.');
      setButtonLoading(true);
      try {
        const response: any = await addUpdateQuery(
          endpoints?.learning?.scheduling?.create,
          {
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
            vmsg: values?.forPreviewVideoLinkMessage,
            quiz_id: !webinarQuizList?.[0]?.isChecked
              ? _join(webinarQuizIds, ',')
              : UNDEFINED,
            status: 1,
            is_webinar: 1,
            type: 'assignAllWebinarQuiz',
            ...getCheckListValues(values?.checkList),
          }
        );
        if (response?.data?.success) {
          successToast(
            'Webinars have been assigned successfully to selected organizations.'
          );
          formik.resetForm();
          resetCheckboxes();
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

  const searchWebinars = (data: any[], search: string) =>
    _map(data, (group) => ({
      ...group,
      items: _filter(group.items, (item: any) =>
        item.title?.toLowerCase().includes(search.toLowerCase())
      ),
    }));

  const filteredWebinarList = searchWebinars(
    webinarQuizList,
    formik?.values?.searchWebinar
  );

  return (
    <Form onSubmit={formik.handleSubmit} noValidate>
      <FocusError formik={formik} />
      <Grid container alignItems='center' spacing={2} marginBottom={2.5}>
        <Grid size={{ xs: 12, sm: 12, md: 4, lg: 4 }}>
          <Typography variant='h2'>Assign All Webinar Quiz</Typography>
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
                `/learning/webinars${tableFilter?.webinars || EMPTY_STRING}`
              )
            }
            width={85}
          />
        </Grid>
      </Grid>
      <Grid container columnSpacing={2.5}>
        <Grid size={{ xs: 12, sm: 6, md: 6 }}>
          <SelectBox
            list={organizationsList}
            formik={formik}
            name='organizations'
            label='Organizations'
            onDropdownOpen={() => dispatch(setOrganizationsList(getListQuery))}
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
            marginBottom={15}
            multiline
          />
        </Grid>
      </Grid>
      <WebinarsList>
        <Typography
          variant='h2'
          fontSize={16}
          padding={2}
          borderBottom='1px solid var(--color-icon-button-hover)'
        >
          Select webinar quiz from below that you want to assign
        </Typography>
        <Box className='list'>
          <Input
            formik={formik}
            type='text'
            name='searchWebinar'
            onChange={(value: string) =>
              formik.setFieldValue('searchWebinar', value)
            }
            placeHolder='Search by name'
            backgroundColor='var(--color-white)'
            marginBottom={16}
            loading={listingLoading}
          />
          <Box className='scroll-list'>
            <MultipleSelectButtons
              data={filteredWebinarList}
              handleChange={(newList: any) => {
                setWebinarQuizList(newList);
              }}
            />
          </Box>
        </Box>
      </WebinarsList>
    </Form>
  );
};

export default AddAssignWebinarQuiz;
