// Libraries
import Box from '@mui/material/Box';
import Typography from '@mui/material/Typography';
import styled from '@emotion/styled';
import _isEmpty from 'lodash/isEmpty';
import _get from 'lodash/get';

// Common Components
import Input from '@/components/Input';
import DatePicker from '@/components/DatePicker';
import SingleButton from '@/components/CheckBox/singleButton';
import RadioGroupButtons from '@/components/RadioButton/groupButtons';

// Utils
import { setDatePickerFormat } from '@common/helpers/date';
import { organizationCheckList } from '@common/mocks/organizations';

const Wrapper = styled(Box)`
  border-radius: 10px;
  border: 1px solid var(--color-common-border);
  margin-bottom: 20px;
`;

const ProgramStructure = ({ formik }: any) => {
  return (
    <Wrapper>
      <Typography
        variant='body1'
        fontSize={16}
        color='var(--color-button-background-alt)'
        borderBottom='1px solid var(--color-common-border)'
        padding={2}
      >
        Program Structure
      </Typography>
      <Box padding={2}>
        <SingleButton
          title='Based on hire date.'
          checked={formik?.values?.programStructure?.basedOnHireDate}
          onClick={() =>
            formik.setFieldValue(
              'programStructure.basedOnHireDate',
              !formik?.values?.programStructure?.basedOnHireDate
            )
          }
          marginBottom={2}
        />
        {formik?.values?.programStructure?.basedOnHireDate && (
          <DatePicker
            formik={formik}
            name='programStructure.hireDate'
            value={formik?.values?.programStructure?.hireDate}
            maxDate={setDatePickerFormat(
              formik?.values?.programStructure?.hireDate
            )}
            label='Enter Hire Date'
            marginBottom={15}
            fieldTouched={
              !_isEmpty(formik?.touched) &&
              _get(formik?.touched?.programStructure, `hireDate`)
            }
            fieldError={
              !_isEmpty(formik?.errors) &&
              _get(formik?.errors?.programStructure, `hireDate`)
            }
            required
          />
        )}
        <SingleButton
          title='Consider results without a first year test value.'
          checked={formik?.values?.programStructure?.yearTest}
          onClick={() => {
            formik.setFieldValue(
              'programStructure.yearTest',
              !formik?.values?.programStructure?.yearTest
            );
            formik.setFieldValue(
              'programStructure.selectRequirements',
              organizationCheckList?.selectRequirements[0]
            );
          }}
          marginBottom={2}
        />
        <RadioGroupButtons
          label='Select Requirements'
          list={
            formik?.values?.programStructure?.yearTest
              ? organizationCheckList?.selectRequirementsCheck
              : organizationCheckList?.selectRequirements
          }
          checked={formik?.values?.programStructure?.selectRequirements}
          onClick={(value: any) =>
            formik.setFieldValue('programStructure.selectRequirements', value)
          }
          marginBottom={2}
        />
        <Input
          formik={formik}
          type='number'
          name='programStructure.requiredBiometric'
          value={formik?.values?.programStructure?.requiredBiometric}
          label='Required Biometric(s)'
        />
      </Box>
    </Wrapper>
  );
};

export default ProgramStructure;
