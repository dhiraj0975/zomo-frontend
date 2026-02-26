// Libraries
import Box from '@mui/material/Box';

// Common Components
import CheckBoxGroupButtons from '@/components/CheckBox/groupButtons';

const Campaign = ({ formik }: any) => {
  return (
    <Box>
      <CheckBoxGroupButtons
        list={formik?.values?.campaignSettings}
        onClick={(newList: any) =>
          formik.setFieldValue('campaignSettings', newList)
        }
        marginBottom={2}
      />
      <CheckBoxGroupButtons
        label='Tab Slider'
        list={formik?.values?.campaignTabSlider}
        onClick={(newList: any) =>
          formik.setFieldValue('campaignTabSlider', newList)
        }
      />
    </Box>
  );
};

export default Campaign;
