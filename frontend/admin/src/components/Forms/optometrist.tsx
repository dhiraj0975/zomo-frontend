// Libraries
import { useEffect } from 'react';
import Box from '@mui/material/Box';

// Common Components
import Input from '@/components/Input';
import DatePicker from '@/components/DatePicker';

// Utils
import { DATA_MANAGER_FORM_STEP_TYPE } from '@common/constants/form';

const Optometrist = ({ formik, setStepType }: any) => {
  useEffect(() => {
    setStepType(DATA_MANAGER_FORM_STEP_TYPE[5]);
  }, []);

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
      <DatePicker
        formik={formik}
        name='confirmDateOfVisit'
        label='Confirm Date Of Visit'
        marginBottom={15}
        disableFuture
        required
      />
      <Input
        formik={formik}
        type='text'
        name='optometristName'
        value={`${formik?.values?.firstName} ${formik?.values?.lastName}`}
        label='Optometrist Name'
        marginBottom={15}
        disabled
      />
    </Box>
  );
};

export default Optometrist;
