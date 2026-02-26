import {
  DATE_FORMATE,
  EMPTY_ARRAY,
  EMPTY_STRING,
  LIMIT,
  NULL,
  PRIVATE_BUCKET_IMAGE_TYPE,
  THEME,
  TIME_FORMATE,
  UNDEFINED,
} from '@/utils/constants';
import moment from 'moment';
import _trim from 'lodash/trim';
import _forEach from 'lodash/forEach';
import _split from 'lodash/split';
import _join from 'lodash/join';
import _size from 'lodash/size';
import _map from 'lodash/map';
import _sortBy from 'lodash/sortBy';
import _filter from 'lodash/filter';
import _includes from 'lodash/includes';
import { Typography } from '@mui/material';
import { formatCurrencyIntoNumber } from './setCurrency';
import { ORG_ROUTE } from './routeConstant';

export const IS_THEME_LIGHT = (value: string) => {
  return value === THEME.LIGHT;
};

export const checkRole = (roles: any[], userRole: any) => {
  return _includes(roles, userRole);
};

// Use for set date in date picker
export const setDatePickerFormat = (date: any) => {
  if (!date) return NULL;
  return moment(date);
};

// Use for show date
export const getDateFormat = (date: any, formate?: any) => {
  if (!date) return EMPTY_STRING;
  // let dateFormat = moment.unix(date / 1000);
  let convert = moment(date);
  return moment(convert).format(formate || DATE_FORMATE.MM_DD_YYYY);
};

// Use for show time
export const getTimeFormat = (time: any, format?: any) => {
  if (!time) return EMPTY_STRING;
  // let timeFormat = moment.unix(time / 1000);
  let convert = moment(time, 'HH:mm:ss');
  return moment(convert).format(format || TIME_FORMATE.HH_MM_A);
};

// Use for show current date
export const getCurrentDate = (format?: string) => {
  return moment().format(format || DATE_FORMATE.MM_DD_YYYY);
};

export const setPageLimitRoute = (
  route: string,
  currentPage: number,
  currentLimit: number,
  newPage: number | undefined,
  newLimit: number | undefined
) => {
  // Use for change page limit
  if (newLimit !== currentLimit) {
    if (window.location.search) {
      if (newLimit === LIMIT) {
        return `${route}${window.location.search
          .replace(`?limit=${currentLimit}`, '')
          .replace(`&limit=${currentLimit}`, '')
          .replace(`?page=${currentPage}`, '')
          .replace(`?page=${currentPage}&`, '?')
          .replace('&', '?')}`;
      }
      return `${route}?limit=${newLimit}${window.location.search
        .replace(`?limit=${currentLimit}`, '')
        .replace(`&limit=${currentLimit}`, '')
        .replace(`?page=${currentPage}`, '')
        .replace(`?page=${currentPage}&`, '?')
        .replace(`?`, `&`)}`;
    }
    return `${route}?limit=${newLimit}`;
  }

  // Use for change page
  if (newPage === 1)
    return `${route}${window.location.search
      .replace(`?page=${currentPage}`, '')
      .replace(`?page=${currentPage}&`, '?')
      .replace('&', '?')}`;
  if (!window.location.search.includes(`?page=${currentPage}`)) {
    return `${route}?page=${newPage}${window.location.search.replace(
      `?`,
      `&`
    )}`;
  } else {
    return `${route}${window.location.search.replace(
      `?page=${currentPage}`,
      `?page=${newPage}`
    )}`;
  }
};

export const getBase64 = (img: any, callback: any) => {
  const reader = new FileReader();
  reader.addEventListener('load', () => callback(reader.result));
  reader.readAsDataURL(img);
};

// Use for convert base64 to file object
export const dataUrlToFile = async (
  dataUrl: any,
  fileName: any,
  mimeType: any
) => {
  const res = await fetch(dataUrl);
  const buf = await res.arrayBuffer();
  return new File([buf], fileName, { type: mimeType });
};

export const formatFileSize = (bytes: any) => {
  if (bytes === 0) return '0 Bytes';
  const k = 1024;
  const sizes = ['Bytes', 'KB', 'MB', 'GB', 'TB'];
  const i = Math.floor(Math.log(bytes) / Math.log(k));
  return parseFloat((bytes / Math.pow(k, i)).toFixed(2)) + ' ' + sizes[i];
};

