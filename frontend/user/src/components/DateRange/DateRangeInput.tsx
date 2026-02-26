'use client';

import Box from '@mui/material/Box';
import Stack from '@mui/material/Stack';
import Typography from '@mui/material/Typography';
import { useEffect, useState } from 'react';
import moment from 'moment';
import { useTranslation } from '@/contexts/LangContext';
import { DateRangePicker } from '@/styles/common';

const DateRangeInput = ({
  formik,
  name,
  bothSelectedDates,
  minDate,
  maxDate,
  showTitile = true,
  haveMaxDate = true,
  end6daylimit = true,
  endMiniDate,
}: any) => {
  const { t } = useTranslation();
  const [startDate, setStartDate] = useState(
    minDate || moment().subtract(6, 'days')
  );
  const [endDate, setEndDate] = useState(
    minDate && end6daylimit === true ? moment(minDate).add(6, 'days') : moment()
  );
  const [startOpen, setStartOpen] = useState(false);
  const [endOpen, setEndOpen] = useState(false);
  const [onChangeStartDate, setOnChangeStartDate] = useState<any>(
    minDate || moment().subtract(6, 'days')
  );
  const [onChangeEndDate, setOnChangeEndDate] = useState<any>(
    endMiniDate ? endMiniDate : moment()
  );

  useEffect(() => {
    bothSelectedDates({
      startDate: startDate?.format('YYYY-MM-DD'),
      endDate: onChangeEndDate?.format('YYYY-MM-DD'),
    });
  }, [startDate, onChangeEndDate, end6daylimit]);

  return (
    <Stack
      direction={{ xs: 'row', md: 'row' }}
      alignItems={'center'}
      justifyContent={'flex-end'}
      gap={1}
    >
      {showTitile && (
        <Typography
          variant='caption'
          fontWeight={400}
          color='var(--card-text-color)'
        >
          {t('SELECT DATE RANGE')} :
        </Typography>
      )}
      <Stack direction='row'>
        <Box maxWidth={'120px'} mr={1}>
          <DateRangePicker
            views={['year', 'month', 'day']}
            format='MMM D, YYYY'
            value={onChangeStartDate}
            onChange={(newValue: any) => {
              setOnChangeStartDate(newValue);
            }}
            onAccept={(newValue: any) => {
              setStartDate(newValue);
              if (moment(endDate).isBefore(newValue)) {
                setEndDate(newValue);
              }
            }}
            maxDate={
              endMiniDate || haveMaxDate
                ? moment(endMiniDate).format('YYYY-MM-DD') >
                  moment().format('YYYY-MM-DD')
                  ? moment()
                  : moment(endMiniDate)
                : moment()
            }
            minDate={minDate}
            open={startOpen}
            onOpen={() => setStartOpen(true)}
            onClose={() => setStartOpen(false)}
            slotProps={{
              textField: {
                InputProps: {
                  sx: {
                    '&& span': {
                      backgroundColor: 'transparent', // Remove background color
                      '&::selection': {
                        background: 'transparent', // Hide text selection background
                        color: 'var(--theme-color)',
                      },
                    },
                  },
                },
                onClick: () => {
                  setStartOpen(true);
                },
                onKeyDown: (e: any) => {
                  e.preventDefault();
                },
              },
            }}
          />
        </Box>
        <Typography variant='caption' fontWeight={400} mr={0.8}>
          -
        </Typography>
        <Box mr={1}>
          <DateRangePicker
            views={['year', 'month', 'day']}
            format='MMM D, YYYY'
            value={onChangeEndDate}
            onChange={(newValue: any) => {
              setOnChangeEndDate(newValue);
            }}
            onAccept={(newValue: any) => {
              setEndDate(newValue);
              if (moment(startDate).isAfter(newValue)) {
                setStartDate(newValue);
              }
            }}
            maxDate={
              endMiniDate || haveMaxDate
                ? moment(endMiniDate).format('YYYY-MM-DD') >
                  moment().format('YYYY-MM-DD')
                  ? moment()
                  : moment(endMiniDate)
                : moment()
            }
            minDate={minDate}
            open={endOpen}
            onOpen={() => setEndOpen(true)}
            onClose={() => setEndOpen(false)}
            slotProps={{
              textField: {
                InputProps: {
                  sx: {
                    '&& span': {
                      backgroundColor: 'transparent', // Remove background color
                      '&::selection': {
                        background: 'transparent', // Hide text selection background
                        color: 'var(--theme-color)',
                      },
                    },
                  },
                },
                onClick: () => {
                  setEndOpen(true);
                },
                onKeyDown: (e: any) => {
                  e.preventDefault();
                },
              },
            }}
          />
        </Box>
      </Stack>
    </Stack>
  );
};

export default DateRangeInput;
