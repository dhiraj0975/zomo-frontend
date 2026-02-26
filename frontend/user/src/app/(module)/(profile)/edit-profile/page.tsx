'use client';

import CardStyled from '@/components/Card';
import Tab from '@/components/Tabs';
import Box from '@mui/material/Box';
import Stack from '@mui/material/Stack';
import Typography from '@mui/material/Typography';
import React, { Fragment, useEffect, useState } from 'react';
import UpdateProfile from './UpdateProfile';
import ResetPassword from './ResetPass';
import ChangeUser from './ChangeUser';
import useMediaQuery from '@mui/material/useMediaQuery';
import Information from './Information';
import Social from './Social';
import styled from '@emotion/styled';
import { useRouter, useSearchParams } from 'next/navigation';
import { useTranslation } from '@/contexts/LangContext';
import useLangTranslation from '@/contexts/useLangTranslation';
import { useServerToast } from '@/utils/serverError';
import _find from 'lodash/find';
import _isEmpty from 'lodash/isEmpty';
import _map from 'lodash/map';
import {
  ChangeInfo,
  ChangeUname,
  ProfileSvg,
  Socialsvg,
  ResetPass,
} from '@/images/module/profileModule';
import useAuth from '@/contexts/useAuth';
import { SCREEN_SOLUTION } from '@common/constants/defaults';
import ROLE from '@common/constants/roles';
import { getProfileDetails } from '@/redux/slices/userProfileSlice';
import { dispatch, RootState, useSelector } from '@/redux/store';
import List from '@mui/material/List';
import ListItem from '@mui/material/ListItem';
import ListItemAvatar from '@mui/material/ListItemAvatar';
import ListItemText from '@mui/material/ListItemText';
import Grid from '@mui/material/Grid';
import Skeleton from '@mui/material/Skeleton';
import BadgeAvatars from '@/components/Badge/BadgeAvatars';
import { checkRole } from '@common/helpers/defaults';
import { useApiQueries } from '@/api';

const StyledTab = styled(Tab)`
  .MuiTab-textColorPrimary > svg > path {
    fill: var(--light-icon-color);
  }
  .MuiTab-textColorPrimary.Mui-selected {
    border-radius: 0px 100px 100px 0px;
    background-color: var(--primary-button-back-opacity);
  }
  .Mui-selected > svg > path {
    fill: var(--primary-button-background-color) !important;
  }
`;

