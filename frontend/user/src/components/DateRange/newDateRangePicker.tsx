'use client';

import Box from '@mui/material/Box';
import Stack from '@mui/material/Stack';
import Typography from '@mui/material/Typography';
import { useEffect, useState } from 'react';
import moment, { Moment } from 'moment';
import { useTranslation } from '@/contexts/LangContext';
import { DateRangePicker } from '@/styles/common';

type Props = {
  /** Formik instance */
  formik?: any;

  /** If you store range as object: { startDate, endDate } */
  name?: string;

  /** If you store fields separately */
  startName?: string;
  endName?: string;

  onRangeChange?: (data: {
    startDate: string | null;
    endDate: string | null;
  }) => void;

  minDate?: any;
  maxDate?: any;
  showTitle?: boolean;
};

const NewDateRangeInput = ({
  formik,
  name,
  startName,
  endName,
  onRangeChange,
  minDate,
  maxDate,
  showTitle = true,
}: Props) => {
  const { t } = useTranslation();

  const getInitialDate = (value?: string | null) =>
    value ? moment(value) : null;

  const initialStart =
    formik && name
      ? getInitialDate(formik.values?.[name]?.startDate)
      : formik && startName
      ? getInitialDate(formik.values?.[startName])
      : null;

  const initialEnd =
    formik && name
      ? getInitialDate(formik.values?.[name]?.endDate)
      : formik && endName
      ? getInitialDate(formik.values?.[endName])
      : null;

  const [startDate, setStartDate] = useState<Moment | null>(initialStart);
  const [endDate, setEndDate] = useState<Moment | null>(initialEnd);

  const [startOpen, setStartOpen] = useState(false);
  const [endOpen, setEndOpen] = useState(false);

  /** Sync with Formik */
  useEffect(() => {
    const start = startDate ? startDate.format('YYYY-MM-DD') : null;
    const end = endDate ? endDate.format('YYYY-MM-DD') : null;

    if (formik) {
      if (name) {
        formik.setFieldValue(name, { startDate: start, endDate: end });
      } else {
        if (startName) formik.setFieldValue(startName, start);
        if (endName) formik.setFieldValue(endName, end);
      }
    }

    onRangeChange?.({ startDate: start, endDate: end });
  }, [startDate, endDate]);

  return (
    <Stack
      direction='row'
      alignItems='center'
      justifyContent='flex-end'
      gap={1}
    >
      {showTitle && (
        <Typography variant='caption' fontWeight={400}>
          {t('SELECT DATE RANGE')} :
        </Typography>
      )}

      <Stack direction='row'>
        {/* START DATE */}
        <Box maxWidth='120px' mr={1}>
          <DateRangePicker
            views={['year', 'month', 'day']}
            format='MMM D, YYYY'
            value={startDate}
            minDate={minDate}
            maxDate={endDate || maxDate}
            open={startOpen}
            onOpen={() => setStartOpen(true)}
            onClose={() => setStartOpen(false)}
            onChange={(date: any | null) => setStartDate(date)}
            slotProps={{
              textField: {
                onClick: () => setStartOpen(true),
                onKeyDown: (e: any) => e.preventDefault(),
              },
            }}
          />
        </Box>

        <Typography variant='caption' fontWeight={400} mr={0.8}>
          -
        </Typography>

        {/* END DATE */}
        <Box mr={1}>
          <DateRangePicker
            views={['year', 'month', 'day']}
            format='MMM D, YYYY'
            value={endDate}
            minDate={startDate || minDate}
            maxDate={maxDate}
            open={endOpen}
            onOpen={() => setEndOpen(true)}
            onClose={() => setEndOpen(false)}
            onChange={(date: any | null) => setEndDate(date)}
            slotProps={{
              textField: {
                onClick: () => setEndOpen(true),
                onKeyDown: (e: any) => e.preventDefault(),
              },
            }}
          />
        </Box>
      </Stack>
    </Stack>
  );
};

export default NewDateRangeInput;
