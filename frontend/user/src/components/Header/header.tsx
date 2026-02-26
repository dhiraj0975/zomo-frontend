'use client';

import Drawer from '@mui/material/Drawer';
import CssBaseline from '@mui/material/CssBaseline';
import AppBar from '@mui/material/AppBar';
import IconButton from '@mui/material/IconButton';
import Skeleton from '@mui/material/Skeleton';
import Stack from '@mui/material/Stack';
import useMediaQuery from '@mui/material/useMediaQuery';

import {
  Fragment,
  useEffect,
  useLayoutEffect,
  useMemo,
  useRef,
  useState,
} from 'react';
import LeftSideBar from './SideBar/page';
import './headerCss.css';
import Link from 'next/link';
import _map from 'lodash/map';
import NavbarMenu from './NavBar/navbarMenu';
import LanguageDropdown from './NavBar/LanguageDropdown';
import NotificationDropdown from './NavBar/NotificationDropdown';
import ThemeToggleDropdown from './NavBar/ThemeToggleDropdown';
import ProfileDropdown from './NavBar/ProfileDropdown';
import SpouseModel from './NavBar/spouse';
import Chat from './NavBar/Chat';
import Activities from './NavBar/Activitiessidebar';
import useAuth from '@/contexts/useAuth';
import Container from '../Container';
import { SCREEN_SOLUTION } from '@common/constants/defaults';
import ROLE from '@common/constants/roles';

import NavbarMenuFilter from './NavbarMenuFilter';
import { orgNavData, brokerAdminNavData } from './navdata';
import _forEach from 'lodash/forEach';
import _isEmpty from 'lodash/isEmpty';
import _includes from 'lodash/includes';

import {
  getActivePlugins,
  getCompanySettings,
  getUserMeta,
} from '@/utils/localStorage';
import _isEqual from 'lodash/isEqual';
import { dispatch, RootState, useSelector } from '@/redux/store';
import { SidebarSvg } from '@/images/header';
import Box from '@mui/material/Box';
import { BROKER_ADMIN_ROUTE, ORG_ROUTE } from '@/utils/routeConstant';
import {
  fetchVerificationList,
  setShowActivities,
  setVerificationListFetched,
} from '@/redux/slices/pluginSlice';
import { useServerToast } from '@/utils/serverError';
import { checkRole } from '@common/helpers/defaults';
import { useApiQueries } from '@/api';
import CompanyLogo from '../CompanyLogo';
import { useTranslation } from '@/contexts/LangContext';

const drawerWidth = 280;

