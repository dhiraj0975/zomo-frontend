// Libraries
import { useState, useMemo, useEffect } from 'react';

// Common Components
import TextFormatter from '@/components/TextFormatter';

// Utils
import { EMPTY_STRING } from '@common/constants/defaults';

const InputField = ({ formik, index, fieldKey }: any) => {
  const value = formik?.values?.fitnessChallengeType[index][fieldKey];
  const [fieldValue, setFieldValue] = useState(EMPTY_STRING);

  useEffect(() => {
    if (value !== fieldValue) setFieldValue(value);
  }, [value]);

  const handleInputChange = () => {
    const newValues = [...formik?.values.fitnessChallengeType];
    newValues[index][fieldKey] = fieldValue;
  };

  return useMemo(() => {
    return (
      <TextFormatter
        formik={formik}
        label='Description'
        value={fieldValue}
        onChange={(value: string) => setFieldValue(value)}
        onBlur={handleInputChange}
      />
    );
  }, [formik, index, fieldValue]);
};

export default InputField;
