// Libraries
import { useState, useMemo, useEffect } from 'react';
import styled from '@emotion/styled';
import Box from '@mui/material/Box';

// Common Components
import Input from '@/components/Input';

// Utils
import { EMPTY_STRING } from '@common/constants/defaults';

const BoxStyled: any = styled(Box)``;

const InputField = ({ formik, index, name, label, field }: any) => {
  const value = formik?.values?.ageGenderList[index]?.[field];
  const [fieldValue, setFieldValue] = useState(EMPTY_STRING);

  useEffect(() => {
    if (value !== fieldValue) setFieldValue(value);
  }, [value]);

  const handleOnChange = (value: string) => {
    setFieldValue(value);
  };

  const handleOnBlur = () => {
    const newValues = [...formik?.values.ageGenderList];
    newValues[index][field] = fieldValue;
    formik.setFieldValue('ageGenderList', newValues);
  };

  return useMemo(() => {
    return (
      <BoxStyled name={name}>
        <Input
          formik={formik}
          type='text'
          label={label}
          onChange={handleOnChange}
          onKeyDown={(event: any) => {
            if (event.key === 'Enter') {
              handleOnBlur();
            }
          }}
          onBlur={handleOnBlur}
          value={fieldValue}
          backgroundColor='var(--color-white)'
        />
      </BoxStyled>
    );
  }, [formik, index, fieldValue]);
};

export default InputField;
