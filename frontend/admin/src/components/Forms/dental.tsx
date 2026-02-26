// Libraries
import { useEffect } from 'react';
import Box from '@mui/material/Box';
import Grid from '@mui/material/Grid';

// Common Components
import Input from '@/components/Input';
import DatePicker from '@/components/DatePicker';

// Utils
import { NULL } from '@common/constants/defaults';
import { DATA_MANAGER_FORM_STEP_TYPE } from '@common/constants/form';
import { setDatePickerFormat } from '@common/helpers/date';

const Dental = ({ formik, setStepType, dentistVerification }: any) => {
  useEffect(() => {
    setStepType(DATA_MANAGER_FORM_STEP_TYPE[4]);
  }, []);

  const showConfirmDateOfVisitFirstTime =
    dentistVerification?.fieldOne[0]?.disabled;
  const showConfirmDateOfVisitSecondTime =
    dentistVerification?.fieldTwo[0]?.disabled;

  return (
    <Box>
      <Input
        formik={formik}
        type='text'
        name='patientMemberID'
        value={formik?.values?.patientMemberID}
        label='Patient/Member ID'
        marginBottom={15}
        disabled
      />
      <Input
        formik={formik}
        type='text'
        name='dentistName'
        value={`${formik?.values?.firstName} ${formik?.values?.lastName}`}
        label='Dentist Name'
        marginBottom={15}
        disabled
      />
      <Grid container columnSpacing={2.5}>
        {!showConfirmDateOfVisitFirstTime && (
          <Grid
            size={{
              xs: 12,
              sm: !showConfirmDateOfVisitSecondTime ? 6 : 12,
              md: !showConfirmDateOfVisitSecondTime ? 6 : 12,
            }}
          >
            <DatePicker
              formik={formik}
              name='confirmDateOfVisitFirstTime'
              label='Confirm Date Of Visit First Time'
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
        )}
        {!showConfirmDateOfVisitSecondTime && (
          <Grid
            size={{
              xs: 12,
              sm: !showConfirmDateOfVisitFirstTime ? 6 : 12,
              md: !showConfirmDateOfVisitFirstTime ? 6 : 12,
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
    </Box>
  );
};

export default Dental;
