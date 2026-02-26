'use client';

// Libraries
import { Fragment, useState, useEffect } from 'react';
import Accordion from '@mui/material/Accordion';
import AccordionSummary from '@mui/material/AccordionSummary';
import AccordionDetails from '@mui/material/AccordionDetails';
import Typography from '@mui/material/Typography';
import { usePathname } from 'next/navigation';
import useMediaQuery from '@mui/material/useMediaQuery';
import Image from 'next/image';
import Box from '@mui/material/Box';
import Link from 'next/link';
import clsx from 'clsx';
import _map from 'lodash/map';
import _size from 'lodash/size';
import _find from 'lodash/find';
import _split from 'lodash/split';
import _includes from 'lodash/includes';

// Common Components
import HTMLText from '@/components/HTMLText';
import Input from '@/components/Input';
import { sidebarModuleList } from '@/utils/sidebarRoutes';

// Utils
import ROLE from '@common/constants/roles';
import {
  currentRoleIsSuperAdmin,
  customSearchByKeyPath,
  getUserFullName,
} from '@common/helpers/defaults';
import {
  SCREEN_SOLUTION,
  EMPTY_STRING,
  NULL,
} from '@common/constants/defaults';

// Icons
import { ZomoHealthLogoIcon, LogoutIcon } from '@/images/auth';
import { RightArrowIcon, UpArrowIcon, CircleIcon } from '@/images/sidebar';
import { SearchIcon } from '@/images/icons';

// Redux
import { useSelector, RootState } from '@/redux/store';

// Hook
import useAuth from '@/contexts/useAuth';

interface SidebarItem {
  id: string;
  title: string;
  path: string;
  icon?: React.ReactNode;
  authorized?: string[];
  physicianTypeId?: string[];
  autoExpand?: boolean;
  children?: SidebarItem[];
}

const MAX_SCROLL_ATTEMPTS = 10;

const NestedAccordion = ({
  userRole,
  expanded,
  handleChange,
  pathname,
  data,
  closeSidebarDrawer,
  setHighlightedTitle,
  searchMenu,
}: any) => {
  return _map({ data }, (item: any, index: number) => {
    const isActive = pathname === item.path || pathname.startsWith(item.path);
    const authorized = _includes(item?.authorized, userRole);
    const expandedIds = searchMenu
      ? item.autoExpand || false
      : expanded === item.id;
    return (
      authorized && (
        <Accordion
          key={item.id}
          expanded={expandedIds}
          onChange={handleChange(item.id)}
          className='nested-accordion'
        >
          <AccordionSummary
            aria-controls='panel-content'
            className={clsx(isActive && 'active')}
            id={item.id}
            expandIcon={
              <Fragment>
                {expandedIds ? (
                  <UpArrowIcon
                    color={
                      isActive
                        ? 'var(--color-sidebar-active-menu-text)'
                        : 'var(--color-sidebar-menu-text)'
                    }
                  />
                ) : (
                  <RightArrowIcon
                    color={
                      isActive
                        ? 'var(--color-sidebar-active-menu-text)'
                        : 'var(--color-sidebar-menu-text)'
                    }
                  />
                )}
              </Fragment>
            }
          >
            <Box className='flex-align-center'>
              <CircleIcon
                color={
                  isActive
                    ? 'var(--color-sidebar-active-menu-text)'
                    : 'var(--color-sidebar-menu-text)'
                }
              />

              <Typography
                fontSize={14}
                marginLeft={2}
                color={
                  isActive
                    ? 'var(--color-sidebar-active-menu-text)'
                    : 'var(--color-sidebar-menu-text)'
                }
              >
                {setHighlightedTitle(item)}
              </Typography>
            </Box>
          </AccordionSummary>
          {_map(item.children, (list: any, key: number) => {
            const isActiveSub =
              pathname === list.path || pathname.startsWith(list.path);
            const authorized = _includes(list?.authorized, userRole);
            return (
              authorized && (
                <Link
                  href={list.path}
                  key={list.id}
                  onClick={() => closeSidebarDrawer && closeSidebarDrawer()}
                  aria-label={list.title}
                >
                  <AccordionDetails
                    className={clsx(isActiveSub && 'active')}
                    id={list.id}
                  >
                    <Box className='flex-align-center'>
                      <CircleIcon
                        color={
                          isActiveSub
                            ? 'var(--color-sidebar-active-menu-text)'
                            : 'var(--color-sidebar-menu-text)'
                        }
                      />
                      <Typography
                        fontSize={14}
                        marginLeft={2}
                        color={
                          isActiveSub
                            ? 'var(--color-sidebar-active-menu-text)'
                            : 'var(--color-sidebar-menu-text)'
                        }
                      >
                        {setHighlightedTitle(list)}
                      </Typography>
                    </Box>
                  </AccordionDetails>
                </Link>
              )
            );
          })}
        </Accordion>
      )
    );
  });
};

