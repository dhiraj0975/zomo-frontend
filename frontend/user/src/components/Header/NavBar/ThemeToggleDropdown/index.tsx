'use client';
import { RootState, useSelector } from '@/redux/store';
import { setTheme } from '@/utils/theme';
import Box from '@mui/material/Box';
import React, { useEffect, useState } from 'react';
import BrightnessHighIcon from '@mui/icons-material/BrightnessHigh';
import DarkModeIcon from '@mui/icons-material/DarkMode';
import clsx from 'clsx';
import { THEME } from '@common/constants/defaults';

const ThemeToggleDropdown = () => {
  const [active, setActive] = useState(false);

  const { theme } = useSelector((state: RootState) => state.commonSlice);

  useEffect(() => {
    setActive(theme === THEME.DARK ? true : false);
  }, [theme]);

  const changeThemeAndToggle = (event: React.ChangeEvent<HTMLInputElement>) => {
    setActive(event.target.checked);
    setTheme(event.target.checked ? THEME.DARK : THEME.LIGHT);
  };

  return (
    <Box className={clsx('switch-button', active && 'dark-theme')}>
      <input
        type='checkbox'
        className='checkbox'
        id='checkbox'
        checked={active}
        onChange={changeThemeAndToggle}
      />
      <label htmlFor='checkbox' className='checkbox-label'>
        <DarkModeIcon className='moon' />
        <BrightnessHighIcon className='sun' />
        <span className='ball'></span>
      </label>
    </Box>
  );
};

export default ThemeToggleDropdown;
