// Libraries
import { useState, useMemo, useEffect } from 'react';
import _size from 'lodash/size';

// Common Components
import TextFormatter from '@/components/TextFormatter';

// Utils
import { EMPTY_STRING } from '@common/constants/defaults';

const InputField = ({ formik, index, label, fieldKey, marginBottom }: any) => {
  const value = formik?.values?.weeks[index][fieldKey];
  const [fieldValue, setFieldValue] = useState(EMPTY_STRING);

  useEffect(() => {
    if (value !== fieldValue) setFieldValue(value);
  }, [value]);

  const handleInputChange = () => {
    const newValues = [...formik?.values.weeks];
    newValues[index][fieldKey] = fieldValue;
    formik.setFieldValue('weeks', newValues);
  };

  return useMemo(() => {
    return (
      <TextFormatter
        formik={formik}
        label={label}
        value={fieldValue}
        onChange={(value: string) => setFieldValue(value)}
        onBlur={handleInputChange}
        marginBottom={marginBottom}
      />
    );
  }, [formik, index, fieldValue]);
};

export default InputField;
