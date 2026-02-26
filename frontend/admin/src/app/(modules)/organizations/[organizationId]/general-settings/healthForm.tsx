// Libraries
import Box from '@mui/material/Box';

// Common Components
import CheckBoxGroupButtons from '@/components/CheckBox/groupButtons';

const HealthForm = ({ formik }: any) => {
  return (
    <Box>
      <CheckBoxGroupButtons
        list={formik?.values?.healthForm}
        onClick={(newList: any) => formik.setFieldValue('healthForm', newList)}
      />
    </Box>
  );
};

export default HealthForm;
