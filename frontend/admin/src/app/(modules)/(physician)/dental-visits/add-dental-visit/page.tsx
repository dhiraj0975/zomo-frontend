'use client';

// Libraries
import * as Yup from 'yup';
import { useState, useEffect, useRef } from 'react';
import { useFormik } from 'formik';
import { useRouter } from 'next/navigation';
import Typography from '@mui/material/Typography';
import Box from '@mui/material/Box';
import Grid from '@mui/material/Grid';
import moment from 'moment';
import _debounce from 'lodash/debounce';
import _find from 'lodash/find';

// Common Components
import SingleButton from '@/components/CheckBox/singleButton';
import DatePicker from '@/components/DatePicker';

import Input from '@/components/Input';
import FocusError from '@/components/FocusError';
import Button from '@/components/Button';
import { Form, StatusSectionStyled } from '@/styles/common';

// Utils
import { modulesAccess } from '@/utils/allowRoles';
import withRole from '@/utils/withRole';
import {
  BUTTON_TYPE,
  BUTTON_VARIANT_TYPE,
  EMPTY_STRING,
  DATE_FORMATE,
  NULL,
  UNDEFINED,
} from '@common/constants/defaults';
import { DATA_MANAGER_FORM_CHECK_LIST_TEXT } from '@common/constants/form';
import Meta from '@/utils/meta';
import { dentalVisitAllPatientsForm } from '@/utils/breadcrumbList';
import { useServerToast, useErrorToast } from '@/utils/serverError';
import { useBreadcrumb } from '@/utils/useBreadcrumb';
import {
  setDatePickerFormat,
  passDateFormatInRequest,
} from '@common/helpers/date';

// Redux
import { useDispatch } from '@/redux/store';
import { setDentalVisitsListRefetch } from '@/redux/slices/physicianSlice';

// Hook
import useAuth from '@/contexts/useAuth';

// API
import { useApiQueries } from '@/api';