const Sidebar = ({ className, closeSidebarDrawer }: any) => {
  const pathname = usePathname();
  const { logout, user, userRole } = useAuth();
  const isMobileToLaptop = useMediaQuery(SCREEN_SOLUTION.MOBILE_TO_LAPTOP);

  const { tableFilter } = useSelector(
    (state: RootState) => state.commonReducer
  );

  const [expanded, setExpanded] = useState<string | boolean>(false);
  const [expandedSub, setExpandedSub] = useState<string | boolean>(false);
  const [searchMenu, setSearchMenu] = useState<string>(EMPTY_STRING);

  const handleChange = (panel: string) => (event: any, isExpanded: boolean) => {
    setExpanded(isExpanded ? panel : false);
  };

  const handleChangeSub =
    (panel: string) => (event: any, isExpanded: boolean) => {
      setExpandedSub(isExpanded ? panel : false);
    };

  const scrollToMenuItem = (id: string | undefined, attempts = 0) => {
    if (!id || attempts > MAX_SCROLL_ATTEMPTS) return;

    const section = document.getElementById('menus-section');
    const element = document.getElementById(id);

    if (section && element) {
      const offsetTop = element.getBoundingClientRect().top + window.scrollY;
      section.scrollTo({
        top: offsetTop - (isMobileToLaptop ? 0 : 300),
        behavior: 'smooth',
      });
    } else {
      // Retry on next frame if not available yet
      requestAnimationFrame(() => scrollToMenuItem(id, attempts + 1));
    }
  };

  const setActiveMenu = () => {
    const pathSplit = _split(pathname, '/');

    const findActive: any = _find(
      sidebarModuleList,
      (item: any) =>
        _includes(item?.authorized, userRole) &&
        item.path === `/${pathSplit[1]}`
    );

    setExpanded(findActive?.id);

    const findActiveSub: any = _find(
      findActive?.children,
      (item: any) =>
        _includes(item?.authorized, userRole) &&
        item.path === `/${pathSplit[1]}/${pathSplit[2]}`
    );

    setExpandedSub(findActiveSub?.id);

    const activeId = findActiveSub?.id || findActive?.id;
    scrollToMenuItem(activeId);
  };

  useEffect(() => {
    setActiveMenu();
  }, []);

  const filteredList = customSearchByKeyPath(
    sidebarModuleList,
    searchMenu,
    'title'
  );

  useEffect(() => {
    if (searchMenu) {
      const expandedIds: string[] = [];
      const collectExpanded = (items: SidebarItem[]) => {
        items.forEach((it) => {
          if (it.autoExpand) expandedIds.push(it.id);
          if (it.children) collectExpanded(it.children);
        });
      };
      collectExpanded(filteredList);
      if (expandedIds.length && expandedIds[0] !== undefined)
        setExpanded(expandedIds[0]);
    } else {
      setActiveMenu();
    }
  }, [searchMenu, filteredList]);

  const setHighlightedTitle = (item: any) => {
    return item?.highlighted ? (
      <HTMLText text={item?.highlighted} />
    ) : (
      item?.title
    );
  };

  const showSearchField = _includes(
    [
      ROLE.SUPER_ADMIN,
      ROLE.GLOBAL_CLIENT_ENGAGEMENT_MANAGER,
      ROLE.CLIENT_ENGAGEMENT_MANAGER,
    ],
    userRole
  );

  return (
    <Box className={clsx('sidebar-section', className)}>
      <Box className='logo-section'>
        <ZomoHealthLogoIcon />
        <LogoutIcon onClick={() => logout(user?.email)} />
      </Box>
      <Box className='user-detail-section'>
        <Box className='flex-align-center'>
          <Image
            src={
              currentRoleIsSuperAdmin(userRole)
                ? '/images/auth/admin_logo.png'
                : user?.profile_image || '/images/auth/user.png'
            }
            alt='Profile Image'
            width={50}
            height={50}
            className={clsx(
              !currentRoleIsSuperAdmin(userRole) && 'profile-image'
            )}
            priority
          />
          <Box marginLeft={1.7}>
            <Typography color='var(--color-white)' textTransform='capitalize'>
              {getUserFullName(user?.full_name, user?.email)}
            </Typography>
            <Typography
              fontSize={10}
              color='var(--color-gray)'
              lineHeight={'14px'}
            >
              {user?.role?.title}
            </Typography>
          </Box>
        </Box>
      </Box>
      {showSearchField && (
        <Box className='search-section'>
          <Input
            type='text'
            name='searchMenu'
            value={searchMenu}
            placeHolder='Search...'
            showStartIcon={<SearchIcon />}
            onChange={(value: string) => setSearchMenu(value)}
            backgroundColor='var(--color-sidebar-hover-menu-background)'
            borderColor='var(--color-sidebar-hover-menu-background)'
            textColor='var(--color-sidebar-active-menu-text)'
            iconColor='var(--color-sidebar-active-menu-text)'
            radius={6}
            height={40}
          />
        </Box>
      )}
      <Box
        className={clsx('menus-section', showSearchField && 'with-search')}
        id='menus-section'
      >
        {_map(filteredList, (item: any, index: number) => {
          const isActive =
            pathname === item.path || pathname.startsWith(item.path);
          const authorized = _includes(item?.authorized, userRole);
          const physicianTypeId = _includes(
            item?.physicianTypeId,
            user?.physiciantype_id
          );
          const expandedIds = searchMenu
            ? item.autoExpand || false
            : expanded === item.id;
          return (
            (authorized ||
              (userRole === ROLE.PHYSICIAN && physicianTypeId)) && (
              <Accordion
                key={item.id}
                expanded={expandedIds}
                onChange={handleChange(item.id)}
              >
                <Link
                  href={!item.children ? item.path : '#'}
                  aria-label={item.title}
                  onClick={() =>
                    closeSidebarDrawer && !item.children && closeSidebarDrawer()
                  }
                >
                  <AccordionSummary
                    aria-controls='panel-content'
                    className={clsx(isActive && 'active')}
                    id={item.id}
                    expandIcon={
                      item.children && (
                        <Fragment>
                          {expandedIds ? (
                            <UpArrowIcon
                              color={
                                isActive
                                  ? 'var(--color-sidebar-active-menu-text)'
                                  : 'var(--color-sidebar-menu-text)'
                              }
                            />
                          ) : (
                            <RightArrowIcon
                              color={
                                isActive
                                  ? 'var(--color-sidebar-active-menu-text)'
                                  : 'var(--color-sidebar-menu-text)'
                              }
                            />
                          )}
                        </Fragment>
                      )
                    }
                  >
                    <Box display='flex' alignItems='center' className='icons'>
                      {item.icon}
                      <Typography
                        fontSize={14}
                        color={
                          isActive
                            ? 'var(--color-sidebar-active-menu-text)'
                            : 'var(--color-sidebar-menu-text)'
                        }
                        marginLeft={1.6}
                      >
                        {setHighlightedTitle(item)}
                      </Typography>
                    </Box>
                  </AccordionSummary>
                </Link>
                {_map(item.children, (list: any, key: number) => {
                  const isActiveSub =
                    pathname === list.path || pathname.startsWith(list.path);
                  const authorized = _includes(list?.authorized, userRole);
                  return (
                    authorized && (
                      <Fragment key={list.id}>
                        {list.children ? (
                          <NestedAccordion
                            userRole={userRole}
                            expanded={expandedSub}
                            handleChange={handleChangeSub}
                            pathname={pathname}
                            data={list}
                            closeSidebarDrawer={closeSidebarDrawer}
                            tableFilter={tableFilter}
                            setHighlightedTitle={setHighlightedTitle}
                            searchMenu={searchMenu}
                          />
                        ) : (
                          <Link
                            href={list.path}
                            aria-label={list.title}
                            onClick={() =>
                              closeSidebarDrawer && closeSidebarDrawer()
                            }
                          >
                            <AccordionDetails
                              className={clsx(isActiveSub && 'active')}
                              id={list.id}
                            >
                              <Box display='flex' alignItems='center'>
                                <CircleIcon
                                  color={
                                    isActiveSub
                                      ? 'var(--color-sidebar-active-menu-text)'
                                      : 'var(--color-sidebar-menu-text)'
                                  }
                                />
                                <Typography
                                  fontSize={14}
                                  marginLeft={2}
                                  color={
                                    isActiveSub
                                      ? 'var(--color-sidebar-active-menu-text)'
                                      : 'var(--color-sidebar-menu-text)'
                                  }
                                >
                                  {setHighlightedTitle(list)}
                                </Typography>
                              </Box>
                            </AccordionDetails>
                          </Link>
                        )}
                      </Fragment>
                    )
                  );
                })}
              </Accordion>
            )
          );
        })}
      </Box>
    </Box>
  );
};

export default Sidebar;
