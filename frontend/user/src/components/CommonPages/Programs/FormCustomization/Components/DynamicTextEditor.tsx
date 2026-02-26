// Libraries
import React, { useEffect, useMemo, useState } from 'react';

// Common Components
import TextFormatter from '@/components/TextFormatter';

// Utils
import { EMPTY_STRING } from '@common/constants/defaults';

const DynamicTextEditor = ({
  newIndex,
  formik,
  name,
  value,
  label,
  placeholder,
}: {
  newIndex: number;
  formik: any;
  name: string;
  value: string;
  label?: string;
  placeholder?: string;
}) => {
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
    formik.setFieldValue(name, fieldValue);
  };

  return useMemo(() => {
    return (
      <TextFormatter
        editorKey={`${name}-${newIndex}`}
        formik={formik}
        name={name}
        value={fieldValue || value || ''}
        placeholder={placeholder || 'Customized Text'}
        label={label ?? ''}
        onChange={handleOnChange}
        onBlur={handleOnBlur}
        height={300}
      />
    );
  }, [formik, fieldValue]);
};

export default DynamicTextEditor;
