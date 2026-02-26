// Libraries
import Box from '@mui/material/Box';

// Common Components
import Input from '@/components/Input';

const IdStep = ({ formik }: any) => {
  return (
    <Box>
      <Input
        formik={formik}
        type='text'
        name='patientMemberID'
        label='Patient/member ID'
        marginBottom={15}
        required
      />
      <Input
        formik={formik}
        type='text'
        name='formID'
        label='Form ID'
        marginBottom={15}
        required
      />
      <Input
        formik={formik}
        type='text'
        name='firstName'
        label='First Name'
        marginBottom={15}
        disabled
      />
      <Input
        formik={formik}
        type='text'
        name='lastName'
        label='Last Name'
        marginBottom={15}
        disabled
      />
      <Input
        formik={formik}
        type='text'
        name='signature'
        label='Signature'
        marginBottom={15}
      />
    </Box>
  );
};

export default IdStep;
