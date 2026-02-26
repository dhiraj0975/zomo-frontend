// Libraries
import { useState, useMemo, useEffect } from 'react';
import styled from '@emotion/styled';
import Box from '@mui/material/Box';

// Common Components
import Input from '@/components/Input';

// Utils
import { EMPTY_STRING } from '@common/constants/defaults';

const BoxStyled: any = styled(Box)``;

const InputField = ({
  formik,
  index,
  name,
  dayIndex,
  fieldTouched,
  fieldError,
  required,
}: any) => {
  const value =
    formik?.values?.olympicsChallengeType[index]?.days[dayIndex]
      ?.numberOfMinute;
  const [fieldValue, setFieldValue] = useState(EMPTY_STRING);

  useEffect(() => {
    if (value !== fieldValue) setFieldValue(value);
  }, [value]);

  const handleOnChange = (value: string) => {
    setFieldValue(value);
    if (value) {
      formik.setFieldTouched(name, false, false);
    } else {
      formik.setFieldTouched(name, true, true);
    }
  };

  const handleOnBlur = () => {
    const newValues: any = [...formik?.values.olympicsChallengeType];
    newValues[index].days[dayIndex].numberOfMinute = fieldValue;
    formik.setFieldValue('olympicsChallengeType', newValues);
  };

  return useMemo(() => {
    return (
      <BoxStyled name={name}>
        <Input
          formik={formik}
          type='number'
          label='Minimum Number Of Minutes'
          onChange={handleOnChange}
          onKeyDown={(event: any) => {
            if (event.key === 'Enter') {
              handleOnBlur();
            }
          }}
          onBlur={handleOnBlur}
          value={fieldValue}
          fieldTouched={fieldTouched}
          fieldError={fieldError}
          required={required}
        />
      </BoxStyled>
    );
  }, [formik, index, fieldValue, fieldTouched, fieldError, required]);
};

export default InputField;
