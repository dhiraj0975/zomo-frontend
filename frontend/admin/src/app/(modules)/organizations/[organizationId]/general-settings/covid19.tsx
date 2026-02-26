// Libraries
import Box from '@mui/material/Box';

// Common Components
import CheckBoxGroupButtons from '@/components/CheckBox/groupButtons';

const Covid19 = ({ formik }: any) => {
  return (
    <Box>
      <CheckBoxGroupButtons
        list={formik?.values?.covid19}
        onClick={(newList: any) => formik.setFieldValue('covid19', newList)}
      />
    </Box>
  );
};

export default Covid19;
