// Libraries
import Box from '@mui/material/Box';
import Typography from '@mui/material/Typography';
import _isEmpty from 'lodash/isEmpty';
import _get from 'lodash/get';

// Common Components
import Input from '@/components/Input';
import DatePicker from '@/components/DatePicker';
import RadioButton from '@/components/RadioButton';
import PageContainer from '@/components/Container/pageContainer';
import ControlledCheckbox from '@/components/CheckBox';

// Utils
import { setDatePickerFormat } from '@common/helpers/date';
import { organizationCheckList } from '@common/mocks/organizations';
import { useTranslation } from '@/contexts/LangContext';

const ProgramStructure = ({ formik }: any) => {
  const { t } = useTranslation();

  return (
    <PageContainer
      moduleTitle='Biometrics'
      pageTitle={'Program Structure'}
      plugin='Biometricresult'
      padding='0'
    >
      <Typography
        variant='body2'
        fontWeight={500}
        color='var(--color-button-background-alt)'
        borderBottom='1px solid var(--input-border-color)'
        padding={2}
      >
        {t('Program Structure')}
      </Typography>
      <Box padding={2} paddingTop={0}>
        <ControlledCheckbox
          formik={formik}
          name='basedOnHireDate'
          label='Based on hire date.'
          tooltip={false}
          sx={{
            marginBottom: 2,
          }}
        />
        {formik?.values?.basedOnHireDate === 1 && (
          <DatePicker
            formik={formik}
            name='programStructure.hireDate'
            value={formik?.values?.programStructure?.hireDate}
            maxDate={setDatePickerFormat(
              formik?.values?.programStructure?.hireDate
            )}
            label='Enter Hire Date'
            mb={16}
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
        <ControlledCheckbox
          formik={formik}
          name='yearTest'
          label='Consider results without a first year test value.'
          tooltip={false}
          sx={{
            marginBottom: 2,
          }}
        />
        <RadioButton
          formik={formik}
          list={
            formik?.values?.yearTest === 1
              ? organizationCheckList?.selectRequirementsCheck
              : organizationCheckList?.selectRequirements
          }
          name='programStructure.selectRequirements'
          label='Select Requirements'
          size={'small'}
          value={formik?.values?.programStructure?.selectRequirements}
          marginBottom={16}
        />
        <Input
          formik={formik}
          type='number'
          name='programStructure.requiredBiometric'
          value={formik?.values?.programStructure?.requiredBiometric}
          label='Required Biometric(s)'
        />
      </Box>
    </PageContainer>
  );
};

export default ProgramStructure;
