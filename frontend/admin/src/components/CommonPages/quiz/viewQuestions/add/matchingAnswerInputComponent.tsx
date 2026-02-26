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
  fieldTouched,
  fieldError,
  required,
  marginBottom,
}: any) => {
  const value = formik?.values?.matchingDragDropList[index]?.question;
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
    const newValues = [...formik?.values.matchingDragDropList];
    newValues[index].question = fieldValue;
    formik.setFieldValue('matchingDragDropList', newValues);
  };

  return useMemo(() => {
    return (
      <BoxStyled name={name}>
        <Input
          formik={formik}
          type='text'
          label='Question'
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
          marginBottom={marginBottom}
        />
      </BoxStyled>
    );
  }, [formik, index, fieldValue, fieldTouched, fieldError, required]);
};

export default InputField;
