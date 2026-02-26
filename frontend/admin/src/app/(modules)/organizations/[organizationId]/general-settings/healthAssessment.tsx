// Libraries
import Box from '@mui/material/Box';

// Common Components
import RadioGroupButtons from '@/components/RadioButton/groupButtons';
import CheckBoxGroupButtons from '@/components/CheckBox/groupButtons';

// Utils
import { organizationCheckList } from '@common/mocks/organizations';

const HealthAssessment = ({ formik }: any) => {
  return (
    <Box>
      <RadioGroupButtons
        label='Health assesment based on'
        infoButtonContent='This setting lets users to show results only if that is partially or completely completed.'
        list={organizationCheckList?.organizationHealthAssessmentBasedOnRadio}
        checked={formik?.values?.baseOn}
        onClick={(newList: any) => formik.setFieldValue('baseOn', newList)}
        marginBottom={2}
      />
      <CheckBoxGroupButtons
        list={formik?.values?.healthAssessment}
        onClick={(newList: any) =>
          formik.setFieldValue('healthAssessment', newList)
        }
      />
    </Box>
  );
};

export default HealthAssessment;
