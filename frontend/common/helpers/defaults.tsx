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
import _split from 'lodash/split';
import _join from 'lodash/join';
import _find from 'lodash/find';
import _startsWith from 'lodash/startsWith';
import _includes from 'lodash/includes';
import _sortBy from 'lodash/sortBy';
import _isEmpty from 'lodash/isEmpty';
import _isString from 'lodash/isString';

// Utils
import ROLE from '../constants/roles';
import {
  THEME,
  EMPTY_STRING,
  DATE_FORMATE,
  UNDEFINED,
  EMPTY_ARRAY,
  NULL,
} from '../constants/defaults';

export const redirectToModule = (roleId: number | any, router: any) => {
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

// Use for get user full name and name is null then show email id
export const getUserFullName = (fullName: string, email: string) => {
  return fullName || email;
};

// Use for get first character from string
export const getFirstCharacterOfString = (name: string) => {
  if (!name) return EMPTY_STRING;

  const [first = EMPTY_STRING, second = EMPTY_STRING] = _split(
    name.trim(),
    ' '
  );
  return `${first.charAt(0).toUpperCase()}${second.charAt(0).toUpperCase()}`;
};

// Use for add http in url
export const addHttpURL = (value: string) => {
  if (!value) return EMPTY_STRING;
  const trimmed = _trim(value);
  // If starts with http:// → force https://
  if (/^http:\/\//i.test(trimmed)) {
    return trimmed.replace(/^http:\/\//i, 'https://');
  }
  // If already https:// → keep as is
  if (/^https:\/\//i.test(trimmed)) {
    return trimmed;
  }
  // If no protocol → add https://
  return `https://${trimmed}`;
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

// Use for custom search by key path in tree structure data
export const customSearchByKeyPath = (
  list: any[],
  search: string,
  keyPath: string
) => {
  if (!search) return list;

  const searchLower = search.toLowerCase();

  const highlight = (text: string) => {
    const regex = new RegExp(`(${search})`, 'ig');
    return text.replace(regex, '<mark>$1</mark>');
  };

  const normalize = (str: string | undefined): string =>
    str ? str.toString().toLowerCase() : '';

  const filterRecursive = (items: any[]) => {
    return items
      .map((item) => {
        const cloned = { ...item };
        const value = _get(cloned, keyPath)?.toString() || '';

        const isMatch = _includes(normalize(value), searchLower);

        // highlight if match
        if (isMatch) {
          cloned.highlighted = highlight(value);
        }

        // recursively filter children
        if (cloned.children) {
          cloned.children = filterRecursive(cloned.children);
        }

        const hasChildMatch = cloned.children && cloned.children.length > 0;

        if (isMatch || hasChildMatch) {
          cloned.autoExpand = true;
          return cloned;
        }

        return NULL;
      })
      .filter(Boolean);
  };

  return filterRecursive(list);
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

// Use for handle tab change with pagination
export const handleTabChange = (basePath: string, value: number) => {
  const params = new URLSearchParams(window.location.search);
  params.forEach((_, key) => {
    if (key !== 'tab') {
      params.delete(key);
    }
  });
  params.set('tab', value.toString());
  return `${basePath}?${params.toString()}`;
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

// Use for check image url
export const checkImageURL = (url: string) => {
  return _find(_split(url, ' '), (word: string) => _startsWith(word, 'http'));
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

// Function to open link in new tab
export const windowOpen = (url: string) => {
  return window.open(url, '_blank');
};

// Function to copy text to clipboard
export const copyLink = (link: string) => {
  return navigator?.clipboard?.writeText(link);
};

// Function to check value number or not
export const isInvalidNumber = (value: any) => {
  return typeof value !== 'number' || Number.isNaN(value);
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

export const IS_THEME_LIGHT = (value: string) => {
  return value === THEME.LIGHT;
};

export const checkRole = (roles: any[], userRole: any) => {
  return _includes(roles, userRole);
};

// for months & weeks check list
export const getCheckListValuesForArray = (list: any) => {
  const checkListArr: any = [];
  _forEach(list, (item: any) => {
    if (item.isCheck) {
      checkListArr.push(item.key);
    }
  });
  return checkListArr.join(',');
};

// for months & weeks check list
export const setCheckListValuesForArray = (list: any, data: string) => {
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

export const getFileExtension = (url: string) => {
  return url?.split('.')?.pop();
};

export const getOrdinalSuffix = (number: number): string => {
  const j = number % 10;
  const k = number % 100;

  if (j === 1 && k !== 11) return `${number}st`;
  if (j === 2 && k !== 12) return `${number}nd`;
  if (j === 3 && k !== 13) return `${number}rd`;
  return `${number}th`;
};

export const resolveCssVariable = (color: string): string => {
  if (color.startsWith('var(')) {
    return getComputedStyle(document.documentElement).getPropertyValue(
      color.slice(4, -1).trim()
    );
  }
  return color; // If it's not a CSS variable, return as is
};

export const convertHealthPlansList = (list: any) => {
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

export const leaderBoardAsked = (data: any, isCancelled = false) => {
  const storedData = localStorage.getItem('is_leaderboard_Data');
  const leaderStoredData = storedData ? JSON.parse(storedData) : {};
  const challengeId = data?.challengeDetails?.challenge_id;

  if (!challengeId) return null;

  if (isCancelled) {
    leaderStoredData[challengeId] = 4;
    localStorage.setItem(
      'is_leaderboard_Data',
      JSON.stringify(leaderStoredData)
    );
  }

  return leaderStoredData[challengeId];
};
export const checkNumberInputValidation = (event: any, limit: number) => {
  const maxValue = Number(event?.target?.max);
  const minValue = Number(event?.target?.min);
  const numericValue = Number(event?.target?.value);

  if (event?.target?.value === EMPTY_STRING)
    return (event.target.value = EMPTY_STRING);
  if (!isInvalidNumber(numericValue)) {
    if (
      (event?.target?.max && numericValue > maxValue) ||
      (event?.target?.min && numericValue < minValue)
    ) {
      event.target.value = limit;
    }
  }
};

export const getRowNumber = (index: number, page: number, limit: number) => {
  return (page - 1) * limit + index + 1;
};

// Function to get the last 7 days of graph data
export const getLast7DaysGraphData = (
  t: any,
  graphData: any,
  key: any,
  dateKey = 'added_date',
  isSleepChart = false,
  StackedBar?: any
) => {
  const sorted = _sortBy(
    graphData,
    (item) => -moment(item?.[dateKey], 'MMM D, YYYY')?.valueOf()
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

  const [hours = 0, minutes = 0] = _map(StackedBar?.match(/\d+/g), Number);
  const decimalHours = hours + minutes / 60;

  const finalGraphList = _map(filtered, (item, index) => {
    const englishDate = moment(item?.[dateKey]).format('DD MMM');
    const [day, month] = englishDate?.split(' ');

    return {
      id: index,
      date: `${day} ${t(month || '', month || '')}`,
      fulldate: isSleepChart ? item?.totalTime : item?.[dateKey],
      key: isSleepChart
        ? Number(((item?.water || 0) + (item?.amount || 0) / 60)?.toFixed(2))
        : item?.[key],
      StackedBar: StackedBar,
      StackedBarKey: Number(decimalHours),
      Key_StackedBarKey:
        Number(decimalHours) -
        Number((item?.water || 0) + (item?.amount || 0) / 60),
    };
  });

  return finalGraphList;
};

export const convertDecimalToHrMin = (decimal: number) => {
  const isNegative = decimal < 0;
  const absDecimal = Math.abs(decimal);

  const hours = Math.floor(absDecimal);
  const minutes = Math.round((absDecimal - hours) * 60);

  return `${isNegative ? '-' : ''}${hours} Hr ${minutes} Min`;
};

export const convertTrackerSourceLabel = (source: string) => {
  return source === 'GoogleFit'
    ? 'Health Connect'
    : source === 'AppleHealthKit'
    ? 'Health Kit'
    : source;
};

export function getSingularPluralLabel(
  value: number | string = 0,
  pluralLabel: string,
  singularLabel: string,
  withValue: boolean = false
): string {
  const numericValue = Number(value) || 0;
  const unitLabel = numericValue > 1 ? pluralLabel : singularLabel;
  return withValue ? `${numericValue} ${unitLabel}` : unitLabel;
}

export const convertToReadableFormat = (key: string): string => {
  const hasUnderscoreAndDigit = key?.includes('_');
  if (!hasUnderscoreAndDigit) return key;
  const formatted = key?.replace(/(_\d+)+$/, '');
  const words = formatted
    ?.split(/[_\s]+/)
    ?.filter(Boolean)
    ?.map((word) => {
      return word.charAt(0).toUpperCase() + word.slice(1);
    });
  return words?.join(' ') || EMPTY_STRING;
};

export function findIdType(data: any, targetId: any) {
  let result: any = null;

  function search(obj: any) {
    if (!obj || typeof obj !== 'object') return;

    // If object has idType and matches targetId, capture it
    if (obj.idType === targetId) {
      result = obj;
      return;
    }

    // Recursively search all object values and arrays
    for (const key in obj) {
      if (result) break; // stop if found
      const value = obj[key];
      if (Array.isArray(value)) {
        value.forEach((v) => search(v));
      } else if (typeof value === 'object') {
        search(value);
      }
    }
  }

  search(data);
  return result;
}

export const getVideoThumbnail = (url: string): string | null => {
  if (!url) return EMPTY_STRING;
  // YouTube
  if (url.includes('youtube.com') || url.includes('youtu.be')) {
    const match = url.match(
      /(?:https?:\/\/)?(?:www\.)?(?:youtube\.com\/(?:[^\/]+\/?\/)?(?:v\/|embed\/|watch\?v=)|youtu\.be\/)([^#\&\?\/ ]+)/
    );
    const id = match?.[1];
    return id ? `https://i.ytimg.com/vi/${id}/hqdefault.jpg` : EMPTY_STRING;
  }
  // Vimeo (support both vimeo.com/ID and player.vimeo.com/video/ID)
  if (url.includes('vimeo.com')) {
    const match = url.match(/vimeo\.com\/(?:video\/)?(\d+)/);
    const id = match?.[1];
    return id ? `https://vumbnail.com/${id}.jpg` : EMPTY_STRING;
  }
  return EMPTY_STRING;
};

export const getItemIdFromUrl = (url?: string | null): number | null => {
  if (!_isString(url)) return null;
  const parts = _split(url, '/');
  return Number(parts[parts?.length - 1]) || null;
};

export const parseTitleContent = (html: string = '') => {
  if (!_isString(html) || !html?.trim()) return [];

  const regex = /<img[^>]+src="([^">]+)"[^>]*>/gi;
  let lastIndex = 0;
  const parts: any[] = [];

  let match: RegExpExecArray | null;
  const matches: RegExpExecArray[] = [];

  // Collect all regex matches
  while ((match = regex?.exec(html)) !== null) {
    matches.push(match);
  }

  _map(matches, (match) => {
    const textBefore = html?.substring(lastIndex, match.index);
    if (textBefore?.trim()) {
      parts.push({ type: 'text', content: textBefore });
    }

    const src = _get(match, '[1]', '');
    if (src) {
      parts.push({
        type: 'image',
        src,
        itemId: getItemIdFromUrl(src),
      });
    }

    lastIndex = match?.index + _get(match, '0.length', 0);
  });

  // Add any remaining text after the last image
  const remainingText = html.substring(lastIndex);
  if (remainingText?.trim()) {
    parts?.push({ type: 'text', content: remainingText });
  }

  return parts;
};
