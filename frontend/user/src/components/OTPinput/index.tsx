'use client';

import Box from '@mui/material/Box';
import TextField from '@mui/material/TextField';
import useMediaQuery from '@mui/material/useMediaQuery';
import { useEffect, useState } from 'react';
import _map from 'lodash/map';
import { SCREEN_SOLUTION } from '@common/constants/defaults';
import { isInvalidNumber } from '@common/helpers/defaults';

const OTPInput = ({ value, onChange }: any) => {
  const [inputValues, setInputValues] = useState(['', '', '', '']);

  useEffect(() => {
    setInputValues((prevValues) => {
      const newInputValues = value.split('').slice(0, 4);
      return newInputValues.concat(
        Array.from({ length: 4 - newInputValues.length }).fill('')
      );
    });
  }, [value]);

  const handleInputChange = (index: any, event: any) => {
    const { value: inputValue } = event.target;
    if (!isInvalidNumber(inputValue) && inputValue.length <= 1) {
      const newInputValues = [...inputValues];
      newInputValues[index] = inputValue;
      setInputValues(newInputValues);
      onChange(newInputValues.join(''));
    }
  };
  const isMobile = useMediaQuery(SCREEN_SOLUTION.MOBILE);
  return (
    <Box display='flex' alignItems='center' justifyContent='space-between'>
      {_map([0, 1, 2, 3], (index) => (
        <TextField
          key={index}
          variant='outlined'
          margin='dense'
          value={inputValues[index]}
          onChange={(event: any) => handleInputChange(index, event)}
          autoComplete='off'
          slotProps={{
            htmlInput: {
              maxLength: 1,
              sx: { textAlign: 'center', fontSize: 24 },
            },
          }}
          sx={{
            margin: isMobile ? '20px 0' : '20px',
            backgroundColor: '#00161e',
            borderRadius: 4,
            height: isMobile ? 69 : 72,
            width: isMobile ? 69 : 72,
            '.MuiOutlinedInput-root': {
              height: '100%',
              borderRadius: 4,
              '.MuiOutlinedInput-input': {
                color: 'var(--white-color)',
              },
            },
          }}
        />
      ))}
    </Box>
  );
};

export default OTPInput;
