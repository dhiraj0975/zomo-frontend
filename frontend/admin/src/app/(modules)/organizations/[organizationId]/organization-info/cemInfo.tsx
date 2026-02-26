// Libraries
import Box from '@mui/material/Box';
import Grid from '@mui/material/Grid';
import Typography from '@mui/material/Typography';
import _map from 'lodash/map';

// Common Components
import Input from '@/components/Input';
import DatePicker from '@/components/DatePicker';
import Label from '@/components/Input/label';

// Utils
import { setDatePickerFormat } from '@common/helpers/date';

const CEMInfo = ({ formik }: any) => {
  return (
    <Box>
      <Grid container columnSpacing={2.5}>
        <Grid size={{ xs: 12, sm: 6, md: 6 }}>
          <Input
            formik={formik}
            type='text'
            name='clientNames'
            label='Client Names'
            marginBottom={15}
          />
        </Grid>
        <Grid size={{ xs: 12, sm: 6, md: 6 }}>
          <Input
            formik={formik}
            type='text'
            name='clientEmails'
            label='Client Emails'
            marginBottom={15}
          />
        </Grid>
      </Grid>
      <Grid container columnSpacing={2.5}>
        <Grid size={{ xs: 12, sm: 6, md: 6 }}>
          <Input
            formik={formik}
            type='text'
            name='brokerNames'
            label='Broker Names'
            marginBottom={15}
          />
        </Grid>
        <Grid size={{ xs: 12, sm: 6, md: 6 }}>
          <Input
            formik={formik}
            type='text'
            name='brokerEmails'
            label='Broker Emails'
            marginBottom={15}
          />
        </Grid>
      </Grid>
      <Grid container columnSpacing={2.5}>
        <Grid size={{ xs: 12, sm: 6, md: 6 }}>
          <Input
            formik={formik}
            type='text'
            name='briefProgramDescription'
            label='Brief Program Description'
            marginBottom={15}
          />
        </Grid>
        <Grid size={{ xs: 12, sm: 6, md: 6 }}>
          <Input
            formik={formik}
            type='text'
            name='incentive'
            label='Incentive'
            marginBottom={15}
          />
        </Grid>
      </Grid>
      <Grid container columnSpacing={2.5}>
        <Grid size={{ xs: 12, sm: 6, md: 6 }}>
          <Input
            formik={formik}
            type='text'
            name='programDeadline'
            label='Program Deadline'
            marginBottom={15}
          />
        </Grid>
        <Grid size={{ xs: 12, sm: 6, md: 6 }}>
          <Input
            formik={formik}
            type='text'
            name='spouses'
            label='Spouses'
            marginBottom={15}
          />
        </Grid>
      </Grid>
      <Grid container columnSpacing={2.5}>
        <Grid size={{ xs: 12, sm: 6, md: 6 }}>
          <Label labelName='Language (s)' />
          <Box display='flex' gap={1.5} flexWrap='wrap' marginBottom={2}>
            {_map(formik?.values?.languages, (item: any, index: number) => (
              <Typography
                key={index}
                fontWeight={500}
                color='var(--color-select-box-chip-text)'
                sx={{
                  backgroundColor: 'var(--color-select-box-chip-background)',
                  borderRadius: '6px',
                  padding: '10px',
                  width: 'fit-content',
                }}
              >
                {item?.title}
              </Typography>
            ))}
          </Box>
        </Grid>
        <Grid size={{ xs: 12, sm: 6, md: 6 }}>
          <Input
            formik={formik}
            type='text'
            name='communications'
            label='Communications'
            marginBottom={15}
          />
        </Grid>
      </Grid>
      <Grid container columnSpacing={2.5}>
        <Grid size={{ xs: 12, sm: 6, md: 6 }}>
          <Input
            formik={formik}
            type='text'
            name='censusNotes'
            label='Census Notes'
            marginBottom={15}
          />
        </Grid>
        <Grid size={{ xs: 12, sm: 6, md: 6 }}>
          <Input
            formik={formik}
            type='text'
            name='wellnessMeetingTimeFrequency'
            label='Wellness Meeting (Time, Frequency)'
            marginBottom={15}
          />
        </Grid>
      </Grid>
      <Grid container columnSpacing={2.5}>
        <Grid size={{ xs: 12, sm: 6, md: 6 }}>
          <Input
            formik={formik}
            type='text'
            name='medicalCarrierTpa'
            label='Medical Carrier/Tpa'
            marginBottom={15}
          />
        </Grid>
        <Grid size={{ xs: 12, sm: 6, md: 6 }}>
          <Input
            formik={formik}
            type='text'
            name='fundingLevel'
            label='Funding Level'
            marginBottom={15}
          />
        </Grid>
      </Grid>
      <Grid container columnSpacing={2.5}>
        <Grid size={{ xs: 12, sm: 6, md: 6 }}>
          <Input
            formik={formik}
            type='text'
            name='wellnessFunds'
            label='Wellness Funds'
            marginBottom={15}
          />
        </Grid>
        <Grid size={{ xs: 12, sm: 6, md: 6 }}>
          <Input
            formik={formik}
            type='text'
            name='otherEmployeeBenefitDetails'
            label='Other Employee Benefit Details'
            marginBottom={15}
          />
        </Grid>
      </Grid>
      <Grid container columnSpacing={2.5}>
        <Grid size={{ xs: 12, sm: 6, md: 6 }}>
          <Input
            formik={formik}
            type='text'
            name='fileFeedNotes'
            label='File Feed Notes'
            marginBottom={15}
          />
        </Grid>
        <Grid size={{ xs: 12, sm: 6, md: 6 }}>
          <Input
            formik={formik}
            type='text'
            name='additionalWellnessVendorNotes'
            label='Additional Wellness Vendor Notes'
            marginBottom={15}
          />
        </Grid>
      </Grid>
      <Grid container columnSpacing={2.5}>
        <Grid size={{ xs: 12, sm: 6, md: 6 }}>
          <Input
            formik={formik}
            type='text'
            name='wellnessCommittee'
            label='Wellness Committee'
            marginBottom={15}
          />
        </Grid>
        <Grid size={{ xs: 12, sm: 6, md: 6 }}>
          <Input
            formik={formik}
            type='text'
            name='otherNotes'
            label='Other/Notes'
            marginBottom={15}
          />
        </Grid>
      </Grid>
      <Grid container columnSpacing={2.5}>
        <Grid size={{ xs: 12, sm: 6, md: 6 }}>
          <DatePicker
            formik={formik}
            name='oooFromDate'
            maxDate={setDatePickerFormat(formik?.values?.oooToDate)}
            label='OOO From Date'
            marginBottom={15}
            disablePast
          />
        </Grid>
        <Grid size={{ xs: 12, sm: 6, md: 6 }}>
          <DatePicker
            formik={formik}
            name='oooToDate'
            label='OOO To Date'
            minDate={setDatePickerFormat(formik?.values?.oooFromDate)}
            marginBottom={15}
            disablePast
          />
        </Grid>
      </Grid>
      <Grid container columnSpacing={2.5}>
        <Grid size={{ xs: 12, sm: 6, md: 6 }}>
          <Input
            formik={formik}
            type='text'
            name='oooCoverage'
            label='OOO Coverage'
            marginBottom={15}
          />
        </Grid>
        <Grid size={{ xs: 12, sm: 6, md: 6 }}>
          <Input
            formik={formik}
            type='text'
            name='autoEmailForOoo'
            label='Auto Email For OOO'
            marginBottom={15}
          />
        </Grid>
      </Grid>
    </Box>
  );
};

export default CEMInfo;
