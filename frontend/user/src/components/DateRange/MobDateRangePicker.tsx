'use client';

import { useEffect, useState } from 'react';
import { MobileDateRangePicker } from '@mui/x-date-pickers-pro/MobileDateRangePicker';
import { LocalizationProvider } from '@mui/x-date-pickers';
import { AdapterDayjs } from '@mui/x-date-pickers/AdapterDayjs';
import dayjs from 'dayjs';
import { styled } from '@mui/material/styles';
import Box from '@mui/material/Box';
import Stack from '@mui/material/Stack';
import Typography from '@mui/material/Typography';
import moment from 'moment';
import { useTranslation } from '@/contexts/LangContext';

const StyledMobileDatePicker = styled(MobileDateRangePicker)`
  .MuiInputBase-root.MuiOutlinedInput-root {
    height: ${({ height }: any) => height || 20}px;
    width: ${({ width }: any) => width || 100}px;
  }
  cursor: pointer !important;
  .MuiOutlinedInput-notchedOutline {
    border: none;
    font-size: 12px;
  }
  .MuiInputBase-input,
  .MuiOutlinedInput-input {
    color: var(--theme-color) !important;
    padding: 0px !important;
  }
  .MuiFormControl-root-MuiTextField-root,
  .MuiFormControl-root .MuiInputBase-input {
    color: var(--theme-color) !important;
    padding: 0px !important;
  }
  .MuiInputBase-root.MuiOutlinedInput-root {
    font-size: 14px !important;
    font-weight: 500 !important;
    color: var(--theme-color) !important;
    padding: 11px 0px !important;
  }

  .MuiInputBase-root {
    pointer-events: none;
  }

  .MuiButtonBase-root {
    pointer-events: auto;
    padding: 0;
    padding-left: 5px;
    display: none;
  }
  .MuiPickersSectionList-root {
    padding: 0px !important;
    width: auto;
  }
  .MuiInputAdornment-root {
    /* display: none !important; */
    margin: 0px !important;
  }
  .MuiPickersInputBase-root {
    padding: 0px !important;
    border: none !important;
    cursor: pointer !important;
    color: var(--theme-color) !important;
  }
  .MuiPickersOutlinedInput-notchedOutline {
    border: none !important;
  }
  svg {
    fill: var(--icon-color) !important;
  }
  .MuiPickersInputBase-activeBar {
    background-color: var(--theme-color) !important;
  }
`;

const MobDateRangePicker = ({
  formik,
  name,
  bothSelectedDates,
  minDate,
  maxDate,
  showTitile = true,
  haveMaxDate = true,
  end6daylimit = true,
  title,
  currentDates,
}: any) => {
  const { t } = useTranslation();
  const [openDateRangePicker, setOpenDateRangePicker] = useState(false);
  const [startDate, setStartDate] = useState(
    currentDates?.startDate
      ? moment(currentDates?.startDate)
      : minDate || moment().subtract(6, 'days')
  );
  const [endDate, setEndDate] = useState(
    currentDates?.endDate
      ? moment(currentDates?.endDate)
      : minDate && end6daylimit === true
      ? moment(minDate).add(6, 'days')
      : moment()
  );

  useEffect(() => {
    if (currentDates?.startDate && currentDates?.endDate) {
      setStartDate(moment(currentDates?.startDate));
      setEndDate(moment(currentDates?.endDate));
    }
  }, [currentDates?.startDate, currentDates?.endDate]);
  useEffect(() => {
    bothSelectedDates({
      startDate: startDate?.format('YYYY-MM-DD'),
      endDate: endDate?.format('YYYY-MM-DD'),
    });
  }, [startDate, endDate, end6daylimit]);

  return (
    <Stack
      flexDirection='column'
      spacing={{ xs: 0, md: 1 }}
      alignItems={'center'}
      justifyContent={'flex-end'}
    >
      <Box
        onClick={() => setOpenDateRangePicker(true)}
        sx={{ cursor: 'pointer' }}
        display='flex'
        alignItems='center'
        gap={1}
      >
        {showTitile && (
          <Typography
            variant='caption'
            fontSize={14}
            fontWeight={400}
            display={{ xs: 'none', md: 'block' }}
            color='var(--card-text-color)'
            textTransform='uppercase'
          >
            {title ? t(title) : t('SELECT DATE RANGE')} :
          </Typography>
        )}
        <Typography
          variant='caption'
          fontSize={14}
          fontWeight={400}
          color='var(--theme-color)'
        >
          {startDate?.format('MMM D, YYYY')}
          {endDate ? ` – ${endDate.format('MMM D, YYYY')}` : ''}
        </Typography>
      </Box>
      <LocalizationProvider dateAdapter={AdapterDayjs}>
        <StyledMobileDatePicker
          defaultValue={[dayjs().subtract(6, 'day'), dayjs()]}
          format='MMM D, YYYY'
          open={openDateRangePicker}
          onOpen={() => setOpenDateRangePicker(true)}
          onClose={() => setOpenDateRangePicker(false)}
          disableFuture
          onAccept={(newValue: any) => {
            const [start, end] = newValue;
            setStartDate(start);
            setEndDate(end);

            setOpenDateRangePicker(false);
            formik?.setFieldValue(name, {
              startDate: start.format('YYYY-MM-DD'),
              endDate: end.format('YYYY-MM-DD'),
            });
          }}
          slotProps={{
            textField: {
              InputProps: {
                readOnly: true,
                sx: {
                  opacity: 0, // hide but keep input in DOM to anchor picker
                  height: 0,
                  padding: 0,
                  margin: 0,
                },
              },
            },
            actionBar: {
              actions: ['cancel', 'accept'],
              sx: {
                backgroundColor: 'var(--theme-color)',
                padding: '0px 25px !important',
                color: 'var(--card-background-color) !important',
                '& .MuiButton-text': {
                  color: 'var(--card-background-color) !important',
                },
              },
            },
          }}
        />
      </LocalizationProvider>
    </Stack>
  );
};

export default MobDateRangePicker;
