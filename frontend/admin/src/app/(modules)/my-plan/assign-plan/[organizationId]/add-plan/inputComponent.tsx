// Libraries
import { useState, useMemo } from 'react';
import Box from '@mui/material/Box';

// Common Components
import Input from '@/components/Input';

const InputField = ({
  type,
  value,
  id,
  handleOnBlur,
  placeHolder,
  paddingRight,
}: any) => {
  const [fieldValue, setFieldValue] = useState(value);

  return useMemo(() => {
    return (
      <Box
        paddingRight={paddingRight || 2.5}
        width='100%'
        display='flex'
        justifyContent='flex-end'
      >
        <Input
          type={type || 'text'}
          value={fieldValue}
          onChange={(value: string) => setFieldValue(value)}
          onKeyDown={(event: any) => {
            if (event.key === 'Enter') {
              handleOnBlur(fieldValue);
            }
          }}
          onBlur={() => handleOnBlur(fieldValue)}
          placeHolder={placeHolder}
          backgroundColor='var(--color-transparent)'
          width={400}
          height={40}
        />
      </Box>
    );
  }, [id, fieldValue]);
};

export default InputField;
