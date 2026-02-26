// Libraries
import Box from '@mui/material/Box';

// Common Components
import RadioGroupButtons from '@/components/RadioButton/groupButtons';
import CheckBoxGroupButtons from '@/components/CheckBox/groupButtons';
import Input from '@/components/Input';

// Utils
import { organizationCheckList } from '@common/mocks/organizations';

const RegistrationOption = ({ formik }: any) => {
  return (
    <Box>
      <RadioGroupButtons
        label='Select registration options for username'
        list={organizationCheckList?.registrationOptionRadio}
        checked={formik?.values?.registration}
        onClick={(value: any) => formik.setFieldValue('registration', value)}
        marginBottom={2}
      />
      <RadioGroupButtons
        label='Select from the option below'
        list={organizationCheckList?.registrationOptionBelowRadio}
        checked={formik?.values?.optionBelow}
        onClick={(value: any) => formik.setFieldValue('optionBelow', value)}
        marginBottom={2}
      />
      <CheckBoxGroupButtons
        list={formik?.values?.registrationOption}
        onClick={(newList: any) =>
          formik.setFieldValue('registrationOption', newList)
        }
        marginBottom={2}
      />
      <Input
        formik={formik}
        type='number'
        name='dataLimit'
        label='Data Limit'
        showEndIcon='MB'
        infoButtonContent='This specifies the data usage limit for the organization, including all documents stored.'
        maxLength={5}
      />
    </Box>
  );
};

export default RegistrationOption;
