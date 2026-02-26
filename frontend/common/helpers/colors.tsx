import _startsWith from 'lodash/startsWith';
export const handleDataColor: any = (value: any, type: any, tabId: any) => {
  if (tabId === 'weight') {
    if (value < 17.5 || value > 29.9) return '#D9214E';
    if ((value >= 17.5 && value < 18.5) || (value >= 25 && value <= 29.9))
      return '#F04F47';
    if (value >= 18.5 && value <= 24.9) return '#11C15B';
  } else if (tabId === 'blood_pressure') {
    if (type === 'systolic') {
      if (value > 159) return '#D9214E';
      if (value >= 140) return '#F04F47';
      if (value >= 120) return '#FCB040';
      return '#11C15B';
    }
    if (type === 'diastolic') {
      if (value > 99) return '#D9214E';
      if (value >= 90) return '#F04F47';
      if (value >= 80) return '#FCB040';
      return '#11C15B';
    }
  } else if (tabId === 'cholesterol') {
    if (type === 'total') {
      if (value >= 239) return '#D9214E';
      if (value >= 200) return '#FCB040';
      return '#11C15B';
    }
    if (type === 'hdl') {
      if (value <= 40) return '#D9214E';
      if (value <= 59) return '#FCB040';
      return '#11C15B';
    }
    if (type === 'ldl') {
      if (value >= 159) return '#D9214E';
      if (value >= 130) return '#FCB040';
      if (value < 130) return '#11C15B';
      return 'var(--theme-color)';
    }
    if (type === 'triglycerides') {
      if (value > 200) return '#D9214E';
      if (value >= 150) return value <= 199 ? '#FCB040' : '#F04F47';
      return '#11C15B';
    }
  } else if (tabId === 'blood_glucose') {
    if (type === 'Fasting') {
      if (value < 70) return '#F04F47';
      if (value >= 125) return '#D9214E';
      if (value >= 100) return '#F49820';
      return '#11C15B';
    }
    if (type === 'Random') {
      if (value < 80) return '#F04F47';
      if (value >= 199) return '#D9214E';
      if (value >= 140) return '#F49820';
      return '#11C15B';
    }
  }
  return ''; // fallback
};

export const getBMIColor = (bmi: number): string => {
  if (bmi < 17.5) return '#F04F47'; // Very Underweight
  if (bmi < 18.5) return '#F9785E'; // Underweight
  if (bmi < 25) return '#11C15B'; // Normal
  if (bmi < 30) return '#F9785E'; // Overweight
  return '#F04F47'; // Obese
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

export const darkenHexColor = (
  color: string,
  percentage: number = 10
): string => {
  // Clamp percentage between 0 and 100
  const percent = Math.min(100, Math.max(0, percentage)) / 100;

  // Get full hex color from CSS variable or plain color
  let hexcolor: string = _startsWith(color, '#')
    ? color
    : getColorFromRoot(color) || '';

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

export const getColorFromRoot = (color: string) => {
  if (typeof window !== 'undefined') {
    return (
      getComputedStyle(document?.documentElement)?.getPropertyValue(color) ||
      `var(${color})`
    );
  }
};

export const lightenHexColor = (
  color: string,
  percentage: number = 10
): string => {
  // Clamp percentage between 0 and 100
  const percent = Math.min(100, Math.max(0, percentage)) / 100;

  // Get full hex color from CSS variable or plain color
  let hexcolor = _startsWith(color, '#') ? color : getColorFromRoot(color);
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
