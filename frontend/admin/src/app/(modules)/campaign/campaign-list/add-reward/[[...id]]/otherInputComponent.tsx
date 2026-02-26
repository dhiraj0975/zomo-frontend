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
  type,
  index,
  name,
  placeHolder,
  fieldKey,
  label,
  fieldTouched,
  fieldError,
  required,
  maxLength,
  width,
}: any) => {
  const value = formik?.values?.others[index][fieldKey];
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
    const newValues = [...formik?.values.others];
    newValues[index][fieldKey] = fieldValue;
    formik.setFieldValue('others', newValues);
  };

  return useMemo(() => {
    return (
      <BoxStyled name={name}>
        <Input
          formik={formik}
          type={type}
          label={label}
          placeHolder={placeHolder}
          onKeyDown={(event: any) => {
            if (event.key === 'Enter') {
              handleOnBlur();
            }
          }}
          onChange={handleOnChange}
          onBlur={handleOnBlur}
          value={fieldValue}
          maxLength={maxLength}
          fieldTouched={fieldTouched}
          fieldError={fieldError}
          width={width}
          required={required}
          backgroundColor='var(--color-transparent)'
          hideErrorMessage
        />
      </BoxStyled>
    );
  }, [formik, index, fieldValue, fieldTouched, fieldError, required]);
};

export default InputField;