const Header: React.FC = () => {
  const { getListQuery } = useApiQueries();
  const {
    filterActiveNavItems,
    filterBrokerNavItems,
    navData,
    dataManagerList,
  } = NavbarMenuFilter();
  const { langLoading } = useTranslation();
  const { theme } = useSelector((state: RootState) => state.commonSlice);
  const { user, userRole, companySettings } = useAuth();
  const serverErrorToast = useServerToast();
  const isMobile = useMediaQuery(SCREEN_SOLUTION.MOBILE);
  const isTablet = useMediaQuery(SCREEN_SOLUTION.TABLET);
  const isLaptop = useMediaQuery(SCREEN_SOLUTION.LAPTOP);
  const [mobileOpen, setMobileOpen] = useState(false);
  const containerRef = useRef<any>(null);
  const [showButton, setShowButton] = useState(false);
  const [customName, setCustomName] = useState('');
  const [hiddenItems, setHiddenItems] = useState<any[]>([]);
  const navBarWidth = useRef<number>(0);
  const headerContainer = useRef<any>(null);
  const { loginPopupStatus: popupStatus, championSettings } = useSelector(
    (state: RootState) => state.commonSlice,
  );
  const { themeSettings } = useSelector((state) => state.themeSettings);

  const { widgetStatusLoading, widgetStatusData, widgetStatusMessage } =
    useSelector((state: RootState) => state.dashboardReducer);

  const {
    pluginData: activePlugins,
    sideMenuData,
    verificationListLoading,
    verificationListData,
    verificationListError,
    verificationListFetched,
    pluginLoading,
    sideMenuLoading,
    healthFormLoading,
    headerLoading,
    showActivities,
  } = useSelector((state: RootState) => state.UserPlugin);
  const [logoLoading, setLogoLoading] = useState(true);
  const loginPopupStatus =
    checkRole([ROLE.REGISTERED, ROLE.SPOUSE], userRole) && popupStatus;
  const userMeta = getUserMeta();
  const widget_Status: any = widgetStatusData;
  const skeletonCount = isLaptop ? 4 : 5;

  const findSubmenuDetails = () => {
    let found = false;
    if (!_isEmpty(dataManagerList)) {
      _forEach(dataManagerList, (menuItem) => {
        if (
          menuItem?.Mainmenuname === 'Activities' &&
          menuItem?.Mainmenuhideshow === '1'
        ) {
          found = true;
        }
      });
    } else if (
      _isEmpty(dataManagerList) &&
      _includes(activePlugins, 'Incentive')
    ) {
      found = true;
    }

    dispatch(setShowActivities(found));
  };
  useEffect(() => {
    findSubmenuDetails();
  }, [dataManagerList, activePlugins]);
  const spouseModel = getCompanySettings();
  let navbarDataMenu: any[] = [];
  if (checkRole([ROLE.REGISTERED, ROLE.SPOUSE], userRole)) {
    navbarDataMenu = navData;
  } else if (
    checkRole([ROLE.BROKER_ADMIN, ROLE.BROKER, ROLE.REGIONAL_ADMIN], userRole)
  ) {
    navbarDataMenu = filterBrokerNavItems(brokerAdminNavData);
  } else {
    const plugins = _isEmpty(activePlugins)
      ? getActivePlugins()
      : activePlugins;
    navbarDataMenu = filterActiveNavItems(orgNavData, plugins);
  }

  useEffect(() => {
    if (
      _isEmpty(verificationListData) &&
      !verificationListFetched &&
      checkRole([ROLE.REGISTERED, ROLE.SPOUSE], userRole)
    ) {
      dispatch(fetchVerificationList(getListQuery));
    }
  }, [verificationListData, verificationListFetched, userRole, getListQuery]);

  useEffect(() => {
    if (_isEmpty(verificationListData) && verificationListError) {
      serverErrorToast(verificationListError);
      dispatch(setVerificationListFetched(false));
    }
  }, [verificationListData, verificationListError]);

  const calculateHiddenItems = () => {
    const container = containerRef.current;
    if (!container) return;

    const header = document.querySelector('header')?.offsetWidth || 1600;
    const logo = document.getElementById('logo')?.offsetWidth || 200;
    const viewMore = document.getElementById('viewMore')?.offsetWidth || 140;
    const navbarActions =
      document.getElementById('navbarActions')?.offsetWidth || 200;

    navBarWidth.current = header - logo - viewMore - navbarActions - 90;
    let widthSoFar = 0;
    const hidden: any[] = [];
    const containerChildren = container?.children as HTMLCollection;
    // First loop to determine hidden items
    navbarDataMenu.forEach((_: any, index: number) => {
      const child = containerChildren?.[index] as HTMLElement;
      const childWidth = child?.offsetWidth ? child?.offsetWidth + 30 : 170;
      widthSoFar += childWidth;
      if (widthSoFar > navBarWidth.current) {
        hidden.push(navbarDataMenu[index]);
      }
    });

    // If the visibility state has changed, update hiddenItems
    // if (
    //   hidden.length !== hiddenItems.length ||
    //   hidden.some((item, index) => item !== hiddenItems[index])
    // ) {
    //   setHiddenItems(hidden);
    // }
    setHiddenItems((prev) => (_isEqual(prev, hidden) ? prev : hidden));
  };

  const prevListRef = useRef(navbarDataMenu);
  const prevLoadingRef = useRef(headerLoading);
  const prevLangLoadingRef = useRef(langLoading);

  useEffect(() => {
    const prevList = prevListRef.current;
    const currentList = navbarDataMenu;
    const listChanged = !_isEqual(prevList, currentList);
    const isRegisteredOrSpouse = checkRole(
      [ROLE.REGISTERED, ROLE.SPOUSE],
      userRole,
    );
    const langLoadingChanged = isRegisteredOrSpouse
      ? !langLoading && prevLangLoadingRef?.current
      : false;

    const wasLoading = prevLoadingRef.current;
    const isLoadingFinished = wasLoading && !headerLoading;

    if (
      (listChanged || isLoadingFinished || langLoadingChanged) &&
      currentList.length > 0
    ) {
      calculateHiddenItems();
    }

    // Update refs with current values
    prevListRef.current = currentList;
    prevLoadingRef.current = headerLoading;
    prevLangLoadingRef.current = langLoading;
  }, [navbarDataMenu, headerLoading, langLoading]);

  useLayoutEffect(() => {
    const container = containerRef.current;

    if (
      container &&
      container?.scrollWidth &&
      container?.clientWidth &&
      !showButton
    ) {
      setShowButton(true);
      calculateHiddenItems();
    } else if (
      !(container && container?.scrollWidth && container?.clientWidth) &&
      showButton
    ) {
      setShowButton(false);
    }

    window.addEventListener('resize', calculateHiddenItems);

    return () => {
      window.removeEventListener('resize', calculateHiddenItems);
    };
  }, [navbarDataMenu]);

  const handleDrawerToggle = () => setMobileOpen((prev) => !prev);

  const renderSkeleton = (width: string, height: string, mr?: string) => (
    <Skeleton
      variant='rectangular'
      width={width}
      height={height}
      sx={{ borderRadius: '16px', mr: mr }}
    >
      <Box />
    </Skeleton>
  );

  const filteredNavbarData = useMemo(
    () =>
      navbarDataMenu.filter(
        (item: { id: any }) =>
          !hiddenItems.some((hiddenItem) => hiddenItem?.id === item?.id),
      ),
    [navbarDataMenu, hiddenItems],
  );

  return (
    <Fragment>
      <CssBaseline />
      <AppBar
        component={'div'}
        className={'MuiAppBarrootscroll'}
        color='inherit'
        ref={headerContainer}
        id='header'
        sx={{
          boxShadow: 'none !important',
        }}
      >
        <Container
          component='header'
          sx={{
            padding: '0px !important',
          }}
        >
          <Stack
            direction='row'
            alignItems='center'
            width='100%'
            position='relative'
          >
            <Stack
              direction='row'
              alignItems='center'
              width='100%'
              display={isMobile || isTablet ? 'flex' : 'none'}
            >
              <IconButton
                sx={{ p: '0.5rem', width: '2.5rem', height: '2.5rem' }}
                onClick={handleDrawerToggle}
              >
                <SidebarSvg fillColor='var(--module-card-light-text-color)' />
              </IconButton>
            </Stack>
            <Stack
              direction='row'
              alignItems='center'
              width='100%'
              display={!isTablet && !isMobile ? 'flex' : 'none'}
            >
              {loginPopupStatus ? (
                renderSkeleton('190px', '40px', '16px')
              ) : (
                <Link
                  href={
                    checkRole([ROLE.REGISTERED, ROLE.SPOUSE], userRole)
                      ? '/dashboard'
                      : checkRole(
                            [
                              ROLE.BROKER_ADMIN,
                              ROLE.BROKER,
                              ROLE.REGIONAL_ADMIN,
                            ],
                            userRole,
                          )
                        ? BROKER_ADMIN_ROUTE.DASHBOARD
                        : ORG_ROUTE.DASHBOARD
                  }
                  id='logo'
                  className='display-flex'
                >
                  <CompanyLogo />
                </Link>
              )}
              {loginPopupStatus || headerLoading ? (
                <Stack direction={'row'} ml={'3.75rem'}>
                  {_map([...Array(skeletonCount)], (_, index) => (
                    <Fragment key={index}>
                      {renderSkeleton('6.5rem', '55px', '16px')}
                    </Fragment>
                  ))}
                </Stack>
              ) : (
                <NavbarMenu
                  navbarData={filteredNavbarData}
                  hiddenItems={hiddenItems}
                  containerRef={containerRef}
                  ref={containerRef}
                />
              )}
            </Stack>
            <Box id='navbarActions'>
              <Stack direction='row' alignItems='center' gap='0.875rem'>
                {loginPopupStatus
                  ? renderSkeleton('30px', '30px')
                  : // _includes(activePlugins, 'Languagetext') && //https://linear.app/zomo-health/issue/ZOMO-387/translation-issue-user-side
                    companySettings?.is_internationalization === 1 && (
                      <LanguageDropdown />
                    )}

                {loginPopupStatus
                  ? renderSkeleton('30px', '30px')
                  : checkRole([ROLE.REGISTERED, ROLE.SPOUSE], userRole) &&
                    _includes(activePlugins, 'Chat') && <Chat />}
                {loginPopupStatus
                  ? renderSkeleton('30px', '30px')
                  : checkRole([ROLE.REGISTERED, ROLE.SPOUSE], userRole) &&
                    spouseModel?.spouse_widget === 1 &&
                    widget_Status?.spouseregistration === '1' && (
                      <SpouseModel />
                    )}
                {loginPopupStatus ? (
                  renderSkeleton('30px', '30px')
                ) : (
                  <NotificationDropdown />
                )}
                {loginPopupStatus
                  ? renderSkeleton('30px', '30px')
                  : checkRole([ROLE.REGISTERED, ROLE.SPOUSE], userRole) &&
                    _includes(activePlugins, 'Incentive') &&
                    !headerLoading &&
                    showActivities && <Activities />}
                {loginPopupStatus
                  ? renderSkeleton('30px', '30px')
                  : user?.userHaveChampion
                    ? championSettings?.theme_setting?.enable_theme_mode ===
                        1 && <ThemeToggleDropdown />
                    : themeSettings?.enable_theme_mode === 1 && (
                        <ThemeToggleDropdown />
                      )}
                {!isTablet &&
                  !isMobile &&
                  (loginPopupStatus ? (
                    renderSkeleton('50px', '50px')
                  ) : (
                    <ProfileDropdown />
                  ))}
              </Stack>
            </Box>
          </Stack>
        </Container>
        {(isMobile || isTablet) && (
          <Box
            component='nav'
            sx={{ width: { sm: drawerWidth }, flexShrink: { sm: 0 } }}
            aria-label='mailbox folders'
          >
            <Drawer
              variant='temporary'
              open={mobileOpen}
              onClose={handleDrawerToggle}
              sx={{
                '& .MuiDrawer-paper': {
                  boxSizing: 'border-box',
                  minWidth: 280,
                  backgroundColor: 'var(--card-background-color)',
                  borderTopRightRadius: '50px',
                  color: 'inherit',
                },
              }}
            >
              <LeftSideBar handleClose={handleDrawerToggle} />
            </Drawer>
          </Box>
        )}
      </AppBar>
    </Fragment>
  );
};

export default Header;
