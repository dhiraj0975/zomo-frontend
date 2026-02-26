// Libraries
import { useEffect } from 'react';
import Box from '@mui/material/Box';
import Grid from '@mui/material/Grid';
import styled from '@emotion/styled';
import Typography from '@mui/material/Typography';
import _map from 'lodash/map';

// Common Components
import SingleButton from '@/components/CheckBox/singleButton';
import DatePicker from '@/components/DatePicker';
import InputComponent from '@/components/Forms/inputComponent';

// Utils
import { DATA_MANAGER_FORM_STEP_TYPE } from '@common/constants/form';

const BoxStyled = styled(Box)`
  background-color: var(--color-white);
  padding: 24px;
  border-radius: 6px;
  margin-bottom: 16px;

  &:last-child {
    margin-bottom: 0;
  }
`;

const AgeGender = ({
  formik,
  setStepType,
  ageGenderActivitiesContent,
}: any) => {
  useEffect(() => {
    setStepType(DATA_MANAGER_FORM_STEP_TYPE[2]);
  }, []);

  return (
    <Box>
      <Typography fontSize={18} fontWeight={600} marginBottom={1.25}>
        {ageGenderActivitiesContent?.title}
      </Typography>
      <Typography marginBottom={2}>
        {ageGenderActivitiesContent?.formText}
      </Typography>
      <Box>
        {_map(formik?.values?.ageGenderList, (item: any, index: number) => (
          <BoxStyled key={index}>
            <SingleButton
              title={item?.title}
              checked={item?.isCheck === 1 ? true : false}
              onClick={() =>
                formik.setFieldValue(
                  `ageGenderList[${index}].isCheck`,
                  formik?.values?.ageGenderList[index]?.isCheck === 0 ? 1 : 0
                )
              }
              marginBottom={2}
            />
            <Grid container spacing={2}>
              <Grid size={{ xs: 12, sm: 12, md: 6 }}>
                <DatePicker
                  formik={formik}
                  name={`ageGenderList[${index}].date`}
                  label='Date'
                  value={formik?.values?.ageGenderList[index]?.date}
                  marginBottom={15}
                  disableFuture
                />
              </Grid>
              <Grid size={{ xs: 12, sm: 12, md: 6 }}>
                <InputComponent
                  formik={formik}
                  index={index}
                  name={`ageGenderList[${index}].physicianSignature`}
                  label='Physician Signature'
                  field='physicianSignature'
                />
              </Grid>
            </Grid>
            <InputComponent
              formik={formik}
              index={index}
              name={`ageGenderList[${index}].physicianName`}
              label='Physician Name'
              field='physicianName'
            />
          </BoxStyled>
        ))}
      </Box>
    </Box>
  );
};

export default AgeGender;
