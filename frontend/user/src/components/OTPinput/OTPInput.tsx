'use client';

import { useState, useRef } from 'react';
import { styled } from '@mui/material/styles';
import Box from '@mui/material/Box';
import TextField from '@mui/material/TextField';
import Typography from '@mui/material/Typography';
import _map from 'lodash/map';
import { useTranslation } from '@/contexts/LangContext';

interface OtpInputProps {
  length?: number;
  onChange: (otp: string) => void;
  error?: boolean | any;
  helperText?: string;
  formik?: any;
  name?: any;
  fieldTouched?: boolean;
  fieldError?: any;
}

const StyledTextField = styled(TextField)`
  input {
    font-size: 1rem;
    color: #fff;
    padding: 15.5px 14px;
  }

  .MuiOutlinedInput-root {
    border-radius: 8px;
    border: 1px solid #a2eddb;
  }
  &:focus-within {
    border-color: #a2eddb !important; /* Keeps border unchanged on focus */
    box-shadow: none !important; /* Removes any focus glow */
    background: linear-gradient(
      180deg,
      #209985 0%,
      #2a4a50 100%
    ) !important; /* Active bg */
    border-radius: 8px;
  }

  .MuiOutlinedInput-notchedOutline {
    border: none !important; /* Removes default focus border */
  }
`;

const OtpInput: React.FC<OtpInputProps> = ({
  length = 6,
  onChange,
  error,
  formik,
  name,
  fieldTouched,
  fieldError,
}) => {
  const { t } = useTranslation();
  const [otp, setOtp] = useState<string[]>(Array(length).fill(''));
  const inputRefs = useRef<(HTMLInputElement | null)[]>(
    Array(length).fill(null)
  );

  const showError =
    (fieldTouched && fieldError) ||
    (formik?.touched[name] && formik?.errors[name]);

  const handleChange = (index: number, value: string) => {
    if (!/^[0-9]?$/.test(value)) return; // Allow only single digit

    const newOtp = [...otp];
    newOtp[index] = value;
    setOtp(newOtp);
    onChange(newOtp.join(''));

    // Move to next field only if current field is filled
    if (value && index < length - 1) {
      inputRefs.current[index + 1]?.focus();
    }
  };

  const handleKeyDown = (
    index: number,
    e: React.KeyboardEvent<HTMLInputElement>
  ) => {
    if (e?.key === 'Backspace' && !otp[index] && index > 0) {
      inputRefs.current[index - 1]?.focus();
    }
  };

  return (
    <Box display='flex' flexDirection='column'>
      <Box display='flex' gap={{ xs: 0.5, md: 1.75 }}>
        {_map(otp, (digit, index) => (
          <StyledTextField
            key={index}
            value={digit}
            inputRef={(el) => (inputRefs.current[index] = el)}
            onChange={(e) => handleChange(index, e?.target.value)}
            onKeyDown={(e: any) => handleKeyDown(index, e)}
            variant='outlined'
            inputProps={{
              maxLength: 1,
              style: { textAlign: 'center' },
            }}
            sx={{
              '& .MuiOutlinedInput-root': {
                borderColor: showError ? 'error.main' : '#a2eddb',
                maxWidth: '63px',
                maxHeight: { xs: '45px', md: '63px' },
              },
            }}
            autoFocus={index === 0}
            error={showError ? true : false}
          />
        ))}
      </Box>
      {showError && (
        <Typography variant='caption' mt={1} color='var(--error-text-color)'>
          {t(fieldError || formik?.errors[name])}
        </Typography>
      )}
    </Box>
  );
};

export default OtpInput;
