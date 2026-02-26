// Libraries
import * as Yup from 'yup';
import moment from 'moment';
import Typography from '@mui/material/Typography';
import _trim from 'lodash/trim';
import _filter from 'lodash/filter';
import _size from 'lodash/size';
import _get from 'lodash/get';
import _map from 'lodash/map';
import _forEach from 'lodash/forEach';
import _every from 'lodash/every';
import _split from 'lodash/split';
import _join from 'lodash/join';
import _range from 'lodash/range';
import _find from 'lodash/find';
import _startsWith from 'lodash/startsWith';
import _includes from 'lodash/includes';

// Utils
import ROLE from '@/utils/roles';
import {
  THEME,
  EMPTY_STRING,
  DATE_FORMATE,
  TIME_FORMATE,
  EMPTY_FIELD,
  UNDEFINED,
  EMPTY_ARRAY,
  NULL,
} from '@/utils/constants';
import { formatCurrencyIntoNumber } from '@/utils/setCurrency';

export const redirectToModule = (roleId: any, router: any) => {
  const routes: Record<number, string> = {
    [ROLE.GLOBAL_COACH]: '/global-coach-dashboard',
    [ROLE.COACH]: '/coach-dashboard',
    [ROLE.GLOBAL_DATA_MANAGER]: '/global-data-manager-dashboard',
    [ROLE.DATA_MANAGER]: '/data-manager-dashboard',
    [ROLE.PHYSICIAN]: '/physician-dashboard',
    [ROLE.CHAMPION]: '/communication/campaigns',
  };

  router.push(routes[roleId] || '/dashboard');
};

// Use for get current theme
export const IS_THEME_LIGHT = (value: string) => {
  return value === THEME.LIGHT;
};

// Check Base64 strings generally start with 'data:image/'
export const isBase64 = (fileView: string) => {
  return /^data:image\/[a-zA-Z]+;base64,/.test(fileView);
};

// Use for get user full name and name is null then show email id
export const getUserFullName = (fullName: string, email: string) => {
  return fullName || email;
};

// Use for get first character from string
export const getFirstCharacterOfString = (name: string) => {
  if (!name) return EMPTY_STRING;

  const [first = '', second = ''] = _split(name.trim(), ' ');
  return `${first.charAt(0).toUpperCase()}${second.charAt(0).toUpperCase()}`;
};

// Use for add http in url
export const addHttpURL = (value: string) => {
  if (!value) return '';

  const trimmed = _trim(value);
  return /^[a-zA-Z]+:\/\//.test(trimmed) ? trimmed : `https://${trimmed}`;
};

// Use for set date in date picker
export const setDatePickerFormat = (date: any) => {
  if (
    !date ||
    _includes(['Invalid date 00:00:00', '0000-00-00 00:00:00'], date)
  )
    return NULL;
  return moment(date, DATE_FORMATE.MMM_D_YYYY);
};

// Use for set time in date picker
export const setTimePickerFormat = (date: any) => {
  if (
    !date ||
    _includes(['Invalid date 00:00:00', '0000-00-00 00:00:00'], date)
  )
    return NULL;
  return moment(date, TIME_FORMATE.HH_MM_A);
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
  if (type === 'select' && values?.[key]) {
    return values[key][fieldKey || 'id'];
  }
  if (type === 'amount' && values?.[key]) {
    return formatCurrencyIntoNumber(values[key]);
  }
  return values?.hasOwnProperty(key) ? values?.[key] : UNDEFINED;
};

// Function to get updated fields
export const getUpdatedFields = (initialValues: any, values: any) => {
  return Object.keys(values).reduce((updatedFields: any, key: any) => {
    // Normalize null and empty string for comparison
    const initialValue = initialValues[key] ?? EMPTY_STRING; // Convert null/undefined to empty string
    const currentValue = values[key] ?? EMPTY_STRING; // Convert null/undefined to empty string
    if (
      initialValue &&
      moment(initialValue, DATE_FORMATE.MMM_D_YYYY, true).isValid() &&
      !moment(initialValue, DATE_FORMATE.MMM_D_YYYY).isSame(
        moment(currentValue, DATE_FORMATE.MMM_D_YYYY)
      )
    ) {
      updatedFields[key] = values[key];
    }
    if (initialValue !== currentValue) {
      updatedFields[key] = values[key]; // Keep the original value for the updated fields
    }
    return updatedFields;
  }, {});
};

// Function to download all types of flies
export const downloadAllTypesOfFlies = async (fileUrl: string) => {
  if (!fileUrl) return;
  const fileName = fileUrl.split('/').pop() || 'downloaded_file';
  const link = document.createElement('a');
  link.href = fileUrl;
  link.setAttribute('download', fileName); // Hint browser to download
  link.setAttribute('target', '_blank'); // Fallback for browsers that ignore download attr
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
};

