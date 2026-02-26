'use client';

// Libraries
import * as Yup from 'yup';
import { useState, useEffect } from 'react';
import { useFormik } from 'formik';
import { useRouter, usePathname } from 'next/navigation';
import Typography from '@mui/material/Typography';
import Box from '@mui/material/Box';
import Grid from '@mui/material/Grid';
import moment from 'moment';
import _find from 'lodash/find';
import _includes from 'lodash/includes';

// Common Components
import DatePicker from '@/components/DatePicker';
import TimePicker from '@/components/TimePicker';
import RadioGroupButtons from '@/components/RadioButton/groupButtons';
import TextFormatter from '@/components/TextFormatter';
import SelectBox from '@/components/SelectBox';
import Input from '@/components/Input';
import Button from '@/components/Button';
import FocusError from '@/components/FocusError';
import LoadingScreen from '@/components/Loader';
import { Form, StatusSectionStyled } from '@/styles/common';

// Utils
import {
  BUTTON_TYPE,
  BUTTON_VARIANT_TYPE,
  EMPTY_STRING,
  TIME_FORMATE,
  UNDEFINED,
  NULL,
} from '@common/constants/defaults';
import { useServerToast, useErrorToast } from '@/utils/serverError';
import { userCheckList } from '@common/mocks/users';
import {
  setDatePickerFormat,
  passDateFormatInRequest,
  passTimeFormatInRequest,
} from '@common/helpers/date';

// Redux
import { useSelector, RootState, dispatch } from '@/redux/store';
import {
  setTasksListRefetch,
  setNotesListRefetch,
} from '@/redux/slices/administrationSlice';

// API
import { useApiQueries } from '@/api';

const typeOfInteractionList = [
  { id: 1, name: 'Phone' },
  { id: 2, name: 'Video Chat' },
  { id: 3, name: 'In Person' },
  { id: 4, name: 'Email' },
  { id: 5, name: 'Text Message' },
];

const priorityTypeList = [
  { id: 1, name: 'High' },
  { id: 2, name: 'Medium' },
  { id: 3, name: 'Low' },
];

