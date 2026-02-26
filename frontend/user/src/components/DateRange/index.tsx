'use client';
import React, { useEffect, useState } from 'react';
import { AdapterDayjs } from '@mui/x-date-pickers/AdapterDayjs';
import dayjs from 'dayjs';
import {
  LocalizationProvider,
  StaticDateRangePicker,
  pickersLayoutClasses,
} from '@mui/x-date-pickers-pro';
import Box from '@mui/material/Box';
import styled from '@emotion/styled';
import Typography from '@mui/material/Typography';
import { useErrorToast } from '@/utils/serverError';

const TextFieldWrapper: any = styled(StaticDateRangePicker)`
  .MuiTypography-root-MuiPickersToolbarText-root {
    color: var(--text-color) !important;
  }
`;

const DateRangePicker = ({
  formik,
  name,
  fieldError,
  fieldTouched,
  sevenDaysFunc,
  onChange,
  mb,
  marginRight,
}: any) => {
  const showError =
    (fieldTouched && fieldError) ||
    (formik?.touched[name] && formik?.errors[name]);
  const successToast = useErrorToast('success');
  const errorToast = useErrorToast('error');

  const defaultStartDate = sevenDaysFunc ? dayjs().subtract(6, 'day') : dayjs();
  const defaultEndDate = dayjs();

  const [selectedDates, setSelectedDates] = useState<{
    startDate: dayjs.Dayjs | null | any;
    endDate: dayjs.Dayjs | null | any;
  }>({
    startDate: defaultStartDate,
    endDate: defaultEndDate,
  });

  const [showCalendar, setShowCalendar] = useState(false);

  const toggleCalendar = () => {
    setShowCalendar(true);
  };

  const handleDateChange = (newDates: [dayjs.Dayjs, dayjs.Dayjs] | any) => {
    if (!newDates[0] || !newDates[1]) return;

    let [startDate, endDate] = newDates;

    if (sevenDaysFunc) {
      const dateDiff = endDate.diff(startDate, 'day');

      if (dateDiff > 7 || dateDiff < 0) {
        // Restrict selection to 7 days range
        endDate = startDate.add(6, 'day');
      }
    }

    setSelectedDates({ startDate, endDate });

    if (onChange) {
      onChange({
        startDate,
        endDate,
      });
    }
  };

  const shouldDisableDate = (date: dayjs.Dayjs) => {
    if (sevenDaysFunc) {
      const { startDate, endDate } = selectedDates;
      if (startDate && !endDate) {
        // Disable dates more than 7 days away from the start date
        return (
          date.isBefore(startDate, 'day') ||
          date.isAfter(startDate.add(6, 'day'), 'day')
        );
      }
      if (endDate && !startDate) {
        // Disable dates more than 7 days away from the end date
        return (
          date.isBefore(endDate.subtract(6, 'day'), 'day') ||
          date.isAfter(endDate, 'day')
        );
      }
    }
    return false;
  };

  useEffect(() => {
    selectedDates != null && setShowCalendar(false);
    const handleClick = (e: any) => {
      if (
        e.target.closest(`.${pickersLayoutClasses.contentWrapper}`) === null
      ) {
        setShowCalendar(false);
      }
    };
    document.addEventListener('mousedown', handleClick);
    return () => {
      document.removeEventListener('mousedown', handleClick);
    };
  }, [selectedDates]);

  return (
    <LocalizationProvider dateAdapter={AdapterDayjs}>
      <Box position='relative' onClick={toggleCalendar} marginBottom={4}>
        <TextFieldWrapper
          error={showError ? true : false}
          mb={showError ? 2 : mb}
          views={['year', 'month', 'day']}
          name={name}
          minDate={
            sevenDaysFunc && selectedDates?.endDate
              ? selectedDates?.endDate.subtract(6, 'day')
              : undefined
          }
          maxDate={
            sevenDaysFunc && selectedDates?.startDate
              ? selectedDates?.startDate.add(6, 'day')
              : undefined
          }
          onChange={handleDateChange}
          value={[selectedDates?.startDate, selectedDates?.endDate]}
          shouldDisableDate={shouldDisableDate} // Disable dates based on logic
          sx={{
            '.MuiPickersLayout-toolbar': {
              position: 'absolute',
              top: '-28px',
              right: marginRight ? marginRight : '-28px',
              alignItems: 'center',
              zIndex: 1000,
              '.MuiPickersToolbar-content': {
                display: 'flex',
                justifyContent: 'flex-end',
                color: 'var(--body-text-color)',
                width: '100%',
              },
              '& span': {
                fontSize: '0.875rem',
                color: 'var(--body-text-color)',
              },
              '.MuiDateRangePickerToolbar-container': {
                gap: { xs: '2px', md: '10px' },
              },
              '& h5,div>div>button>span': {
                fontSize: '1rem',
                fontWeight: '600 !important',
              },
            },
            '.MuiDateRangeCalendar-root>div': {
              bottom: '-100% !important',
            },
            [`.${pickersLayoutClasses?.contentWrapper}`]: {
              display: showCalendar ? 'block' : 'none',
              position: 'absolute',
              zIndex: 1000,
              backgroundColor: 'white',
              boxShadow: '0px 0px 4px 1px var(--skeletan-color)',
              top: '60px',
              borderRadius: '4px',
            },
            display: 'flex',
            '.MuiDialogActions-root': {
              display: 'none',
            },
          }}
        >
          {showError && (
            <Typography
              variant='caption'
              mb={1}
              color='var(--error-text-color)'
            >
              {fieldError || formik.errors[name]}
            </Typography>
          )}
        </TextFieldWrapper>
      </Box>
    </LocalizationProvider>
  );
};

export default DateRangePicker;
