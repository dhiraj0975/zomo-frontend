// Libraries
import Box from '@mui/material/Box';

// Common Components
import TextFormatter from '@/components/TextFormatter';
import RadioGroupButtons from '@/components/RadioButton/groupButtons';
import CheckBoxGroupButtons from '@/components/CheckBox/groupButtons';

// Utils
import { organizationCheckList } from '@common/mocks/organizations';

const Spouse = ({ formik }: any) => {
  return (
    <Box>
      <RadioGroupButtons
        label='Select the term(s) used by your organization:'
        list={organizationCheckList?.spouseRadio}
        checked={formik?.values?.organization}
        onClick={(value: any) => formik.setFieldValue('organization', value)}
        marginBottom={2}
      />
      <CheckBoxGroupButtons
        list={formik?.values?.spouse}
        onClick={(newList: any) => formik.setFieldValue('spouse', newList)}
        marginBottom={2}
      />
      <TextFormatter
        formik={formik}
        name='agreementText'
        label='Spouse Authorization popup'
        infoButtonContent='Configure the authorization popup content that will be displayed to the spouse, containing the necessary authorization text.'
      />
    </Box>
  );
};

export default Spouse;