const AddDentalVisit = () => {
  const { user } = useAuth();
  const { getOneQuery, addUpdateQuery } = useApiQueries();
  const dispatch = useDispatch();

  useBreadcrumb('Dental Visits', dentalVisitAllPatientsForm);

  const router = useRouter();
  const serverErrorToast = useServerToast();
  const successToast = useErrorToast('success');

  const [buttonLoading, setButtonLoading] = useState(false);
  const [userCodeVerify, setUserCodeVerify] = useState(false);
  const [enterCheckList, setEnterCheckList] = useState({
    1: false,
    2: false,
  });
  const [
    showConfirmDateOfVisitSecondTime,
    setShowConfirmDateOfVisitSecondTime,
  ] = useState(false);
  const [showDates, setShowDates] = useState({
    startDate: EMPTY_STRING,
    endDate: EMPTY_STRING,
  });
  const [showHealthInformation, setShowHealthInformation] = useState(false);
  const [initialValues] = useState<any>({
    patientMemberID: EMPTY_STRING,
    dentistName: EMPTY_STRING,
    confirmDateOfVisitFirstTime: NULL,
    confirmDateOfVisitSecondTime: NULL,
    startDate: EMPTY_STRING,
    endDate: EMPTY_STRING,
  });

  const delayedQuery = useRef(
    _debounce((code: string) => validUserCodes(code), 1000)
  ).current;

  useEffect(() => {
    if (user) {
      formik.setFieldValue('dentistName', user?.full_name);
    }
  }, []);

  const confirmDateOfVisitFirstTimeMessages =
    userCodeVerify && showConfirmDateOfVisitSecondTime
      ? 'Confirm Date Of Visit First Time'
      : 'Confirm Date Of Visit';

  const validationSchema = Yup.object().shape({
    patientMemberID: Yup.string().test(
      'patient-member-ID',
      'Please enter valid Patient Member ID / User ID.',
      () => {
        return userCodeVerify;
      }
    ),
    confirmDateOfVisitFirstTime: Yup.date().required(
      `${confirmDateOfVisitFirstTimeMessages} is required.`
    ),
    confirmDateOfVisitSecondTime: Yup.date().when(
      '$condition',
      (condition, schema) =>
        userCodeVerify && showConfirmDateOfVisitSecondTime
          ? schema.required('Confirm Date Of Visit Second Time is required.')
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
          '/form/physician-dental-steps',
          {
            user_code: values.patientMemberID,
            visit_date: passDateFormatInRequest(
              values.confirmDateOfVisitFirstTime,
              DATE_FORMATE.MM_DD_YYYY
            ),
            second_visit_date:
              userCodeVerify && showConfirmDateOfVisitSecondTime
                ? passDateFormatInRequest(
                    values.confirmDateOfVisitSecondTime,
                    DATE_FORMATE.MM_DD_YYYY
                  )
                : UNDEFINED,
            confirm: enterCheckList[1] ? 1 : 0,
            is_signed:
              userCodeVerify && showHealthInformation
                ? enterCheckList[2]
                  ? 1
                  : 0
                : UNDEFINED,
          }
        );
        if (response?.data?.success) {
          successToast('Dental visit form data has been saved successfully.');
          dispatch(setDentalVisitsListRefetch(true));
          return router.push('/dental-visits/all-patients');
        }
        setButtonLoading(false);
        serverErrorToast(response);
      } catch (error) {
        setButtonLoading(false);
        return serverErrorToast(error);
      }
    },
  });

  const clearValidation = () => {
    formik.setErrors({}); // Clear all errors
    formik.setTouched({}); // Clear all touched fields
    setEnterCheckList({
      1: false,
      2: false,
    });
  };

  const clearAllStateRelatedToUserCode = () => {
    setUserCodeVerify(false);
    formik.setFieldTouched('patientMemberID', true);
    setShowConfirmDateOfVisitSecondTime(false);
    setShowDates({
      startDate: EMPTY_STRING,
      endDate: EMPTY_STRING,
    });
    setShowHealthInformation(false);
    setEnterCheckList({
      1: false,
      2: false,
    });
  };

  const validUserCodes = async (userCode: string) => {
    clearValidation();
    if (!userCode) return clearAllStateRelatedToUserCode();
    try {
      const response: any = await getOneQuery('/form/login-validUserCode', {
        user_code: userCode,
        form_type: 4,
        type: 4,
      });
      if (response?.data?.data) {
        setUserCodeVerify(true);
        formik.setFieldTouched('patientMemberID', false);
        setShowConfirmDateOfVisitSecondTime(
          response?.data?.data?.dentaltabsetting === 1 ? true : false
        );
        setShowDates({
          startDate: response?.data?.data?.start_date,
          endDate: response?.data?.data?.end_date,
        });
        setShowHealthInformation(
          response?.data?.data?.type === 1 ? false : true
        );
        setEnterCheckList({
          1: true,
          2: response?.data?.data?.type === 1 ? false : true,
        });
        return;
      }
      clearAllStateRelatedToUserCode();
    } catch (error) {
      return clearAllStateRelatedToUserCode();
    }
  };

  const selectCheckBox = _find(enterCheckList, (value) => value === true);

  return (
    <Box>
      <Meta title='Add Dental Visit Form' description='' />
      <Form onSubmit={formik.handleSubmit} noValidate>
        <FocusError formik={formik} />
        <Grid container alignItems='center' spacing={2} marginBottom={2.5}>
          <Grid size={{ xs: 12, sm: 12, md: 4, lg: 4 }}>
            <Typography variant='h2'>Add Dental Visit Form</Typography>
          </Grid>
          <Grid
            size={{ xs: 12, sm: 12, md: 8, lg: 8 }}
            gap={1.3}
            sx={StatusSectionStyled}
          >
            {userCodeVerify && selectCheckBox && (
              <Box>
                <Button
                  type={BUTTON_TYPE.SUBMIT}
                  variant={BUTTON_VARIANT_TYPE.CONTAINED}
                  text='Save'
                  backgroundColor='var(--color-button-background-alt)'
                  borderColor='var(--color-button-background-alt)'
                  loading={buttonLoading}
                  width={85}
                />
              </Box>
            )}
            <Box>
              <Button
                variant={BUTTON_VARIANT_TYPE.CONTAINED}
                text='Cancel'
                backgroundColor='var(--color-button-background-secondary)'
                textColor='var(--color-button-text-secondary)'
                borderColor='var(--color-button-background-secondary)'
                onClick={() => router.push('/dental-visits/all-patients')}
                width={85}
              />
            </Box>
          </Grid>
        </Grid>
        <Box maxWidth={{ lg: '90%', xl: '80%' }}>
          <Input
            formik={formik}
            type='text'
            name='patientMemberID'
            label='Patient/member ID'
            onChange={(value: string) => {
              setUserCodeVerify(false);
              delayedQuery(value);
            }}
            onKeyDown={(event: any) => {
              if (event.key === 'Enter') {
                validUserCodes(formik?.values?.patientMemberID);
                delayedQuery.cancel();
              }
            }}
            marginBottom={15}
            isVerify={userCodeVerify}
            isVerifyIcon
            required
          />
          <Input
            formik={formik}
            type='text'
            name='dentistName'
            label='Dentist Name'
            marginBottom={15}
            disabled
          />
          <Grid container columnSpacing={2.5}>
            <Grid
              size={{
                xs: 12,
                sm:
                  !userCodeVerify || !showConfirmDateOfVisitSecondTime ? 12 : 6,
                md:
                  !userCodeVerify || !showConfirmDateOfVisitSecondTime ? 12 : 6,
              }}
            >
              <DatePicker
                formik={formik}
                name='confirmDateOfVisitFirstTime'
                label={
                  !userCodeVerify || !showConfirmDateOfVisitSecondTime
                    ? 'Confirm Date Of Visit'
                    : 'Confirm Date Of Visit First Time'
                }
                marginBottom={15}
                maxDate={
                  showConfirmDateOfVisitSecondTime
                    ? setDatePickerFormat(
                        formik?.values?.confirmDateOfVisitSecondTime
                      )
                    : NULL
                }
                disableFuture
                required
              />
            </Grid>
            {userCodeVerify && showConfirmDateOfVisitSecondTime && (
              <Grid
                size={{
                  xs: 12,
                  sm: 6,
                  md: 6,
                }}
              >
                <DatePicker
                  formik={formik}
                  name='confirmDateOfVisitSecondTime'
                  label='Confirm Date Of Visit Second Time'
                  marginBottom={15}
                  minDate={setDatePickerFormat(
                    formik?.values?.confirmDateOfVisitFirstTime
                  )}
                  disableFuture
                  required
                />
              </Grid>
            )}
          </Grid>
          {userCodeVerify && (
            <Box>
              <SingleButton
                title={`${DATA_MANAGER_FORM_CHECK_LIST_TEXT[0]} ${
                  showDates?.startDate
                }${showDates?.endDate ? ` and ${showDates.endDate}.` : '.'}`}
                checked={enterCheckList[1]}
                onClick={() =>
                  setEnterCheckList((prev: any) => ({ ...prev, 1: !prev[1] }))
                }
                marginBottom={2}
              />
              {showHealthInformation && (
                <SingleButton
                  title={DATA_MANAGER_FORM_CHECK_LIST_TEXT[1]}
                  checked={enterCheckList[2]}
                  onClick={() =>
                    setEnterCheckList((prev: any) => ({ ...prev, 2: !prev[2] }))
                  }
                  marginBottom={2}
                />
              )}
            </Box>
          )}
        </Box>
      </Form>
    </Box>
  );
};

export default withRole(
  AddDentalVisit,
  modulesAccess?.physician?.dentalVisits?.addDentalVisit,
  [4]
);
