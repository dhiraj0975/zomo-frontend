// Libraries
import Box from '@mui/material/Box';
import Grid from '@mui/material/Grid';

// Common Components
import Input from '@/components/Input';
import SelectBox from '@/components/SelectBox';
import DatePicker from '@/components/DatePicker';

// Utils
import { setDatePickerFormat } from '@common/helpers/date';
import { packageList, billingFrequencyList } from '@common/mocks/organizations';

const Billing = ({ formik }: any) => {
  return (
    <Box>
      <Grid container columnSpacing={2.5}>
        <Grid size={{ xs: 12, sm: 6, md: 4 }}>
          <DatePicker
            formik={formik}
            name='billingStartDate'
            maxDate={setDatePickerFormat(formik?.values?.billingEndDate)}
            label='Billing Start Date'
            marginBottom={15}
            disablePast
            required
          />
        </Grid>
        <Grid size={{ xs: 12, sm: 6, md: 4 }}>
          <DatePicker
            formik={formik}
            name='billingEndDate'
            label='Billing End Date'
            minDate={setDatePickerFormat(formik?.values?.billingStartDate)}
            marginBottom={15}
            disablePast
            required
          />
        </Grid>
        <Grid size={{ xs: 12, sm: 6, md: 4 }}>
          <SelectBox
            list={packageList}
            formik={formik}
            name='package'
            label='Package'
            marginBottom={15}
            required
          />
        </Grid>
      </Grid>
      <Grid container columnSpacing={2.5}>
        <Grid size={{ xs: 12, sm: 6, md: 6 }}>
          <SelectBox
            list={billingFrequencyList}
            formik={formik}
            name='billingFrequency'
            label='Billing Frequency'
            placeHolder='-Select Billing Frequency-'
            marginBottom={15}
            required
          />
        </Grid>
        <Grid size={{ xs: 12, sm: 6, md: 6 }}>
          <Input
            formik={formik}
            type='text'
            name='billingNotes'
            label='Billing Notes'
            marginBottom={15}
            required
          />
        </Grid>
      </Grid>
      <Grid container columnSpacing={2.5}>
        <Grid size={{ xs: 12, sm: 6, md: 6 }}>
          <Input
            formik={formik}
            type='text'
            name='billingEmailAddresses'
            label='Billing Email Addresses'
            marginBottom={15}
            required
          />
        </Grid>
        <Grid size={{ xs: 12, sm: 6, md: 6 }}>
          <Input
            formik={formik}
            type='text'
            name='billingCCEmailAddresses'
            label='Billing CC Email Addresses'
            marginBottom={15}
          />
        </Grid>
      </Grid>
      <Grid container columnSpacing={2.5}>
        <Grid size={{ xs: 12, sm: 6, md: 6 }}>
          <Input
            formik={formik}
            type='text'
            name='additionalExpensesDescriptionDetails'
            label='Additional Expenses Description Details'
            marginBottom={15}
          />
        </Grid>
        <Grid size={{ xs: 12, sm: 6, md: 6 }}>
          <DatePicker
            formik={formik}
            name='additionalExpensesDescriptionDate'
            label='Additional Expenses Description Date'
            marginBottom={15}
            disablePast
          />
        </Grid>
      </Grid>
    </Box>
  );
};

export default Billing;
