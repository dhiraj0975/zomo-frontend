'use client';

import React, { Fragment } from 'react';
import MenuItem from '@mui/material/MenuItem';
import Menu from '@mui/material/Menu';
import Link from 'next/link';

//icons
import { LogoutIcon, UserIcon } from '@/images/header';
import useAuth from '@/contexts/useAuth';
import { useTranslation } from '@/contexts/LangContext';
import FallBackImg from '@/components/FallBackImage/FallBackImg';

const ProfileDropdown = () => {
  const { logout, user } = useAuth();

  const { t } = useTranslation();
  const [anchorEl, setAnchorEl] = React.useState<any>(null);
  const open = Boolean(anchorEl);
  const handleClick = (event: React.MouseEvent<HTMLButtonElement>) => {
    setAnchorEl(event.target);
  };
  const handleProfileClose = () => {
    setAnchorEl(null);
  };

  return (
    <Fragment>
      <FallBackImg
        key={user?.profile_image}
        src={user?.profile_image}
        fallbackSrc={'/images/logo/company/avatar_0001.png'}
        fallbackSrcSize={{ width: 40, height: 40 }}
        alt='Profile Image'
        width={40}
        height={40}
        onClick={(e: any) => {
          handleClick(e);
        }}
        sx={{
          cursor: 'pointer',
          width: '2.5rem',
          height: '2.5rem',
          objectFit: 'fill',
          borderRadius: '8px',
        }}
      />
      <Menu
        id='basic-menu'
        anchorEl={anchorEl}
        open={open}
        onClose={handleProfileClose}
        anchorOrigin={{
          vertical: 'bottom',
          horizontal: 'right',
        }}
        transformOrigin={{
          vertical: 'top',
          horizontal: 'right',
        }}
        slotProps={{
          list: {
            'aria-labelledby': 'basic-button',
          },
          paper: {
            sx: {
              marginTop: '8px',
              marginBottom: '0px',
              borderRadius: '1rem',
              boxShadow: '0px 4px 4px 0px #0000001A',
              backgroundColor: 'var(--header-background-color)',
            },
          },
        }}
      >
        <Link href={'/edit-profile'} className='color-inherit'>
          <MenuItem
            component='div'
            onClick={handleProfileClose}
            sx={{ padding: '15px', gap: 1, minWidth: '220px' }}
          >
            <UserIcon fillColor='var(--primary-button-background-color)' />
            {t('Edit Profile')}
          </MenuItem>
        </Link>
        <MenuItem
          component='a'
          onClick={() => {
            logout(user?.email);
          }}
          sx={{ padding: '15px', gap: 1, minWidth: '220px' }}
        >
          <LogoutIcon fillColor='var(--primary-button-background-color)' />
          {t('Logout')}
        </MenuItem>
      </Menu>
    </Fragment>
  );
};

export default ProfileDropdown;
