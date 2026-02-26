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
  className,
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
  maxRows,
  width,
  minWidth,
  height,
  multiline,
  minValue,
  marginBottom,
}: any) => {
  const value = formik?.values?.activities[index][fieldKey];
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
    const newValues = [...formik?.values.activities];
    newValues[index][fieldKey] = fieldValue;
    formik.setFieldValue('activities', newValues);
  };

  return useMemo(() => {
    return (
      <BoxStyled className={className} name={name} width={'100%'}>
        <Input
          formik={formik}
          type={type || 'text'}
          label={label}
          placeHolder={placeHolder}
          onChange={handleOnChange}
          onKeyDown={(event: any) => {
            if (event.key === 'Enter') {
              handleOnBlur();
            }
          }}
          onBlur={handleOnBlur}
          value={fieldValue}
          maxLength={maxLength}
          marginBottom={marginBottom}
          fieldTouched={fieldTouched}
          fieldError={fieldError}
          required={required}
          width={width}
          minWidth={minWidth}
          backgroundColor='var(--color-transparent)'
          maxRows={maxRows}
          height={height}
          multiline={multiline}
          minValue={minValue}
          hideErrorMessage
        />
      </BoxStyled>
    );
  }, [formik, index, fieldValue, fieldTouched, fieldError, required]);
};

export default InputField;
