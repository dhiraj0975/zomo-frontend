// Libraries
import { useState, useMemo, useEffect } from 'react';

// Common Components
import Input from '@/components/Input';

// Utils
import { EMPTY_STRING } from '@common/constants/defaults';

const InputField = ({
  index,
  width,
  value,
  height,
  padding,
  handleOnBlur,
  questionId,
  removeRequiredQuestionId,
  mobileHeight,
  minValue,
  maxValue,
}: any) => {
  const [fieldValue, setFieldValue] = useState(EMPTY_STRING);

  useEffect(() => {
    if (value !== fieldValue) setFieldValue(value);
  }, [value]);

  return useMemo(() => {
    return (
      <Input
        type='text'
        variant='standard'
        onChange={(value: string) => {
          removeRequiredQuestionId(questionId);
          setFieldValue(value);
        }}
        onBlur={() => handleOnBlur(fieldValue)}
        value={fieldValue}
        width={width}
        height={height}
        padding={padding}
        mobileHeight={mobileHeight}
        minValue={minValue}
        maxValue={maxValue}
      />
    );
  }, [index, fieldValue]);
};

export default InputField;