const AddType = ({
  organizationId,
  userId,
  commentId,
  activeTab,
  currentType,
}: any) => {
  const { getOneQuery, addUpdateQuery } = useApiQueries();

  const { tableFilter } = useSelector(
    (state: RootState) => state.commonReducer
  );

  const router = useRouter();
  const pathname = usePathname();
  const serverErrorToast = useServerToast();
  const successToast = useErrorToast('success');

  const isOrgSpecificUsers = pathname.includes('/organizations/');
  const redirectionPath = isOrgSpecificUsers
    ? `/administration/organizations/${organizationId}/users/${userId}/biometric`
    : `/administration/users/${organizationId}/view/${userId}/biometric`;

  const [loading, setLoading] = useState(false);
  const [buttonLoading, setButtonLoading] = useState(false);
  const [initialValues] = useState<any>({
    commentsType: userCheckList?.commentsType[parseInt(activeTab)],
    subject: EMPTY_STRING,
    startDate: NULL,
    startTime: moment(),
    assignTask: EMPTY_STRING,
    dueDate: NULL,
    typeOfInteraction: NULL,
    priority: NULL,
  });

  const setDefaultValue = async () => {
    setLoading(true);
    try {
      const response: any = await getOneQuery('/coach/notes/get-one', {
        id: commentId,
        user_id: userId,
      });
      if (response?.data?.success) {
        formik.setFieldValue(
          'commentsType',
          _find(userCheckList?.commentsType, {
            value: response?.data?.data?.contant_type,
          }) || NULL
        );
        formik.setFieldValue(
          'subject',
          response?.data?.data?.subject || EMPTY_STRING
        );
        formik.setFieldValue(
          'startDate',
          setDatePickerFormat(response?.data?.data?.start_date)
        );
        formik.setFieldValue(
          'startTime',
          moment(response?.data?.data?.start_time, TIME_FORMATE.HH_MM_A)
        );
        if (response?.data?.data?.contant_type === 1) {
          formik.setFieldValue(
            'assignTask',
            response?.data?.data?.assign_task || EMPTY_STRING
          );
        } else {
          formik.setFieldValue(
            'assignTask',
            response?.data?.data?.note || EMPTY_STRING
          );
        }
        formik.setFieldValue(
          'dueDate',
          setDatePickerFormat(response?.data?.data?.due_date)
        );
        formik.setFieldValue(
          'typeOfInteraction',
          _find(typeOfInteractionList, {
            id: response?.data?.data?.interaction_type,
          }) || NULL
        );
        formik.setFieldValue(
          'priority',
          _find(priorityTypeList, { id: response?.data?.data?.priority }) ||
            NULL
        );
        return setLoading(false);
      }
      serverErrorToast(response);
    } catch (error) {
      setLoading(false);
      return serverErrorToast(error);
    }
  };

  useEffect(() => {
    if (commentId) {
      setDefaultValue();
    }
  }, []);

  const redirection = (isRefresh?: boolean) => {
    const commentTypeKey =
      formik?.values?.commentsType?.value === 1 ? 'tasks' : 'notes';
    const commentPath = tableFilter[commentTypeKey] || EMPTY_STRING;
    if (isRefresh) {
      dispatch(
        formik?.values?.commentsType?.value === 1
          ? setTasksListRefetch(true)
          : setNotesListRefetch(true)
      );
    }
    router.push(`${redirectionPath}${commentPath}`);
  };

  const validationSchema = Yup.object().shape({
    subject: Yup.string().required('Subject is required.'),
    startDate: Yup.date().required('Start date is required.'),
    startTime: Yup.date().required('Start time is required.'),
    typeOfInteraction: Yup.object().required(
      'Type of interaction is required.'
    ),
  });

  const formik = useFormik({
    initialValues,
    validationSchema,
    onSubmit: async (values) => {
      setButtonLoading(true);
      try {
        const response: any = await addUpdateQuery(
          commentId ? '/coach/notes/update' : '/coach/notes/create',
          {
            id: commentId ? commentId : UNDEFINED,
            user_id: userId,
            contant_type: values?.commentsType?.value,
            subject: values?.subject,
            start_date: passDateFormatInRequest(values?.startDate),
            start_time: passTimeFormatInRequest(values?.startTime),
            assign_task:
              values?.commentsType?.value === 1
                ? values?.assignTask
                : UNDEFINED,
            note:
              values?.commentsType?.value === 2
                ? values?.assignTask
                : UNDEFINED,
            due_date:
              values?.commentsType?.value === 1
                ? passDateFormatInRequest(values?.dueDate)
                : UNDEFINED,
            interaction_type: values?.typeOfInteraction?.id,
            priority:
              values?.commentsType?.value === 1
                ? values?.priority?.id
                : UNDEFINED,
          },
          commentId ? 'put' : UNDEFINED
        );
        if (response?.data?.success) {
          successToast(
            commentId
              ? `${
                  values?.commentsType?.value === 1 ? 'Task' : 'Note'
                } has been updated successfully.`
              : `${
                  values?.commentsType?.value === 1 ? 'Task' : 'Note'
                } has been created successfully.`
          );
          return redirection(true);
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
      <Form onSubmit={formik.handleSubmit} noValidate>
        <FocusError formik={formik} />
        <Grid container alignItems='center' spacing={2} marginBottom={2.5}>
          <Grid size={{ xs: 12, sm: 12, md: 4, lg: 4 }}>
            <Typography variant='h2'>
              {commentId ? `Edit ${currentType}` : `Add ${currentType}`}
            </Typography>
          </Grid>
          <Grid
            size={{ xs: 12, sm: 12, md: 8, lg: 8 }}
            gap={1.3}
            sx={StatusSectionStyled}
          >
            <Button
              type={BUTTON_TYPE.SUBMIT}
              variant={BUTTON_VARIANT_TYPE.CONTAINED}
              text={commentId ? 'Update' : 'Create'}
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
              onClick={redirection}
              width={85}
            />
          </Grid>
        </Grid>
        <Box maxWidth={{ lg: '90%', xl: '80%' }}>
          {!commentId && (
            <RadioGroupButtons
              label='Select Type'
              list={userCheckList?.commentsType}
              checked={formik?.values?.commentsType}
              onClick={(value: any) =>
                formik.setFieldValue('commentsType', value)
              }
              marginBottom={2}
            />
          )}
          <Input
            formik={formik}
            type='text'
            name='subject'
            label='Subject'
            marginBottom={15}
            required
          />
          <Grid container columnSpacing={2.5}>
            <Grid size={{ xs: 12, sm: 6, md: 6, lg: 6 }}>
              <DatePicker
                formik={formik}
                name='startDate'
                label='Start Date'
                marginBottom={15}
                disablePast
                required
              />
            </Grid>
            <Grid size={{ xs: 12, sm: 6, md: 6, lg: 6 }}>
              <TimePicker
                formik={formik}
                name='startTime'
                label='Start Time'
                placeHolder='HH:MM AM'
                marginBottom={15}
                required
              />
            </Grid>
          </Grid>
          <TextFormatter
            formik={formik}
            name='assignTask'
            label={
              formik?.values?.commentsType?.value === 1 ? 'Assign Task' : 'Note'
            }
            marginBottom={2}
          />
          {formik?.values?.commentsType?.value === 1 && (
            <DatePicker
              formik={formik}
              name='dueDate'
              label='Due Date'
              marginBottom={15}
              disablePast
            />
          )}
          <SelectBox
            list={typeOfInteractionList}
            formik={formik}
            name='typeOfInteraction'
            label='Type Of Interaction'
            placeHolder='-Select Type Of Interaction-'
            optionKey='name'
            marginBottom={formik?.values?.commentsType?.value === 1 ? 15 : 0}
            required
          />
          {formik?.values?.commentsType?.value === 1 && (
            <SelectBox
              list={priorityTypeList}
              formik={formik}
              name='priority'
              label='Priority'
              placeHolder='-Select Priority-'
              optionKey='name'
            />
          )}
        </Box>
      </Form>
    </Box>
  );
};

export default AddType;