const EditProfile = () => {
  const { getDetails } = useApiQueries();
  useLangTranslation({
    menu: ['Dashboard'],
    sub_menu: {
      Dashboard: ['Profile'],
    },
  });
  const { userRole } = useAuth();
  const { t } = useTranslation();
  const tabsParams = useSearchParams();
  const [activeTab, setActiveTab] = useState(0);
  const router = useRouter();
  const isMobile = useMediaQuery(SCREEN_SOLUTION.MOBILE);
  const isTablet = useMediaQuery(SCREEN_SOLUTION.TABLET);
  const { companySettings } = useSelector(
    (state: RootState) => state.commonSlice
  );
  const serverErrorToast = useServerToast();
  const { profileData, profileLoading, profileError } = useSelector(
    (state: RootState) => state.userProfile
  );
  const [lock_username, setlock_username] = useState();

  useEffect(() => {
    setlock_username(companySettings?.lock_username);
  }, [companySettings]);

  const EDIT_PROFILE_TABS = [
    {
      label: 'Update Profile',
      title: 'Update Profile',
      icon: <ProfileSvg fillColor={'var(--body-icon-color)'} index={0} />,
    },
    {
      label: 'Reset Password',
      title: 'Reset Password',
      icon: <ResetPass fillColor={'var(--body-icon-color)'} index={0} />,
    },
    ...(lock_username == 0
      ? [
          {
            label: 'Change Username',
            title: 'Change Username',
            icon: (
              <ChangeUname fillColor={'var(--body-icon-color)'} index={0} />
            ),
          },
        ]
      : []),
    {
      label: 'Information',
      title: 'Personal Info',
      icon: <ChangeInfo fillColor={'var(--body-icon-color)'} index={0} />,
    },
    ...(checkRole([ROLE.REGISTERED, ROLE.SPOUSE], userRole)
      ? [
          {
            label: 'Social',
            title: 'Social Links',
            icon: <Socialsvg fillColor={'var(--body-icon-color)'} index={0} />,
          },
        ]
      : []),
  ];

  useEffect(() => {
    const searchTab = tabsParams.get('tab');
    if (searchTab !== null) {
      setActiveTab(parseInt(searchTab, 10) || 0);
    }
  }, [tabsParams]);

  const handleTabChange = (value: React.SetStateAction<number>) => {
    if (value === activeTab) return;
    setActiveTab(value);
    if (value !== 0) {
      router.push(`/edit-profile/?tab=${value}`);
    } else {
      router.push('/edit-profile');
    }
  };

  useEffect(() => {
    if (_isEmpty(profileData)) dispatch(getProfileDetails(getDetails));
  }, []);

  useEffect(() => {
    if (_isEmpty(profileData) && profileError) serverErrorToast(profileError);
  }, [profileError, profileData]);

  return (
    <CardStyled>
      <Typography
        variant='h2'
        fontWeight={500}
        mb={2}
        color='var(--card-text-color)'
      >
        {t('My Account')}
      </Typography>
      <Stack
        direction={isMobile || isTablet ? 'column' : 'row'}
        spacing={{ md: 2, sm: 1 }}
        gap={isMobile || isTablet ? 2 : 3}
        sx={{ backgroundColor: 'var(--card-background-color)' }}
      >
        <Stack
          sx={{
            width: isMobile || isTablet ? '100%' : '280px',
            minHeight: 'max-content',
          }}
        >
          <CardStyled
            p={'24px 30px 24px 0px'}
            width={isMobile || isTablet ? '100%' : '280px'}
            height={'100%'}
            boxShadow='none'
            backgroundColor='var(--module-card-back-color)'
            mb='0'
          >
            <StyledTab
              className='tabicon'
              list={EDIT_PROFILE_TABS}
              activeTab={activeTab}
              alignItems='center'
              orientation='vertical'
              handleTabChange={handleTabChange}
              hoverEffect={false}
              mt={'0'}
              mb={'0'}
            />
          </CardStyled>
        </Stack>
        <CardStyled
          boxShadow='none'
          backgroundColor='var(--module-card-back-color)'
          mb='0'
          height={'100%'}
          p={isMobile || isTablet ? '14px' : '24px'}
        >
          <Typography variant='h2' fontWeight={500} className='headingtitle'>
            {t(EDIT_PROFILE_TABS[activeTab]?.title ?? '')}
          </Typography>
          <Box
            maxHeight={isMobile ? '445px' : 'auto'}
            className='overflow-y-auto'
          >
            {activeTab === 1 ? (
              <ResetPassword />
            ) : activeTab === 2 ? (
              lock_username == 0 ? (
                <ChangeUser />
              ) : (
                <Information />
              )
            ) : activeTab === 3 ? (
              lock_username == 0 ? (
                <Information />
              ) : (
                <Social />
              )
            ) : activeTab === 4 ? (
              <Social />
            ) : (
              <Fragment>
                <List>
                  {profileLoading ? (
                    <Grid container alignItems='center'>
                      <Grid size={{ xs: 0.9 }}>
                        <Skeleton
                          animation='wave'
                          variant='circular'
                          width={77}
                          height={77}
                        />
                      </Grid>
                      <Grid size={{ xs: 11 }}>
                        <Skeleton
                          animation='wave'
                          height={20}
                          width='20%'
                          sx={{ marginBottom: 1 }}
                        />
                        <Skeleton
                          animation='wave'
                          height={20}
                          width='20%'
                          sx={{ marginBottom: 1 }}
                        />
                      </Grid>
                    </Grid>
                  ) : (
                    <ListItem
                      disableGutters
                      sx={{
                        gap: '10px',
                        flexDirection: 'row',
                        zIndex: 2,
                      }}
                    >
                      <ListItemAvatar className='badge'>
                        <BadgeAvatars user={profileData} type='edit-profile' />
                      </ListItemAvatar>
                      <ListItemText
                        className='profile_name'
                        primary={profileData?.username}
                        secondary={profileData?.email}
                        slotProps={{
                          primary: {
                            sx: {
                              wordBreak: 'break-word',
                              fontSize: '1.125rem',
                            },
                          },
                          secondary: {
                            sx: {
                              wordBreak: 'break-word',
                              fontSize: '1rem',
                            },
                          },
                        }}
                      />
                    </ListItem>
                  )}
                </List>
                <UpdateProfile />
              </Fragment>
            )}
          </Box>
        </CardStyled>
      </Stack>
    </CardStyled>
  );
};

export default EditProfile;
