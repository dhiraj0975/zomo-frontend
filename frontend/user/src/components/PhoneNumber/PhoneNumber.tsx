'use client';

// Libraries
import Stack from '@mui/material/Stack';
import Box from '@mui/material/Box';
// Common Components
import SelectBox from '@/components/SelectBox';
import Input from '@/components/Input';
// Utils
import { countryWithFlagList } from '@common/mocks/countryWithFlag';
import Typography from '@mui/material/Typography';
import InputAdornment from '@mui/material/InputAdornment';
import Image from 'next/image';
import { useState } from 'react';

const PhoneNumber = ({
  formik,
  countryCodeFieldName,
  phoneNumberFieldName,
  marginBottom,
  hideErrorMessage,
}: any) => {
  const showError =
    formik.touched[phoneNumberFieldName] && formik.errors[phoneNumberFieldName];
  const [id, setSeletedCode] = useState(31);

  return (
    <Box marginBottom={showError && !hideErrorMessage ? 0 : marginBottom || 0}>
      <Stack direction='row' alignItems='center' spacing={1}>
        <SelectBox
          list={countryWithFlagList}
          formik={formik}
          name={countryCodeFieldName}
          onChange={(e: any) => {
            setSeletedCode(e?.id);
          }}
          showListIcon={true}
          optionKey='title'
          disableClearable
          width={160}
          mb={!showError ? '0' : '29'}
          radius='8px'
          textColor='#fff !important'
          startIcon={
            <InputAdornment
              position='start'
              sx={{
                color: '#fff',
                fontSize: '1.5rem',
                marginRight: '0px',
              }}
            >
              <Image
                src={`${countryWithFlagList[id - 1]?.icon}`}
                alt='flag'
                width={25}
                height={20}
                unoptimized
              />
            </InputAdornment>
          }
        />
        <Input
          formik={formik}
          type='number'
          placeHolder='Enter Phone Number'
          name={phoneNumberFieldName}
          maxLength={10}
          hideErrorMessage
          radius='8px'
          color='#fff'
        />
      </Stack>
      {showError && !hideErrorMessage && (
        <Typography marginBottom={{ lg: 5 }} color='var(--color-error-text)'>
          {formik.errors[phoneNumberFieldName]}
        </Typography>
      )}
    </Box>
  );
};
export default PhoneNumber;
