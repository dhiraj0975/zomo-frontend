// Libraries
import Box from '@mui/material/Box';

// Common Components
import CheckBoxGroupButtons from '@/components/CheckBox/groupButtons';

const Program = ({ formik }: any) => {
  return (
    <Box>
      <CheckBoxGroupButtons
        list={formik?.values?.program}
        onClick={(newList: any) => formik.setFieldValue('program', newList)}
      />
    </Box>
  );
};

export default Program;
