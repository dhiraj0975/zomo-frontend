// Libraries
import { useState, useEffect, useMemo } from 'react';
import _map from 'lodash/map';
import _find from 'lodash/find';

// Common Components
import Input from '@/components/Input';

// Utils
import { EMPTY_STRING } from '@common/constants/defaults';

const InputField = ({ formik, type }: any) => {
  const item = _find(
    formik?.values?.translate,
    (obj: any) => obj.type === type
  );

  const value = item?.translate ?? EMPTY_STRING;
  const [fieldValue, setFieldValue] = useState(value);

  useEffect(() => {
    if (value !== fieldValue) setFieldValue(value);
  }, [value]);

  const handleOnBlur = () => {
    const newValues = _map(formik?.values?.translate, (obj: any) =>
      obj.type === type ? { ...obj, translate: fieldValue } : obj
    );
    formik.setFieldValue('translate', newValues);
  };

  return useMemo(() => {
    return (
      <Input
        formik={formik}
        type='text'
        onChange={(value: string) => setFieldValue(value)}
        onKeyDown={(event: any) => {
          if (event.key === 'Enter') {
            handleOnBlur();
          }
        }}
        onBlur={handleOnBlur}
        value={fieldValue}
        placeHolder='Type something...'
        backgroundColor='var(--color-transparent)'
        height={44}
      />
    );
  }, [formik, type, fieldValue]);
};

export default InputField;
