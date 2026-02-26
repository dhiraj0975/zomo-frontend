'use client';

import CardStyled from '@/components/Card';
import Box from '@mui/material/Box';
import Divider from '@mui/material/Divider';
import Fade from '@mui/material/Fade';
import IconButton from '@mui/material/IconButton';
import List from '@mui/material/List';
import ListItem from '@mui/material/ListItem';
import ListItemAvatar from '@mui/material/ListItemAvatar';
import ListItemText from '@mui/material/ListItemText';
import Popover from '@mui/material/Popover';
import Skeleton from '@mui/material/Skeleton';
import Tooltip from '@mui/material/Tooltip';
import useMediaQuery from '@mui/material/useMediaQuery';
import Stack from '@mui/material/Stack';
import Typography from '@mui/material/Typography';
import Grid from '@mui/material/Grid';

import Button from '@/components/Button';
import ChipStyled from '@/components/Chip';
import ModalStyled from '@/components/Modal';

import ArrowForwardIcon from '@mui/icons-material/ArrowForward';
import VerifiedIcon from '@mui/icons-material/Verified';
import _slice from 'lodash/slice';

import React, {
  Fragment,
  useCallback,
  useEffect,
  useMemo,
  useState,
} from 'react';

import styled from '@emotion/styled';
import moment from 'moment';
import _map from 'lodash/map';
import _get from 'lodash/get';
import _isEmpty from 'lodash/isEmpty';
// import _slice from 'lodash/slice';
// import _some from 'lodash/some';
// import _size from 'lodash/size';

import { NotificationSvg } from '@/images/header';
import { NotifiAnimation } from './Notificationanimation';
import { useTranslation } from '@/contexts/LangContext';
import { useApiQueries } from '@/api';
import useAuth from '@/contexts/useAuth';
import { useErrorToast, useServerToast } from '@/utils/serverError';
import { dispatch, RootState, useSelector } from '@/redux/store';
import { fetchVerificationList } from '@/redux/slices/pluginSlice';
import { fetchNotificationListRequest } from '@/redux/slices/commonSlice';
import { SCREEN_SOLUTION, UNDEFINED } from '@common/constants/defaults';

import {
  BadgeQuestionMarkIconLucide,
  CalendarClockIconLucide,
  CalendarHeartIconLucide,
  CompassIconLucide,
  FileHeartIconLucide,
  FileUserIconLucide,
  HandCoinsIconLucide,
  HandShakeIconLucide,
  MedalIconLucide,
  MegaphoneIconLucide,
} from '@common/icons/lucideIconsSvg';

/* ---------------------------------- styles --------------------------------- */

const NotificationBell = styled(IconButton)`
  display: flex;
  align-items: center;
  justify-content: center;
  position: relative;
  border-radius: 50%;

  .notification-dot {
    position: absolute;
    top: 3px;
    right: 3px;
    width: 10px;
    height: 10px;
    border-radius: 50%;
    background-color: #f44336;
  }
`;

const CustomList = styled(List)({
  maxHeight: '300px',
  overflow: 'auto',
  paddingBottom: '0 !important',
});
const ActiveDot = styled('span')({
  width: '8px',
  height: '8px',
  borderRadius: '50%',
  backgroundColor: 'var(--theme-color)',
  display: 'inline-block',
  marginRight: '8px',
  position: 'absolute',
  top: '50%',
  left: '4px',
  transform: 'translateY(-50%)',
});

const IconComponent = styled(Box)({
  minWidth: '40px',
  display: 'flex',
  justifyContent: 'center',
  backgroundColor: 'var(--primary-button-back-opacity)',
  borderRadius: '8px',
  padding: '8px',
});

/* -------------------------------- constants -------------------------------- */

const MODULE_ICONS: Record<string, React.ElementType> = {
  Agreement: HandShakeIconLucide,
  'Activity form': FileUserIconLucide,
  'Reimbursment form': HandCoinsIconLucide,
  'Health form': FileHeartIconLucide,
  Challenges: MedalIconLucide,
  Events: CalendarHeartIconLucide,
  Quizzes: BadgeQuestionMarkIconLucide,
  'My Plans': CompassIconLucide,
  Campaign: MegaphoneIconLucide,
  'Upcoming Activity': CalendarClockIconLucide,
};

