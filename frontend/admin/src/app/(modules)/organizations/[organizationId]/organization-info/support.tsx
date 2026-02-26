// Libraries
import Box from '@mui/material/Box';
import Grid from '@mui/material/Grid';

// Common Components
import Input from '@/components/Input';

const Support = ({ formik }: any) => {
  return (
    <Box>
      <Input
        formik={formik}
        type='text'
        name='programEligibility'
        label='Program Eligibility'
        marginBottom={15}
      />
      <Input
        formik={formik}
        type='text'
        name='supportTeamAuthorizedCreateUserAccounts'
        label='Is Support Team Authorized To Create User Accounts Without Contacting CEM?'
        marginBottom={15}
      />
      <Input
        formik={formik}
        type='text'
        name='hrTeamDepartmentName'
        label='HR Team Department Name'
        marginBottom={15}
      />
      <Input
        formik={formik}
        type='text'
        name='hrTeamDepartmentEmail'
        label='HR Team Department Email'
        marginBottom={15}
      />
      <Input
        formik={formik}
        type='text'
        name='redirectToHrTeamConditions'
        label='Where Can Be Participants Be Redirected To The HR Team?'
        marginBottom={15}
      />
      <Input
        formik={formik}
        type='text'
        name='spouseParticipationRequiredForIncentive'
        label='Are Spouses Required To Participate For Employee To earn Incentive?'
        marginBottom={15}
      />
      <Grid container columnSpacing={2.5}>
        <Grid size={{ xs: 12, sm: 6, md: 6 }}>
          <Input
            formik={formik}
            type='text'
            name='programDeadlineDate'
            label='Program Deadline (Date)'
            marginBottom={15}
          />
        </Grid>
        <Grid size={{ xs: 12, sm: 6, md: 6 }}>
          <Input
            formik={formik}
            type='text'
            name='silentDeadlineDate'
            label='Silent Deadline (Date)'
            marginBottom={15}
          />
        </Grid>
      </Grid>
      <Input
        formik={formik}
        type='text'
        name='acceptedPhysicianForms'
        label='Accepted Physician Forms (ex: EOB, After Visit Summaries, etc)'
        marginBottom={15}
      />
      <Input
        formik={formik}
        type='text'
        name='supportTeamAuthorizedAwardPoints'
        label='Is Support Team Authorized To Award Points Without Contacting CEM?'
        marginBottom={15}
      />
      <Input formik={formik} type='text' name='other' label='Other' />
    </Box>
  );
};

export default Support;