export const addHttpURL = (value: string) => {
  let setHttpURL = value;
  if (setHttpURL && !setHttpURL.match(/^[a-zA-Z]+:\/\//)) {
    setHttpURL = 'https://' + setHttpURL;
  }
  return _trim(setHttpURL);
};

// Use for check filters value is empty or not
export const checkIsFilterEmpty = (filters: any) => {
  return Object.values(filters).every((values) => values === UNDEFINED);
};

export const getCheckListValues = (list: any) => {
  const checkListObject: any = {};
  _forEach(list, (item: any) => {
    checkListObject[item.key] = item.isCheck;
  });
  return checkListObject;
};

// for months & weeks check list
export const getCheckListValuesForArr = (list: any) => {
  const checkListArr: any = [];
  _forEach(list, (item: any) => {
    if (item.isCheck) {
      checkListArr.push(item.key);
    }
  });
  return checkListArr.join(',');
};

// for months & weeks check list
export const setCheckListValuesforArr = (list: any, data: string) => {
  let arr = data?.split(',');
  return _forEach(list, (item: any) => {
    if (arr?.includes(item.key)) {
      item.isCheck = 1;
    }
  });
};

// Use for set selected values in multi selection select box
export const setMultipleSelectBoxIds = (list: any, dataType?: any) => {
  if (!list) return EMPTY_ARRAY;
  return _map(_split(list, ','), dataType || Number);
};

// Use for select multiple values from select box and get selected values id
export const getMultipleSelectBoxIds = (list: any, key?: string) => {
  const ids = _map(list, key || 'id');
  return _size(ids) > 0 ? _join(ids, ',') : EMPTY_STRING;
};

export const windowOpen = (url: string) => {
  return window.open(url, '_blank');
};

export const checkImageURL = (url: string) => {
  if (url) {
    return url?.split(' ')?.find((word: any) => word?.startsWith('http'));
  }
};

export const getFileNameFromUrl = (url: string) => {
  const parts = _split(url, '/');
  const fileName = parts[parts.length - 1];
  return fileName;
};

export const getFileExtension = (url: string) => {
  return url?.split('.')?.pop();
};

export const getOrdinalSuffix = (number: number) => {
  const j = number % 10,
    k = number % 100;
  if (j == 1 && k != 11) {
    return number + 'st';
  }
  if (j == 2 && k != 12) {
    return number + 'nd';
  }
  if (j == 3 && k != 13) {
    return number + 'rd';
  }
  return number + 'th';
};

export const getColorFromRoot = (color: string) => {
  if (typeof window !== 'undefined') {
    return (
      getComputedStyle(document?.documentElement)?.getPropertyValue(color) ||
      `var(${color})`
    );
  }
};

// Use for show number of days
export const numberOfDays = (month: number | null) => {
  let days: any = [];
  let length: number = 31;
  if (month === 4 || month === 6 || month === 9 || month === 11) {
    length = 30;
  }
  if (month === 2) {
    length = 29;
  }
  _map(
    Array(length),
    (list, index) =>
      (days = [...days, { id: index + 1, title: `${index + 1}` }])
  );
  return days;
};

export const darkenHexColor = (
  color: string,
  percentage: number = 10
): string => {
  // Clamp percentage between 0 and 100
  const percent = Math.min(100, Math.max(0, percentage)) / 100;

  // Get full hex color from CSS variable or plain color
  let hexcolor = getColorFromRoot(color);

  let hex: string = hexcolor ? hexcolor.replace(/^#/, '') : '';

  if (hex.length !== 6) return color; // fallback if invalid hex

  // Parse RGB values
  let r = parseInt(hex.slice(0, 2), 16);
  let g = parseInt(hex.slice(2, 4), 16);
  let b = parseInt(hex.slice(4, 6), 16);

  // Darken each color component
  r = Math.round(r * (1 - percent));
  g = Math.round(g * (1 - percent));
  b = Math.round(b * (1 - percent));

  // Convert to hex and return
  const darkenedHex =
    '#' +
    r.toString(16).padStart(2, '0') +
    g.toString(16).padStart(2, '0') +
    b.toString(16).padStart(2, '0');

  return darkenedHex;
};

export const lightenHexColor = (
  color: string,
  percentage: number = 10
): string => {
  // Clamp percentage between 0 and 100
  const percent = Math.min(100, Math.max(0, percentage)) / 100;

  // Get full hex color from CSS variable or plain color
  let hexcolor = getColorFromRoot(color);
  let hex: string = hexcolor ? hexcolor.replace(/^#/, '') : '';

  if (hex.length !== 6) return color; // fallback if invalid hex

  // Parse RGB values
  let r = parseInt(hex.slice(0, 2), 16);
  let g = parseInt(hex.slice(2, 4), 16);
  let b = parseInt(hex.slice(4, 6), 16);

  // Lighten each color component
  r = Math.min(255, Math.round(r + (255 - r) * percent));
  g = Math.min(255, Math.round(g + (255 - g) * percent));
  b = Math.min(255, Math.round(b + (255 - b) * percent));

  // Convert to hex and return
  const lightenedHex =
    '#' +
    r.toString(16).padStart(2, '0') +
    g.toString(16).padStart(2, '0') +
    b.toString(16).padStart(2, '0');

  return lightenedHex;
};

export const adjustColor = (hex: string, amount: number): string => {
  let useHash = false;

  if (hex[0] === '#') {
    hex = hex.slice(1);
    useHash = true;
  }

  const num = parseInt(hex, 16);
  const r = Math.min(255, Math.max(0, (num >> 16) + amount));
  const g = Math.min(255, Math.max(0, ((num >> 8) & 0x00ff) + amount));
  const b = Math.min(255, Math.max(0, (num & 0x0000ff) + amount));

  return (
    (useHash ? '#' : '') +
    ((1 << 24) + (r << 16) + (g << 8) + b).toString(16).slice(1)
  );
};

export const resolveCssVariable = (color: string): string => {
  if (color.startsWith('var(')) {
    return getComputedStyle(document.documentElement).getPropertyValue(
      color.slice(4, -1).trim()
    );
  }
  return color; // If it's not a CSS variable, return as is
};

// Function to download file from base64
export const downloadFileFromBase64 = (
  base64: any,
  fileName: string,
  mimeType = 'application/octet-stream'
) => {
  try {
    // Decode the base64 string to binary data
    const byteCharacters = atob(base64);
    const byteNumbers = new Array(byteCharacters.length);

    for (let i = 0; i < byteCharacters.length; i++) {
      byteNumbers[i] = byteCharacters.charCodeAt(i);
    }

    // Create a Blob from the binary data
    const byteArray = new Uint8Array(byteNumbers);
    const blob = new Blob([byteArray], { type: mimeType });

    // Generate a temporary URL for the Blob
    const blobUrl = window.URL.createObjectURL(blob);

    // Create an anchor element for downloading
    const link = document.createElement('a');
    link.href = blobUrl;
    link.download = fileName;

    // Check for download attribute support or use fallback
    if (typeof link.download !== 'undefined') {
      // Use the anchor element for download
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);

      // Cleanup: Revoke the Blob URL after download
      window.URL.revokeObjectURL(blobUrl);
      setTimeout(() => {
        window.close(); // Close the window after download
      }, 1000);
    } else {
      // Fallback for older browsers: use an iframe
      const iframe = document.createElement('iframe');
      iframe.style.display = 'none';
      iframe.src = blobUrl;
      document.body.appendChild(iframe);

      // Cleanup after download
      setTimeout(() => {
        document.body.removeChild(iframe);
        window.URL.revokeObjectURL(blobUrl);
        window.close(); // Close the window after download
      }, 1000);
    }
  } catch (error) {
    // Handle error
  }
};

export const directDownloadFile = (url: string, fileName: string) => {
  const link = document.createElement('a');
  link.href = url;
  link.download = fileName;
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
};

// Use for download XLSX file
export const downloadXLSXFile = (
  base64String: string,
  fileName: string,
  extension: string
) => {
  const byteCharacters = atob(base64String);
  const byteNumbers = new Array(byteCharacters.length);
  for (let i = 0; i < byteCharacters.length; i++) {
    byteNumbers[i] = byteCharacters.charCodeAt(i);
  }
  const byteArray = new Uint8Array(byteNumbers);
  const blob = new Blob([byteArray], {
    type: 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet',
  });
  const link = document.createElement('a');
  link.download = `${fileName}.${extension}`;
  link.href = window.URL.createObjectURL(blob);
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
};

// Use for convert comma separated string to array
export const convertStringToArray = (list: any, dataType?: any) => {
  if (!list) return EMPTY_ARRAY;
  return _map(_split(list, ','), dataType || Number);
};

export const getUpdatedFields = (initialValues: any, values: any) => {
  return Object.keys(values).reduce((updatedFields: any, key: any) => {
    // Normalize null and empty string for comparison
    const initialValue = initialValues[key] ?? EMPTY_STRING; // Convert null/undefined to empty string
    const currentValue = values[key] ?? EMPTY_STRING; // Convert null/undefined to empty string

    if (initialValue !== currentValue) {
      updatedFields[key] = values[key]; // Keep the original value for the updated fields
    }
    return updatedFields;
  }, {});
};

export const checkKeyExistOrNot = (
  key: string,
  values: any,
  type: string | any,
  fieldKey?: string
) => {
  if (type === 'date' && values?.[key]) {
    return moment(values[key]).format(DATE_FORMATE.YYYY_MM_DD);
  }
  if (type === 'time' && values?.[key]) {
    return moment(values[key]).format(TIME_FORMATE.HH_MM_SS);
  }
  if (type === 'select' && values?.[key]) {
    return values[key]?.[fieldKey || 'id'];
  }
  if (type === 'amount' && values?.[key]) {
    return formatCurrencyIntoNumber(values[key]);
  }
  if (type === 'input' && values?.[key]) {
    return values[key];
  }
  return values?.hasOwnProperty(key) ? EMPTY_STRING : UNDEFINED;
};

// Function to create private link
export const createPrivateLink = (docName: string, type: string) => {
  return type === PRIVATE_BUCKET_IMAGE_TYPE.DOCUMENT
    ? `${process.env.NEXT_PUBLIC_FRONT_END_URL}${ORG_ROUTE.DOCUMENT_DOWNLOAD}/${type}/${docName}`
    : `${process.env.NEXT_PUBLIC_FRONT_END_URL}${ORG_ROUTE.DOCUMENT_DOWNLOAD}/${type}?url=${docName}`;
};

// Function to open link in new tab with styling
export const downloadDocument = (link: string, type: string) => {
  return window.open(createPrivateLink(link, type), '_blank');
};
export const copyPrivateDocumentLink = (link: string, type: string) => {
  return navigator?.clipboard?.writeText(createPrivateLink(link, type));
};

// Function to open link in new tab with styling
export const downloadDocumentWithLink = (link: string, type: string) => {
  return (
    <Typography
      color='var(--link-color)'
      onClick={() => window.open(createPrivateLink(link, type), '_blank')}
      className='cursor-pointer'
    >
      {createPrivateLink(link, type)}
    </Typography>
  );
};

export const converthealthPlansList = (list: any) => {
  return _map(list, (item) => ({
    id: item,
    name: item,
  }));
};

export const findKeyInTree: any = (obj: any, key: string) => {
  let result;
  for (const k in obj) {
    if (k === key) {
      return obj[k];
    }
    if (typeof obj[k] === 'object') {
      result = findKeyInTree(obj[k], key);
      if (result) {
        return result;
      }
    }
  }
  return result;
};

export const valueFormatter = (item: { value: number }) => {
  return `${item.value}%`;
};

export const Is_LeaderBoard_Asked = (data: any, isCancelled = false) => {
  const storedData = localStorage.getItem('is_leaderboard_Data');
  const parsedisLeaderstoredData = storedData ? JSON.parse(storedData) : {};
  const challengeId = data?.challengeDetails?.challenge_id;

  if (!challengeId) return null;

  if (isCancelled) {
    parsedisLeaderstoredData[challengeId] = 4;
    localStorage.setItem(
      'is_leaderboard_Data',
      JSON.stringify(parsedisLeaderstoredData)
    );
  }

  return parsedisLeaderstoredData[challengeId];
};
export const checkNumberInputValidation = (event: any, limit: number) => {
  // const { value, max, min } = event?.target;
  const maxValue = Number(event?.target?.max);
  const minValue = Number(event?.target?.min);
  const numericValue = Number(event?.target?.value);

  if (event?.target?.value === EMPTY_STRING)
    return (event.target.value = EMPTY_STRING);
  if (!isNaN(numericValue)) {
    if (
      (event?.target?.max && numericValue > maxValue) ||
      (event?.target?.min && numericValue < minValue)
    ) {
      event.target.value = limit;
    }
  }
};

export const srNoCalculation = (index: number, page: number, limit: number) => {
  return (page - 1) * limit + index + 1;
};

// Function to get the last 7 days of graph data
export const getLast7DaysGraphData = (
  graphData: any,
  key: any,
  dateKey = 'added_date',
  isSleepChart = false,
  StackedBar?: any
) => {
  const sorted = _sortBy(
    graphData,
    (item) => -moment(item?.[dateKey], 'MMM D, YYYY').valueOf()
  );
  const uniqueDates: any[] = [];
  for (const item of sorted) {
    const dateStr = item?.[dateKey];
    if (!_includes(uniqueDates, dateStr)) {
      uniqueDates.push(dateStr);
    }
    if (uniqueDates.length === 7) break;
  }

  const filtered = _filter(sorted, (item) =>
    _includes(uniqueDates, item?.[dateKey])
  );
  const [hours, minutes] = _map(StackedBar?.match(/\d+/g), Number);
  const decimalHours = hours + minutes / 60;

  const finalGraphList = _map(filtered, (item, index) => ({
    id: index,
    date: moment(item?.[dateKey]).format('DD MMM'),
    fulldate: isSleepChart ? item?.totalTime : item?.[dateKey],
    key: isSleepChart
      ? Number(((item?.water || 0) + (item?.amount || 0) / 60).toFixed(2))
      : item?.[key],
    StackedBar: StackedBar,
    StackedBarKey: Number(decimalHours),
    Key_StackedBarKey:
      Number(decimalHours) -
      Number((item?.water || 0) + (item?.amount || 0) / 60),
  }));

  return finalGraphList;
};

export const handleDataColor: any = (value: any, type: any, tabId: any) => {
  return tabId === 'weight'
    ? value < 17.5 || value > 29.9
      ? '#D9214E'
      : (value >= 17.5 && value <= 18.4) || (value >= 25 && value <= 29.9)
      ? '#F04F47'
      : value >= 18.5 && value <= 24.9 && '#11C15B'
    : tabId === 'blood_pressure' && type === 'systolic'
    ? value > 159
      ? '#D9214E'
      : value >= 140 && value <= 159
      ? '#F04F47'
      : value >= 120 && value <= 139
      ? '#FCB040'
      : value <= 120 && '#11C15B'
    : tabId === 'blood_pressure' && type === 'diastolic'
    ? value > 99
      ? '#D9214E'
      : value >= 90 && value <= 99
      ? '#F04F47'
      : value >= 80 && value <= 89
      ? '#FCB040'
      : value <= 80 && '#11C15B'
    : tabId === 'cholesterol' && type === 'total'
    ? value >= 239
      ? '#D9214E'
      : value >= 200 && value <= 239
      ? '#FCB040'
      : value <= 200 && '#11C15B'
    : tabId === 'cholesterol' && type === 'hdl'
    ? value <= 40
      ? '#D9214E'
      : value >= 40 && value <= 59
      ? '#FCB040'
      : value >= 59 && '#11C15B'
    : tabId === 'cholesterol' && type === 'ldl'
    ? value >= 159
      ? '#D9214E'
      : value >= 130 && value <= 159
      ? '#FCB040'
      : value < 130 && '#11C15B'
    : tabId === 'cholesterol' && type === 'ldl'
    ? 'var(--theme-color)'
    : tabId === 'cholesterol' && type === 'triglycerides'
    ? value > 200
      ? '#D9214E'
      : value >= 200 && value <= 499
      ? '#F04F47'
      : value >= 150 && value <= 199
      ? '#FCB040'
      : value < 150 && '#11C15B'
    : tabId === 'blood_glucose' && type === 'Fasting'
    ? value >= 125
      ? '#D9214E'
      : value >= 100 && value <= 125
      ? '#F49820'
      : value >= 70 && value <= 99 && '#11C15B'
    : tabId === 'blood_glucose' && type === 'Random'
    ? value >= 199
      ? '#D9214E'
      : value >= 140 && value < 199
      ? '#F49820'
      : value >= 80 && value <= 139 && '#11C15B'
    : '';
};

export const getBMIColor = (bmi: number): string => {
  if (bmi < 17.5) return '#F04F47'; // Very Underweight
  if (bmi < 18.5) return '#F9785E'; // Underweight
  if (bmi < 25) return '#11C15B'; // Normal
  if (bmi < 30) return '#F9785E'; // Overweight
  return '#F04F47'; // Obese
};

export const tabsConfig: any = {
  '0': [
    {
      dataKey: 'bmi',
    },
  ],
  '1': [
    {
      dataKey: 'systolic',
    },
    {
      dataKey: 'diastolic',
    },
  ],
  '2': [
    {
      dataKey: 'total',
    },
  ],
  '3': [
    {
      dataKey: 'glu',
    },
    {
      dataKey: 'medi',
    },
  ],
};

export const convertDecimalToHrMin = (decimal: number) => {
  const isNegative = decimal < 0;
  const absDecimal = Math.abs(decimal);

  const hours = Math.floor(absDecimal);
  const minutes = Math.round((absDecimal - hours) * 60);

  return `${isNegative ? '-' : ''}${hours} Hr ${minutes} Min`;
};

// Use for set date in date picker
export const setDatePickerFormats = (date: any) => {
  if (
    !date ||
    _includes(['Invalid date 00:00:00', '0000-00-00 00:00:00'], date)
  )
    return NULL;
  return moment(date, DATE_FORMATE.MMM_D_YYYY);
};
