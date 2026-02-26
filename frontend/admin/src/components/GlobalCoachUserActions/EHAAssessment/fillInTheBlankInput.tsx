// Libraries
import { useState, useEffect, useMemo } from 'react';

// Common Components
import Input from '@/components/Input';

// Utils
import { EMPTY_STRING } from '@common/constants/defaults';

const InputField = ({
  index,
  value,
  width,
  height,
  padding,
  handleOnBlur,
  questionId,
  removeRequiredQuestionId,
}: any) => {
  const [fieldValue, setFieldValue] = useState(EMPTY_STRING);

  useEffect(() => {
    if (value !== fieldValue) setFieldValue(value);
  }, [value]);

  return useMemo(() => {
    return (
      <Input
        type='number'
        value={fieldValue}
        onChange={(value: string) => {
          removeRequiredQuestionId(questionId);
          setFieldValue(value);
        }}
        onBlur={() => handleOnBlur(fieldValue)}
        width={width}
        height={height}
        padding={padding}
        minValue={1}
        maxValue={30}
      />
    );
  }, [index, fieldValue]);
};

export default InputField;
