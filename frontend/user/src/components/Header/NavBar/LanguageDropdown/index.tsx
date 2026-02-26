'use client';

import { Fragment } from 'react';
import Menu from '@mui/material/Menu';
import MenuItem from '@mui/material/MenuItem';
import Fade from '@mui/material/Fade';
import IconButton from '@mui/material/IconButton';
import Skeleton from '@mui/material/Skeleton';
import Tooltip from '@mui/material/Tooltip';
import Stack from '@mui/material/Stack';
import Typography from '@mui/material/Typography';
import LanguageOutlinedIcon from '@mui/icons-material/LanguageOutlined';
import { useState } from 'react';
import useAuth from '@/contexts/useAuth';
import _map from 'lodash/map';
import { useTranslation } from '@/contexts/LangContext';
import { useServerToast } from '@/utils/serverError';
import _isEmpty from 'lodash/isEmpty';
import _orderBy from 'lodash/orderBy';
import { dispatch, RootState, useSelector } from '@/redux/store';
import { getDashboardData } from '@/redux/slices/dashboardSlice';
import { useApiQueries } from '@/api';
import { setLanguageList } from '@/redux/slices/commonSlice';
import { getLanguageStore } from '@/utils/localStorage';

const SkeletonLoader = () => {
  return _map(new Array(6), (_, index) => (
    <Stack width='160px' key={index}>
      <Skeleton
        variant='rectangular'
        width={'100%'}
        height={20}
        sx={{
          borderRadius: '5px',
          marginBottom: '5px',
        }}
      />
    </Stack>
  ));
};

export default function LanguageDropdown() {
  const { getListQuery, addUpdateQuery } = useApiQueries();
  const [anchorEl, setAnchorEl] = useState<null | HTMLElement>(null);
  const open = Boolean(anchorEl);
  const serverErrorToast = useServerToast();
  const [languageLoading, setLanguageLoading] = useState(false);
  const { languageList } = useSelector((state: RootState) => state.commonSlice);
  const { user } = useAuth();
  const { t } = useTranslation();
  const { setLang } = useTranslation();
  const lang = getLanguageStore();
  const langAlias = user?.preferred_language?.alias || 'eng';
  const handleClick = (event: { currentTarget: any }) => {
    _isEmpty(languageList) && getLanguageList(); // Call this first to ensure languageList is populated
    setAnchorEl(event.currentTarget);
  };
  const getLanguageList = () => {
    setLanguageLoading(true);
    getListQuery('/company/languages/list', { company_id: user?.org_id })
      .then((response) => {
        const { success, data } = response?.data;
        if (success === 1) {
          const languages = _orderBy(data?.[0]?.languages, ['id'], ['asc']);
          dispatch(setLanguageList(languages));
        } else {
          serverErrorToast(response?.data);
        }
      })
      .catch((error) => {
        serverErrorToast(error);
      })
      .finally(() => setLanguageLoading(false));
  };
  const handleClose = () => {
    setAnchorEl(null);
  };

  const handleChnageLang = (data: any) => {
    addUpdateQuery(
      '/user/update',
      {
        preferred_lang: data?.id,
        user_id: user?.id,
        org_id: user?.org_id,
        id: user?.id,
        role_id: user?.role_id,
      },
      'put'
    );
    setLang(data);
    handleClose();
    dispatch(getDashboardData(getListQuery, user?.org_id));
    localStorage.setItem(
      'user_meta',
      JSON.stringify({
        ...user,
        preferred_language: data,
      })
    );
  };
  return (
    <Fragment>
      <Tooltip
        slots={{ transition: Fade }} // Use the slots prop to specify the transition
        slotProps={{
          transition: { timeout: 400 }, // Pass transition props here
        }}
        title={t('Language')}
      >
        <IconButton
          id='fade-button'
          aria-controls='fade-menu'
          aria-haspopup='true'
          aria-expanded={open ? 'true' : undefined}
          onClick={handleClick}
          sx={{ p: '0.5rem', width: '2.5rem', height: '2.5rem' }}
        >
          <LanguageOutlinedIcon
            sx={{
              fill: 'var(--icon-color)',
            }}
          />
        </IconButton>
      </Tooltip>
      <Menu
        id='fade-menu'
        anchorEl={anchorEl}
        open={open}
        onClose={handleClose}
        slots={{
          transition: Fade,
        }}
        sx={{
          color: '#828487',
          py: 0,
        }}
        slotProps={{
          list: {
            'aria-labelledby': 'fade-button',
          },
          paper: {
            style: {
              padding: '8px',
              marginTop: '8px',
              boxShadow: '0px 4px 4px 0px #0000001A',
              borderRadius: '1rem',
              color: '#828487',
              backgroundColor: 'var(--header-background-color)',
            },
          },
        }}
      >
        {languageLoading
          ? SkeletonLoader()
          : _map(languageList, (data, index) => (
              <MenuItem
                key={data.id}
                onClick={() => handleChnageLang(data)}
                selected={data?.alias === langAlias}
                sx={{
                  borderRadius: '0.5rem',
                }}
              >
                <Typography width='160px' color='var(--body-text-color)'>
                  {data?.title}
                </Typography>
              </MenuItem>
            ))}
      </Menu>
    </Fragment>
  );
}
