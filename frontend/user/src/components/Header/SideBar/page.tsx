'use client';

import CloseIcon from '@mui/icons-material/Close';
import List from '@mui/material/List';
import ListItemButton from '@mui/material/ListItemButton';
import ExpandLess from '@mui/icons-material/ExpandLess';
import ExpandMore from '@mui/icons-material/ExpandMore';
import Avatar from '@mui/material/Avatar';
import Badge from '@mui/material/Badge';
import BottomNavigation from '@mui/material/BottomNavigation';
import Divider from '@mui/material/Divider';
import ListItem from '@mui/material/ListItem';
import Box from '@mui/material/Box';
import Stack from '@mui/material/Stack';
import { Fragment, useEffect, useState } from 'react';
import { orgNavData } from '../navdata';
import { EMPTY_STRING } from '@common/constants/defaults';
import ROLE from '@common/constants/roles';
import useAuth from '@/contexts/useAuth';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import Typography from '@mui/material/Typography';
import { LogoutIcon } from '@/images/header';
import EditIcon from '@mui/icons-material/Edit';
import styled from '@emotion/styled';
import { useRouter } from 'next/navigation';
import NavbarMenuFilter from '../NavbarMenuFilter';
import { RootState, useSelector } from '@/redux/store';
import FallbackImage from '@/components/FallBackImage';
import { useTranslation } from '@/contexts/LangContext';
import { checkRole } from '@common/helpers/defaults';
import _map from 'lodash/map';
import _isEmpty from 'lodash/isEmpty';
import _filter from 'lodash/filter';
import { getActivePlugins } from '@/utils/localStorage';
import CompanyLogo from '@/components/CompanyLogo';

const SmallAvatar = styled(Avatar)`
  width: 16px !important;
  height: 16px !important;
  border: 1px solid #bdbdbd;
  background-color: var(--primary-button-background-color) !important;
  cursor: pointer;
`;