// Use for download CSV file
export const downloadCSVFile = (base64String: string, fileName: string) => {
  const csvString = atob(base64String);
  const blob = new Blob([csvString], { type: 'text/csv' });
  const link = document.createElement('a');
  link.download = `${fileName}.csv`;
  link.href = window.URL.createObjectURL(blob);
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

// Use for custom search
const normalize = (str: string | undefined): string =>
  str?.toLowerCase() || EMPTY_STRING;

export const customSearchByKeyPath = (
  list: any[],
  search: string,
  keyPath: string
) => {
  if (!search) return list;

  const searchLower = search.toLowerCase();

  const filteredList = _filter(list, (item) =>
    _includes(normalize(_get(item, keyPath)), searchLower)
  );

  return filteredList.sort(
    (a, b) =>
      normalize(_get(a, keyPath)).indexOf(searchLower) -
      normalize(_get(b, keyPath)).indexOf(searchLower)
  );
};

// Use for show number of days
export const numberOfDays = (month: number | null) => {
  let length = 31;

  if (_includes([4, 6, 9, 11], month)) {
    length = 30;
  } else if (month === 2) {
    length = 29; // Assuming non-leap year safe fallback
  }

  return _map(Array.from({ length }), (_, index) => ({
    id: index + 1,
    title: `${index + 1}`,
  }));
};

// Use for pagination
export const setPageRoute = (
  route: string,
  currentPage: number,
  currentLimit: number,
  newPage: number,
  newLimit: number,
  tab?: any
) => {
  const searchParams = new URLSearchParams(window.location.search);

  if (tab) {
    searchParams.set('tab', tab);
  }

  // Update the limit if provided
  if (newLimit === 10) {
    searchParams.delete('limit');
  } else if (currentLimit !== newLimit) {
    searchParams.set('limit', newLimit.toString());
  }

  // Update the page if provided
  if (newPage === 1) {
    searchParams.delete('page');
  } else if (currentPage !== newPage) {
    searchParams.set('page', newPage.toString());
  }

  // Construct the new route
  const newSearch = searchParams.toString();
  return newSearch ? `${route}?${newSearch}` : route;
};

// Delete last record from array in pagination then go to pervious page
export const updatePageAndRefresh = (
  currentPage: number,
  list: any[],
  currentLimit: number,
  sortingData: any,
  handlePageChange: (page: number, limit: number) => void,
  refresh: (page: number, sorting: any, limit: number) => void
) => {
  const page =
    currentPage !== 1 && _size(list) === 1 ? currentPage - 1 : currentPage;
  if (page !== currentPage) return handlePageChange(page, currentLimit);
  refresh(page, sortingData, currentLimit);
};

// Use for show file size
export const formatFileSize = (bytes: any) => {
  if (bytes === 0) return '0 Bytes';
  const k = 1024;
  const sizes = ['Bytes', 'KB', 'MB', 'GB', 'TB'];
  const i = Math.floor(Math.log(bytes) / Math.log(k));
  return parseFloat((bytes / Math.pow(k, i)).toFixed(2)) + ' ' + sizes[i];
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

// Use for check image url
export const checkImageURL = (url: string) => {
  return _find(_split(url, ' '), (word: string) => _startsWith(word, 'http'));
};

// Use for get range values
export const bulkRange = async () => {
  return new Promise((resolve) => {
    const rangeCount = 4600 / 40;
    const ranges = _map(Array(rangeCount), (v, i) => {
      const min = i * 40;
      const max = (i + 1) * 40;
      const label = `${min} To ${max}`;
      return { id: label, name: label };
    });
    resolve(ranges);
  });
};

// Use for check filters value is empty or not
export const checkIsFilterEmpty = (filters: any) => {
  return Object.values(filters).every((values) => values === UNDEFINED);
};

// Use for convert comma separated string to array
export const convertStringToArray = (list: any, dataType?: any) => {
  if (!list) return EMPTY_ARRAY;
  return _map(_split(list, ','), dataType || Number);
};

// Use for convert comma separated array to string
export const convertArrayToString = (list: any) => {
  if (!list) return EMPTY_STRING;
  return _join(list, ',');
};

// Use for select multiple values from multi selection select box
// Ex. Convert string like "1,2,3" and get ids from list
export const getMultipleSelectBoxIds = (list: any, key?: string) => {
  if (!list) return UNDEFINED;
  const ids = _map(list, key || 'id');
  return _size(ids) > 0 ? _join(ids, ',') : EMPTY_STRING;
};

// Use for set real check list values
export const setDefaultCheckList = (list: any, data: any) => {
  if (!data) return list;
  return _forEach(list, (item: any) => {
    if (data.hasOwnProperty(item.key)) {
      item.isCheck = data[item.key];
    }
  });
};

// Use for get real check list values
export const getCheckListValues = (list: any) => {
  const checkListObject: any = {};
  _forEach(list, (item: any) => {
    checkListObject[item.key] = item.isCheck;
  });
  return checkListObject;
};

// Use for set check list values
// Ex. Convert "1,2,3" string like ['1', '2', '3'] and set isCheck: 1 values key
export const setSelectedCheckList = (list: any, data: string) => {
  const ids = convertStringToArray(data, String);
  return _map(list, (item: any) => ({
    ...item,
    isCheck: _includes(ids, item.key) ? 1 : 0,
  }));
};

// Use for select multiple values from check list and get selected values key
// Ex. Convert string like "1,2,3" from array and get isCheck: 1 values key
export const getCheckListIds = (list: any) => {
  const ids = _map(_filter(list, { isCheck: 1 }), 'key');
  return _size(ids) > 0 ? _join(ids, ',') : EMPTY_STRING;
};

// Use for show comma separator values
export const showCommaSeparatorValues = (list: any, key: string) => {
  if (!list) return EMPTY_STRING;
  return _join(
    _map(list, (item: any) => item[key]),
    ', '
  );
};

// Use for show file name from url
export const getFileNameFromUrl = (url: string) => {
  if (!url) return EMPTY_STRING;
  const parts = _split(url, '/');
  const fileName = parts[_size(parts) - 1];
  return fileName;
};

// Store date in session
export const formatDateInSession = (date: any, save?: boolean) =>
  date
    ? save
      ? moment(date)
      : moment(date).format(DATE_FORMATE.YYYY_MM_DD)
    : NULL;

// Function to open link in new tab with styling
export const openLink = (link: string) => {
  return (
    <Typography
      fontSize={{ lg: 14, xl: 16 }}
      color='var(--color-link)'
      onClick={() => windowOpen(link)}
      className='cursor-pointer'
    >
      {link}
    </Typography>
  );
};

// Function to create private link
export const downloadPrivateDocument = (type: number, docId: number) => {
  return `${process.env.NEXT_PUBLIC_FRONT_END_URL}/download-document/${type}/${docId}`;
};

// Function to create private link
export const createPrivateDocumentLink = (type: number, docId: number) => {
  return `${process.env.NEXT_PUBLIC_USER_FRONT_END_URL}/download-document/${type}/${docId}`;
};

// Function to open link in new tab with styling
export const downloadDocument = (type: number, link: string) => {
  return window.open(
    `${process.env.NEXT_PUBLIC_FRONT_END_URL}/download-document/${type}?url=${link}`,
    '_blank'
  );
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
    // Handle any errors that occur during the download process
  }
};

// Function to open link in new tab
export const windowOpen = (url: string) => {
  return window.open(url, '_blank');
};

// Use for get years list
export const getYearsList = (startYear?: number) => {
  const start = startYear || 2000;
  const currentYear = new Date().getFullYear();
  const years = Array.from(
    { length: currentYear - start + 1 },
    (_, i) => currentYear - i
  );
  return _map(years, (year) => ({
    id: year,
    title: `${year}`,
  }));
};

// Use for get plan list
export const getPlansList = (plans: String[]) => {
  if (!plans) return EMPTY_ARRAY;
  return (
    _map(plans, (list: string) => ({
      id: list,
      name: list,
    })) || EMPTY_ARRAY
  );
};

export const currentRoleIsSuperAdmin = (userRole: number | null) => {
  return _includes(
    [
      ROLE.SUPER_ADMIN,
      ROLE.GLOBAL_CLIENT_ENGAGEMENT_MANAGER,
      ROLE.CLIENT_ENGAGEMENT_MANAGER,
    ],
    userRole
  );
};

// Use for biometrics form validation
const createNumberValidation = (fieldName: string, min: number, max: number) =>
  Yup.number()
    .required(`Please enter ${fieldName}`)
    .min(min, `${fieldName} range is between ${min} to ${max}.`)
    .max(max, `${fieldName} range is between ${min} to ${max}.`);

export const weightValidation = createNumberValidation('Weight', 0, 999);
export const systolicValidation = createNumberValidation('Systolic', 10, 300);
export const diastolicValidation = createNumberValidation('Diastolic', 10, 300);
export const bloodGlucoseValidation = createNumberValidation(
  'Blood glucose',
  10,
  2500
);
export const a1cValidation = createNumberValidation('A1c', 1, 15);
export const totalCholesterolValidation = createNumberValidation(
  'Total cholesterol',
  10,
  1000
);
export const hdlValidation = createNumberValidation('HDL', 10, 500);
export const ldlValidation = createNumberValidation('LDL', 10, 500);
export const triglyceridesValidation = createNumberValidation(
  'Triglycerides',
  10,
  1000
);
export const bodyFatValidation = createNumberValidation('Body fat', 10, 100);
export const hipValidation = createNumberValidation('Hip', 10, 100);
export const waistCircumferenceValidation = createNumberValidation(
  'Waist circumference',
  10,
  100
);
export const armCircumferenceValidation = createNumberValidation(
  'Arm circumference',
  10,
  100
);
export const legCircumferenceValidation = createNumberValidation(
  'Leg circumference',
  10,
  100
);
export const calveCircumferenceValidation = createNumberValidation(
  'Calve circumference',
  10,
  100
);
