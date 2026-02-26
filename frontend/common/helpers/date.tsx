// Libraries
import moment from 'moment';
import _includes from 'lodash/includes';

// Utils
import {
  EMPTY_STRING,
  DATE_FORMATE,
  TIME_FORMATE,
  EMPTY_FIELD,
  UNDEFINED,
  NULL,
} from '../constants/defaults';
import { formatCurrencyIntoNumber } from '../helpers/setCurrency';

// Store date in session
export const formatDateInSession = (date: any, save?: boolean) =>
  date
    ? save
      ? moment(date)
      : moment(date).format(DATE_FORMATE.YYYY_MM_DD)
    : NULL;

// Use for set date in date picker
export const setDatePickerFormat = (date: any, isTimeFormat?: boolean) => {
  if (
    !date ||
    _includes(['Invalid date 00:00:00', '0000-00-00 00:00:00'], date)
  )
    return NULL;

  const format = isTimeFormat ? TIME_FORMATE.HH_MM_A : DATE_FORMATE.MMM_D_YYYY;
  return moment(date, format);
};

// Use for set date in date picker
export const setDatePicker = (date: any) => {
  if (!date) return NULL;
  return moment(date);
};

// Use for pass date in request
export const passDateFormatInRequest = (date: any, formate?: string) => {
  if (!date) return UNDEFINED;
  return moment(date).format(formate || DATE_FORMATE.YYYY_MM_DD);
};

// Use for pass time in request
export const passTimeFormatInRequest = (date: any, formate?: string) => {
  if (!date) return UNDEFINED;
  return moment(date).format(formate || TIME_FORMATE.HH_MM_SS);
};

// Use for show date
export const setDateFormat = (date: any) => {
  if (!date) return EMPTY_STRING;
  const convert = moment(date, DATE_FORMATE.MMM_D_YYYY);
  return moment(convert).format(DATE_FORMATE.MM_DD_YYYY);
};

// Use for show start and end time
export const setStartEndTimeFormat = (startTime: string, endTime: string) => {
  if (startTime && endTime) {
    return `${startTime} - ${endTime}`;
  }
  return startTime || endTime || EMPTY_FIELD;
};

// Use for show date
export const getDateFormat = (date: any, formate?: any) => {
  if (!date) return EMPTY_STRING;
  let convert = moment(date);
  return moment(convert).format(formate || DATE_FORMATE.MM_DD_YYYY);
};

// Use for show time
export const getTimeFormat = (time: any, format?: any) => {
  if (!time) return EMPTY_STRING;
  let convert = moment(time, 'HH:mm:ss');
  return moment(convert).format(format || TIME_FORMATE.HH_MM_A);
};

// Use for show current date
export const getCurrentDate = (format?: string) => {
  return moment().format(format || DATE_FORMATE.MM_DD_YYYY);
};

// Function to check date updated or not
export const checkKeyExitOrNot = (
  key: string,
  values: any,
  type?: string,
  fieldKey?: string
) => {
  if (type === 'date' && values?.[key]) {
    return passDateFormatInRequest(values[key]);
  }
  if (type === 'time' && values?.[key]) {
    return moment(values[key]).format(TIME_FORMATE.HH_MM_SS);
  }
  if (type === 'select' && values?.[key]) {
    return values[key][fieldKey || 'id'];
  }
  if (type === 'amount' && values?.[key]) {
    return formatCurrencyIntoNumber(values[key]);
  }
  if (type === 'input' && values?.[key]) {
    return values[key];
  }
  return values?.hasOwnProperty(key) ? values?.[key] : UNDEFINED;
};