const LeftSideBar = ({ handleClose }: { handleClose: () => void }) => {
  const { t } = useTranslation();
  const { matchedTitlesMap, navData, filterActiveNavItems } =
    NavbarMenuFilter();
  const { theme } = useSelector((state: RootState) => state.commonSlice);
  const { pluginData: activePlugins } = useSelector(
    (state: RootState) => state.UserPlugin
  );
  const { userRole, logout, user } = useAuth();
  const pathname = usePathname().split('/');
  const router = useRouter();
  const [navbarData, setNavbarData] = useState<any[]>([]);
  const [submenuOpen, setSubmenuOpen] = useState<number | null>(null);
  const [subsubmenuOpen, setSubsubmenuOpen] = useState<number | null>(null);

  const handleSubmenuToggle = (id: number) => {
    if (submenuOpen === id) {
      setSubmenuOpen(null);
      setSubsubmenuOpen(null);
    } else {
      setSubmenuOpen(id);
      setSubsubmenuOpen(null);
    }
  };

  const handleSubsubmenuToggle = (id: number) => {
    if (subsubmenuOpen === id) {
      setSubsubmenuOpen(null);
    } else {
      setSubsubmenuOpen(id);
    }
  };

  const renderExpandIcon = (itemId: number, isSubmenu: boolean) => {
    if (isSubmenu) {
      return submenuOpen === itemId ? <ExpandLess /> : <ExpandMore />;
    } else {
      return subsubmenuOpen === itemId ? <ExpandLess /> : <ExpandMore />;
    }
  };

  useEffect(() => {
    const navbarData = checkRole([ROLE.REGISTERED, ROLE.SPOUSE], userRole)
      ? navData
      : _isEmpty(activePlugins)
      ? filterActiveNavItems(orgNavData, getActivePlugins())
      : filterActiveNavItems(orgNavData, activePlugins);

    setNavbarData(navbarData);
  }, [activePlugins, navData]);

  useEffect(() => {
    if (navbarData) {
      const activeItem = _filter(navbarData, (item) =>
        pathname.includes(item?.slug)
      )?.[0];

      if (!_isEmpty(activeItem?.submenu)) {
        setSubmenuOpen(activeItem?.id);
        const activeSubmenu = _filter(activeItem?.submenu, (subItem) =>
          pathname.includes(subItem?.slug)
        )?.[0];
        if (!_isEmpty(activeSubmenu?.subsubmenu)) {
          setSubsubmenuOpen(activeSubmenu?.id);
        }
      }
    }
  }, [navbarData]);

  return (
    <Fragment>
      <Stack
        direction='row'
        justifyContent={'space-between'}
        alignItems={'center'}
        padding={3}
      >
        <CompanyLogo />
        <CloseIcon
          onClick={handleClose}
          sx={{ float: 'right', cursor: 'pointer' }}
          color='inherit'
        />
      </Stack>

      <List
        sx={{
          height: 'calc(100% - 165px)',
          overflowY: 'auto',
          py: 0,
          width: '100%',
        }}
      >
        {_map(navbarData, (item: any) => (
          <ListItem
            key={item.id}
            sx={{
              p: 0,
              flexDirection: 'column',
            }}
          >
            {item?.submenu || item?.subsubmenu ? (
              <ListItemButton
                className='width-100'
                sx={{
                  px: 3,
                  justifyContent: 'space-between',
                  color:
                    item?.slug && pathname.includes(item?.slug)
                      ? 'var(--primary-button-background-color)'
                      : 'var(--body-text-color)',
                }}
                onClick={() => {
                  if (item.path) {
                    handleClose();
                  }
                  handleSubmenuToggle(item.id);
                }}
              >
                {checkRole([ROLE.REGISTERED, ROLE.SPOUSE], userRole)
                  ? t(
                      `${item.title}_${user?.org_id}`,
                      matchedTitlesMap[item?.title] || item?.title
                    )
                  : t(item.title)}
                {item.submenu && renderExpandIcon(item.id, true)}
              </ListItemButton>
            ) : (
              <Link
                className='width-100'
                href={
                  item?.submenu || item?.subsubmenu
                    ? EMPTY_STRING
                    : item?.path || EMPTY_STRING
                }
              >
                <ListItemButton
                  sx={{
                    px: 3,
                    justifyContent: 'space-between',
                    color:
                      item?.slug && pathname.includes(item?.slug)
                        ? 'var(--primary-button-background-color)'
                        : 'var(--body-text-color)',
                  }}
                  onClick={() => {
                    if (item.path) {
                      handleClose();
                    }
                    handleSubmenuToggle(item.id);
                  }}
                >
                  {checkRole([ROLE.REGISTERED, ROLE.SPOUSE], userRole)
                    ? t(
                        `${item.title}_${user?.org_id}`,
                        matchedTitlesMap[item?.title] || item?.title
                      )
                    : t(item.title)}
                  {item.submenu && renderExpandIcon(item.id, true)}
                </ListItemButton>
              </Link>
            )}
            {item.submenu && submenuOpen === item.id && (
              <List
                sx={{
                  width: '100%',
                  py: 0,
                  pl: 2,
                  listStyleType: 'disc',
                  listStylePosition: 'inside',
                }}
              >
                {_map(item.submenu, (subItem: any) => (
                  <ListItem
                    key={subItem.id}
                    sx={{
                      p: 0,
                      flexDirection: 'column',
                    }}
                  >
                    <Link
                      className='width-100'
                      href={
                        subItem?.submenu || subItem?.subsubmenu
                          ? EMPTY_STRING
                          : subItem.path || EMPTY_STRING
                      }
                    >
                      <ListItemButton
                        sx={{
                          justifyContent: 'space-between',
                          width: '100%',
                          color:
                            subItem?.slug && pathname.includes(subItem?.slug)
                              ? 'var(--primary-button-background-color)'
                              : '#828486',
                        }}
                        onClick={() => {
                          if (subItem.path) {
                            handleClose();
                          }
                          if (subItem.subsubmenu) {
                            handleSubsubmenuToggle(subItem.id);
                          }
                        }}
                      >
                        {checkRole([ROLE.REGISTERED, ROLE.SPOUSE], userRole)
                          ? t(
                              `${subItem.title}_${user?.org_id}`,
                              matchedTitlesMap[subItem?.title] || subItem?.title
                            )
                          : t(subItem.title)}
                        {subItem.subsubmenu &&
                          renderExpandIcon(subItem.id, false)}
                      </ListItemButton>
                    </Link>

                    {subItem.subsubmenu && subsubmenuOpen === subItem.id && (
                      <List
                        sx={{
                          width: '100%',
                          py: 0,
                          pl: 2,
                          listStyleType: 'disc',
                          listStylePosition: 'inside',
                        }}
                      >
                        {_map(subItem.subsubmenu, (subsubItem: any) => (
                          <ListItem
                            key={subsubItem.id}
                            sx={{
                              p: 0,
                              flexDirection: 'column',
                            }}
                          >
                            {subsubItem?.subsubmenu ? (
                              <ListItemButton
                                className='width-100'
                                sx={{
                                  justifyContent: 'space-between',
                                  width: '100%',
                                  color:
                                    subsubItem?.slug &&
                                    pathname.includes(subsubItem?.slug)
                                      ? 'var(--primary-button-background-color)'
                                      : '#828486',
                                }}
                                onClick={() => {
                                  if (subsubItem.path) {
                                    handleClose();
                                  }
                                }}
                              >
                                {checkRole(
                                  [ROLE.REGISTERED, ROLE.SPOUSE],
                                  userRole
                                )
                                  ? t(
                                      matchedTitlesMap[subsubItem.title] ||
                                        subsubItem.title
                                    )
                                  : t(subsubItem.title)}
                              </ListItemButton>
                            ) : (
                              <Link
                                className='width-100'
                                href={
                                  subsubItem?.subsubmenu
                                    ? EMPTY_STRING
                                    : subsubItem.path || EMPTY_STRING
                                }
                              >
                                <ListItemButton
                                  sx={{
                                    color:
                                      subsubItem?.slug &&
                                      pathname.includes(subsubItem?.slug)
                                        ? 'var(--primary-button-background-color)'
                                        : '#828486',
                                    display: 'list-item',
                                  }}
                                  onClick={() => {
                                    if (subsubItem.path) {
                                      handleClose();
                                    }
                                  }}
                                >
                                  {checkRole(
                                    [ROLE.REGISTERED, ROLE.SPOUSE],
                                    userRole
                                  )
                                    ? t(
                                        `${subsubItem.title}_${user?.org_id}`,
                                        matchedTitlesMap[subsubItem?.title] ||
                                          subsubItem?.title
                                      )
                                    : t(subsubItem.title)}
                                </ListItemButton>
                              </Link>
                            )}
                          </ListItem>
                        ))}
                      </List>
                    )}
                  </ListItem>
                ))}
              </List>
            )}
          </ListItem>
        ))}
      </List>
      <BottomNavigation
        sx={{
          width: '280px',
          position: 'fixed',
          bottom: 0,
          left: 0,
          justifyContent: 'space-between',
          alignItems: 'center',
          padding: '18px 24px',
          flexDirection: 'column',
          height: 'auto',
          gap: '13px',
          backgroundColor: 'transparent',
        }}
      >
        <Divider
          sx={{
            width: '100%',
            borderColor: 'rgb(130 132 134 / 50%)',
          }}
        />
        <Box
          display={'flex'}
          width={'100%'}
          justifyContent={'space-between'}
          alignItems={'center'}
        >
          <Box
            display={'flex'}
            gap={'10px'}
            justifyContent={'space-between'}
            alignItems={'center'}
          >
            <Badge
              sx={{
                cursor: 'pointer',
              }}
              overlap='circular'
              onClick={() => {
                handleClose();
                router.push('/edit-profile');
              }}
              anchorOrigin={{
                vertical: 'bottom',
                horizontal: 'right',
              }}
              badgeContent={
                <SmallAvatar>
                  <EditIcon
                    sx={{
                      width: '10px',
                      height: '10px',
                      color: 'white',
                    }}
                  />
                </SmallAvatar>
              }
            >
              <FallbackImage
                // key={user?.profile_image}
                src={user?.profile_image}
                fallbackSrc={'/images/logo/company/avatar_0001.png'}
                fallbackSrcSize={{ width: 40, height: 40 }}
                alt='Profile Image'
                width={40}
                height={40}
                sx={{
                  cursor: 'pointer',
                  borderRadius: '50%',
                  objectFit: 'cover',
                  width: '40px',
                  height: '40px',
                }}
              />
            </Badge>
            <Typography fontWeight={500} className='hideThis'>
              {user?.full_name}
            </Typography>
          </Box>

          <Box
            sx={{ cursor: 'pointer' }}
            onClick={() => {
              logout(user?.email);
            }}
          >
            <LogoutIcon fillColor='var(--primary-button-background-color)' />
          </Box>
        </Box>
      </BottomNavigation>
    </Fragment>
  );
};

export default LeftSideBar;