/* ------------------------------- helpers ----------------------------------- */

const getDateGroup = (dateStr: any) => {
  const date = moment(dateStr);
  const now = moment();

  if (date?.isSame(now, 'day')) return 'Today';
  if (date?.isSame(now.clone().subtract(1, 'day'), 'day')) return 'Yesterday';
  if (date?.isSame(now, 'week')) return 'This Week';
  return 'Earlier';
};

const formatNotificationTime = (dateStr: any) => {
  const date = moment(dateStr);
  const now = moment();

  if (date?.isSame(now, 'day')) return date?.fromNow();
  return date?.format('DD MMM YYYY');
};

const SkeletonLoader = () => (
  <Box px={2}>
    {_map(new Array(4), (_, index) => (
      <Grid container spacing={2} py={1} key={index} alignItems='center'>
        <Grid size={{ xs: 2 }}>
          <Skeleton variant='circular' height={50} />
        </Grid>
        <Grid size={{ xs: 8 }}>
          <Skeleton variant='rectangular' height={20} />
        </Grid>
        <Grid size={{ xs: 2 }}>
          <Skeleton variant='rectangular' width='100%' height={20} />
        </Grid>
      </Grid>
    ))}
  </Box>
);

/* ---------------------------- main component -------------------------------- */

const NotificationDropdown = () => {
  const { addUpdateQuery, getListQuery } = useApiQueries();
  const { t } = useTranslation();
  const { user } = useAuth();

  const errorToast = useErrorToast('error');
  const serverErrorToast = useServerToast();

  const isMobile = useMediaQuery(SCREEN_SOLUTION.MOBILE);
  const isTablet = useMediaQuery(SCREEN_SOLUTION.TABLET);

  const [notificationEl, setNotificationEl] = useState<HTMLElement | null>(
    null,
  );
  const [openModal, setOpenModal] = useState(false);
  const [hasNotifications, setHasNotifications] = useState(false);
  const [showAll, setShowAll] = useState(false);

  const open = Boolean(notificationEl);

  const { verificationListLoading, verificationListData } = useSelector(
    (state: RootState) => state.UserPlugin,
  );

  const { notificationListLoading, notificationListData } = useSelector(
    (state: RootState) => state.commonSlice,
  );

  /* ----------------------------- handlers ---------------------------------- */

  const handleNotificationClick = useCallback(
    (event: React.MouseEvent<HTMLElement>) => {
      setNotificationEl(event.currentTarget);
    },
    [],
  );

  const handleClose = useCallback(() => {
    setNotificationEl(null);
  }, []);

  const fetchNotificationList = useCallback(
    async ({ page }: any) => {
      await dispatch(
        fetchNotificationListRequest(getListQuery, {
          limit: 10,
          order: 'DESC',
          order_by: 'id',
          page,
          org_id: user?.org_id,
          user_id: user?.id,
        }),
      );
    },
    [dispatch, getListQuery, user],
  );

  useEffect(() => {
    if (_isEmpty(notificationListData) && !notificationListLoading && open) {
      fetchNotificationList({ page: 1 });
    }
  }, [
    notificationListData,
    notificationListLoading,
    open,
    fetchNotificationList,
  ]);

  const handleVerifyUser = useCallback(
    async (id: any) => {
      try {
        const response: any = await addUpdateQuery(
          '/challenge/schedule-challenge/square-verification',
          {
            type: 'verify',
            id,
            user_id: user?.id,
            org_id: user?.org_id,
          },
        );

        if (response?.data?.success === 1) {
          dispatch(fetchVerificationList(getListQuery));
        } else {
          errorToast(response?.data?.message);
        }
      } catch (error) {
        serverErrorToast(error);
      }
    },
    [
      addUpdateQuery,
      dispatch,
      errorToast,
      getListQuery,
      serverErrorToast,
      user,
    ],
  );

  /* ----------------------------- memoized data ------------------------------ */

  const sections = useMemo(() => {
    const list = Array.isArray(notificationListData)
      ? notificationListData
      : _get(notificationListData, 'list', []);

    if (!list?.length) return [];

    const groups: Record<string, any[]> = {};

    list.forEach((item: any) => {
      const key = getDateGroup(item.created_at);
      if (!groups[key]) groups[key] = [];

      groups[key].push({
        id: item?.id?.toString(),
        title: item?.title || 'Notification',
        message: item?.message,
        time: formatNotificationTime(item?.created_at),
        icon: MODULE_ICONS[item?.module_name] ?? FileUserIconLucide,
        logo: item?.metadata?.logo || '',
        read: item?.is_read === 0,
        url: item?.metadata?.url || '',
      });
    });

    return Object.keys(groups).map((title) => ({
      title,
      data: groups[title],
      isToday: title === 'Today',
    }));
  }, [notificationListData]);

  /* --------------------------------- JSX ----------------------------------- */

  return (
    <Fragment>
      <Tooltip
        slots={{ transition: Fade }}
        slotProps={{
          transition: { timeout: 400 }, // Pass transition props here
        }}
        title={t('Notification')}
      >
        <NotificationBell
          onClick={handleNotificationClick}
          sx={{ p: '0.5rem', width: '2.5rem', height: '2.5rem' }}
        >
          <NotificationSvg fillColor={'var(--icon-color)'} />
          {hasNotifications && <Box className='notification-dot' />}
        </NotificationBell>
      </Tooltip>

      <Popover
        open={open}
        anchorEl={notificationEl}
        onClose={handleClose}
        transformOrigin={{ horizontal: 'right', vertical: 'top' }}
        anchorOrigin={{ horizontal: 'right', vertical: 'bottom' }}
        slotProps={{
          paper: {
            sx: {
              top: isMobile || isTablet ? '0 !important' : UNDEFINED,
              left: isMobile || isTablet ? '0 !important' : UNDEFINED,
              maxWidth: { xs: '100%', md: 'inherit' },
              borderRadius: { xs: '0 0 1rem 1rem', md: '1rem' },
              boxShadow: '0 4px 4px 0 #00000014',
              width: { xs: '100%', md: '400px' },
            },
          },
          backdrop: {
            sx: {
              backgroundColor: { xs: 'rgba(0, 0, 0, 0.5)', md: 'transparent' },
            },
          },
        }}
      >
        <CardStyled
          width='100%'
          height='auto'
          p='0px'
          mb='0'
          radius='4'
          backgroundColor={'inherit'}
        >
          <Box
            sx={{
              height: '103px',
            }}
          >
            <NotifiAnimation themeColor='var(--theme-color)' />
          </Box>
          <Box
            sx={{
              position: 'absolute',
              top: '60px',
              left: '15px',
              color: 'var(--primary-button-text-color)',
              fontSize: '20px',
              fontWeight: '500',
            }}
          >
            {t('Notification')}
          </Box>

          {verificationListLoading || notificationListLoading ? (
            <SkeletonLoader />
          ) : _isEmpty(notificationListData) ? (
            <Typography
              variant='body1'
              color='var(--module-card-light-text-color)'
              sx={{ textAlign: 'center', padding: '1rem' }}
            >
              {t('No New Notifications')}
            </Typography>
          ) : (
            <CardStyled
              width='100%'
              height='auto'
              mb='0'
              backgroundColor={'inherit'}
              p='0px 0px 16px 0px'
            >
              <List sx={{ pt: 0 }}>
                {_map(sections, (subSections: any, index: any) => {
                  return (
                    <Box key={index}>
                      <Typography
                        variant='subtitle2'
                        sx={{
                          color: 'var(--light-text-color)',
                          padding: '0.5rem',
                        }}
                      >
                        {t(subSections?.title)}
                      </Typography>

                      {_map(
                        _slice(subSections?.data, 0, 3),
                        (item: any, index: any) => {
                          const Icon = item?.icon;
                          return (
                            <ListItem
                              key={index}
                              sx={{
                                gap: '0.5rem',
                                paddingY: '0.5rem',
                                paddingX: '1rem',
                                '&.MuiButtonBase-root:hover': {
                                  bgcolor: 'var(--theme-opacity-10)',
                                },
                                position: 'relative',
                                backgroundColor: item?.read
                                  ? 'var(--theme-opacity-20)'
                                  : 'transparent',
                              }}
                            >
                              {/* <ListItemAvatar> */}
                              <IconComponent>
                                {/* {item?.read ? (
                                  // add dot on logo if read is true
                                  <ActiveDot />
                                ) : null} */}
                                <Icon width={28} height={28} />
                              </IconComponent>

                              {/* </ListItemAvatar> */}
                              <ListItemText
                                sx={{ width: 'min-content' }}
                                primary={item?.title}
                                secondary={`${item?.message}`}
                                slotProps={{
                                  primary: {
                                    sx: {
                                      color: 'var(--body-text-color)',
                                      fontSize: '0.875rem',
                                      fontWeight: 500,
                                    },
                                  },
                                  secondary: {
                                    style: {
                                      color: 'var(--light-text-color)',
                                      fontSize: '0.75rem',
                                      fontWeight: 400,
                                    },
                                  },
                                }}
                              />

                              <ChipStyled label={item?.time} />
                            </ListItem>
                          );
                        },
                      )}
                    </Box>
                  );
                })}
              </List>
              <Divider
                sx={{
                  borderColor: 'var(--field-disabled-text-color)',
                  marginBottom: '24px',
                }}
              />
              <Stack
                direction='row'
                alignItems='center'
                gap='5px'
                justifyContent='center'
                onClick={() => {
                  setOpenModal(true);
                  handleClose();
                }}
              >
                <Typography
                  variant='body2'
                  color='var(--link-color)'
                  sx={{ textWrap: 'nowrap', cursor: 'pointer' }}
                >
                  {!showAll ? t('Show More') : t('Show Less')}
                </Typography>

                <ArrowForwardIcon
                  sx={{ color: 'var(--link-color)' }}
                  fontSize='small'
                />
              </Stack>
            </CardStyled>
          )}
        </CardStyled>
      </Popover>

      <ModalStyled
        open={openModal}
        onClose={() => setOpenModal(false)}
        closeButton={true}
        width={800}
        title='Verification User'
      >
        {' '}
        <CustomList>
          {_map(verificationListData, (item: any, index: any) => {
            return (
              <ListItem
                key={index}
                sx={{
                  gap: '14px',
                  paddingLeft: '0',
                  '&.MuiButtonBase-root:hover': {
                    bgcolor: 'transparent',
                  },
                }}
              >
                <ListItemAvatar></ListItemAvatar>
                <ListItemText
                  primary={item?.user?.full_name}
                  secondary={`${item?.square?.name}`}
                  slotProps={{
                    primary: {
                      sx: {
                        color: 'var(--body-text-color)',
                        fontSize: '1rem',
                        fontWeight: 500,
                      },
                    },
                    secondary: {
                      style: {
                        color: 'var(--light-text-color)',
                        fontSize: '0.875rem',
                        fontWeight: 400,
                      },
                    },
                  }}
                />

                <Typography color='var(--module-card-light-text-color)'>
                  {item?.verified_status === 0 ? (
                    <Button
                      text='Verify'
                      onClick={() => handleVerifyUser(item?.id)}
                      backgroundColor='var(--primary-button-background-color)'
                      textColor='var(--primary-button-text-color)'
                      borderColor='none'
                      width='80'
                      height='40'
                    />
                  ) : (
                    <Button
                      text='Verified'
                      backgroundColor='transparent'
                      textColor='var(--success-text-color)'
                      borderColor='var(--success-text-color)'
                      width='80'
                      height='40'
                      endIcon={
                        <VerifiedIcon
                          sx={{
                            color: 'var(--success-text-color)',
                            fontSize: '1.375rem',
                          }}
                        />
                      }
                    />
                  )}
                </Typography>
              </ListItem>
            );
          })}
        </CustomList>
      </ModalStyled>
    </Fragment>
  );
};

export default NotificationDropdown;
