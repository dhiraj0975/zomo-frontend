import useAuth from '@/contexts/useAuth';
import { useServerToast } from '@/utils/serverError';
import { useEffect, useState } from 'react';
import navdata from './navdata';
import { EMPTY_STRING, NULL, UNDEFINED } from '@common/constants/defaults';
import ROLE from '@common/constants/roles';
import _map from 'lodash/map';
import _isEmpty from 'lodash/isEmpty';
import _filter from 'lodash/filter';
import _includes from 'lodash/includes';
import _some from 'lodash/some';
import _chain from 'lodash/chain';
import _forEach from 'lodash/forEach';
import _find from 'lodash/find';
import _concat from 'lodash/concat';
import _uniqBy from 'lodash/uniqBy';
import { ORG_ROUTE } from '@/utils/routeConstant';
import {
  fetchHealthForms,
  getTabSettings,
  getUserMeta,
} from '@/utils/localStorage';
import { RootState, useSelector } from '@/redux/store';
interface NavDataItem {
  slug?: any;
  id: number;
  title: string;
  path?: string;
  submenu?: NavDataItem[];
  subsubmenu?: NavDataItem[];
}

interface MenuItem {
  Submenucustomname: string;
  Mainmenuname: string;
  Mainmenucustomname: string;
  Mainmenuhideshow: string;
  MainmenuOrder?: number;
  Submenus?: SubMenuItem[];
}

interface SubMenuItem {
  Submenuname: string;
  Submenucustomname: string;
  Submenuhideshow: string;
  SubmenuOrder?: number;
  subsubmenu?: SubSubMenuItem[];
}

interface SubSubMenuItem {
  title: string;
  path?: string;
}

interface NavItem {
  id: number;
  title: string;
  slug: string;
  path?: string;
  submenu?: NavItem[];
  subsubmenu?: NavItem[];
  plugin?: string;
  role: number[];
  c_plugin?: string;
}

const NavbarMenuFilter = () => {
  const { user } = useAuth();
  const serverErrorToast = useServerToast();
  const [dataManagerList, setDataManagerList] = useState<MenuItem[]>([]);
  const [filteredNavdata, setFilteredNavdata] = useState<NavDataItem[]>([]);
  const [displayedNavdata, setDisplayedNavdata] = useState<any[]>([]);
  const [filtredActiveplugin, setfiltredActiveplugin] = useState<any>([]);
  // const [navData, setNavData] = useState<any[]>([]);
  const { loginPopupStatus, companySettings } = useSelector(
    (state: RootState) => state.commonSlice
  );
  const {
    pluginLoading,
    pluginData,
    pluginError,
    sideMenuLoading,
    sideMenuData,
    sideMenuError,
    healthFormLoading,
    healthFormData,
    healthFormError,
    categoryCounts,
  } = useSelector((state: RootState) => state.UserPlugin);

  const healthFormsCheck = () => {
    let health_Forms = 0;
    if (healthFormData) {
      const selections = healthFormData.program_selection;

      if (
        (selections !== null || selections !== EMPTY_STRING) &&
        companySettings?.user_form_setting === 1 &&
        pluginData?.includes('Healthcheckup')
      ) {
        health_Forms = 1;
      }
    }

    return health_Forms;
  };

  const checkPlugin = (
    key: keyof typeof categoryCounts,
    pluginName: string,
    additionalCondition = true
  ) => {
    // Fix: allow 0 to pass through
    if (categoryCounts?.[key] == null) {
      return 0;
    }

    return _includes(pluginData, pluginName) &&
      (additionalCondition || categoryCounts[key]! > 0)
      ? 1
      : 0;
  };

  const checkmediaCategory = () => {
    let mediaCategory = 0;
    if (companySettings?.video_action === 1 || categoryCounts?.media! > 0) {
      mediaCategory = 1;
    }
    return mediaCategory;
  };

  const checkemotionalCategory = () => {
    let emotionalCategory = 0;
    if (categoryCounts?.emotionalwellbeing! > 0) {
      emotionalCategory = 1;
    }
    return emotionalCategory;
  };

  const healthForms = healthFormsCheck();
  const mediaCategory = checkmediaCategory();
  const emotionalCategory = checkemotionalCategory();

  const activePluginTitles = [
    { title: 'Dashboard' },
    { title: 'Support' },
    { plugin: 'Activitytracker', title: 'Activity Forms' },
    { plugin: 'Reimbursements', title: 'Reimbursements' },
    {
      plugin: 'Healthcheckup',
      title: 'Health Forms',
      condition: Number(healthForms) === 1,
    },
    { plugin: 'Healthcheckup', title: 'My Health' },
    { plugin: 'Hra', title: 'My Health' },
    {
      plugin: 'Hra',
      title: 'Assessment',
      condition: Number(companySettings?.hide_assessment) === 0,
    },
    { plugin: 'Healthcheckup', title: 'Health Data' },
    {
      plugin: 'Hra',
      title: 'Results',
      condition: Number(companySettings?.hide_assessment) === 0,
    },
    { plugin: 'Trackers', title: 'Trackers' },
    { plugin: 'Trackers', title: 'Nutrition' },
    { plugin: 'Trackers', title: 'Exercise' },
    { plugin: 'Trackers', title: 'Measurements' },
    { plugin: 'Trackers', title: 'Biometrics' },
    { plugin: 'Trackers', title: 'Sleep' },
    { plugin: 'Deviceconfigurations', title: 'Devices Sync' },
    { plugin: 'Trackers', title: 'Fitbit Sync' },
    { plugin: 'Events', title: 'Events' },
    { plugin: 'Myplan', title: 'Plans' },
    { plugin: 'Challenge', title: 'Challenges' },
    { plugin: 'Challenge', title: 'Join Challenges' },
    { plugin: 'Challenge', title: 'My Challenges' },
    {
      plugin: 'Media',
      title: 'Media',
      condition: Number(mediaCategory) === 1,
    },
    {
      plugin: 'Emotionalwellbeing',
      title: 'Emotional Well-Being',
      condition: Number(emotionalCategory) === 1,
    },
    { plugin: 'Quiz', title: 'Quizzes' },
    {
      plugin: 'Covid',
      title: 'Covid Passport',
      condition: companySettings?.passport_menu === 1,
    },
    {
      plugin: 'Users',
      title: 'Agreement',
      condition:
        user?.showLoginAgreementTab === 1
          ? companySettings?.a_popup_status === 1 &&
            categoryCounts?.agreement == 1
          : companySettings?.a_popup_status === 1,
    },
    {
      plugin: 'Quicklink',
      title: 'Quicklink',
      condition: companySettings?.show_quicklink_in_sidebar === 1,
    },
    { plugin: 'Internalmail', title: 'Internalmail' },
  ];

  // active plugin
  const matchTitlesWithActivePlugins = (navdata: any[], activePlugins: any) => {
    const matchedTitles: any[] = [];

    const checkCondition = (
      plugin: string | undefined,
      condition: boolean | undefined
    ) => {
      return (
        !plugin || (_includes(activePlugins, plugin) && condition !== false)
      );
    };

    activePluginTitles.forEach(({ plugin, title, condition }) => {
      if (checkCondition(plugin, condition) && !matchedTitles.includes(title)) {
        matchedTitles.push(title);
      }
    });

    return matchedTitles;
  };

  const filterMenuItems = (
    menuItems: any[],
    matchedTitles: any[],
    uniqueTitles: Set<string>
  ) => {
    const displayedActivePlugins: any[] = [];

    menuItems.forEach((item) => {
      if (matchedTitles.includes(item.title)) {
        if (!uniqueTitles.has(item.title)) {
          displayedActivePlugins.push(item);
          uniqueTitles.add(item.title);
        }
      }

      if (item.submenu) {
        let hasMatchedSubitem = false;

        item.submenu.forEach((subitem: any) => {
          if (matchedTitles.includes(subitem.title)) {
            hasMatchedSubitem = true;
            uniqueTitles.add(subitem.title);
          }
        });

        if (hasMatchedSubitem && !uniqueTitles.has(item.title)) {
          displayedActivePlugins.push(item);
          uniqueTitles.add(item.title);
        }
      }
    });

    const filteredDisplayedActivePlugins = displayedActivePlugins.map(
      (item) => {
        if (item.submenu) {
          const filteredSubmenu = item.submenu.filter((subitem: any) => {
            return matchedTitles.includes(subitem.title);
          });

          return { ...item, submenu: filteredSubmenu };
        }
        return item;
      }
    );

    return filteredDisplayedActivePlugins;
  };

  const fetchactiveplugin = () => {
    const matchedTitles = matchTitlesWithActivePlugins(navdata, pluginData);
    const uniqueTitles = new Set<string>();
    const displayedActivePlugins = filterMenuItems(
      navdata,
      matchedTitles,
      uniqueTitles
    );
    const uniqueActivePlugins = _uniqBy(displayedActivePlugins, 'id');
    setfiltredActiveplugin(uniqueActivePlugins);
  };

  const findMatches = (
    navdata: NavDataItem[],
    datamanagerlist: MenuItem[]
  ): { title: string; customName: string }[] => {
    const matches: { title: string; customName: string }[] = [];

    // Generate active plugin data
    const apData = _filter(
      activePluginTitles,
      ({ plugin, condition }) =>
        (!plugin || _includes(pluginData, plugin)) && condition !== false
    ).map(({ title }) => ({ menuName: title }));

    // Ensure "Dashboard" and "Support" are always included
    ['Dashboard', 'Support'].forEach((menu) => {
      if (!_some(apData, (data) => data.menuName === menu)) {
        apData.unshift({ menuName: menu });
      }
    });

    const processMenuItem = (
      menu: { title: string },
      item: MenuItem
    ): { title: string; customName: string } | null => {
      if (
        _some(
          apData,
          (data) =>
            data?.menuName === menu?.title &&
            data?.menuName === item?.Mainmenuname
        ) ||
        _some(
          item?.Submenus,
          (sub) =>
            sub.Submenuname === menu?.title &&
            _some(apData, (data) => data?.menuName === sub?.Submenuname)
        )
      ) {
        const subItem = _find(
          item?.Submenus,
          (sub) =>
            sub?.Submenuname === menu.title &&
            _some(apData, (data) => data?.menuName === sub?.Submenuname)
        );
        const customName =
          subItem?.Submenucustomname?.trim() ||
          subItem?.Submenuname ||
          item?.Mainmenucustomname?.trim() ||
          menu?.title;
        return { title: menu.title, customName };
      }
      return null;
    };

    const getMatchedTitles = (menu: { title: string }) => {
      _forEach(datamanagerlist, (item) => {
        const match = processMenuItem(menu, item);
        if (match) {
          const existingMatch = _find(matches, (m) => m.title === match.title);
          if (existingMatch) {
            existingMatch.customName =
              existingMatch.customName || match.customName;
          } else {
            matches.push(match);
          }
        }
      });
    };

    _forEach(navdata, (navItem) => {
      getMatchedTitles(navItem);
      _forEach(navItem?.submenu, (submenu) => {
        getMatchedTitles(submenu);
      });
    });

    return matches;
  };

  const fetchSidemenudata = () => {
    let sideMenuDatas: Record<string, any> = {};
    if (typeof sideMenuData === 'string') {
      try {
        sideMenuDatas = JSON.parse(sideMenuData);
      } catch (error) {
        sideMenuDatas = {};
      }
    } else if (typeof sideMenuData === 'object' && sideMenuData !== null) {
      sideMenuDatas = sideMenuData;
    } else {
      sideMenuDatas = {};
    }
    let menuItems: MenuItem[] = Object.values(sideMenuDatas) as MenuItem[];
    menuItems = menuItems.filter((item) => item.Mainmenuhideshow === '1');
    const visibleMenuItems = menuItems
      .filter((item) => {
        // logic for Media menu
        if (item?.Mainmenuname === 'Media') {
          const originalSubmenus = item?.Submenus || [];
          const mediaDashboardVisible = originalSubmenus?.some(
            (sub) =>
              sub?.Submenuname === 'Media Dashboard' &&
              sub?.Submenuhideshow === '1'
          );

          const fitnessVideosHidden = originalSubmenus?.some(
            (sub) =>
              sub?.Submenuname === 'Fitness Videos' &&
              sub?.Submenuhideshow === '0'
          );
          if (
            mediaDashboardVisible &&
            fitnessVideosHidden &&
            categoryCounts?.media <= 0
          ) {
            return false;
          }
        }

        return true;
      })
      .map((item) => {
        const newItem = { ...item };

        // Check if Submenus exist and filter them
        if (newItem?.Submenus && Array.isArray(newItem?.Submenus)) {
          newItem.Submenus = newItem?.Submenus.filter(
            (subItem) => subItem?.Submenuhideshow === '1'
          );
        } else {
          newItem.Submenus = [];
        }
        return newItem;
      });

    setDataManagerList(visibleMenuItems);

    // Create a mapping of Mainmenuname to MainmenuOrder
    const menuOrderMap: { [key: string]: number } = {};
    visibleMenuItems.forEach((item) => {
      menuOrderMap[item.Mainmenuname] = Number(item.MainmenuOrder);
    });

    const SubOrderMap: { [key: string]: number } = {};
    visibleMenuItems.forEach((item) => {
      // Convert to number
      if (item.Submenus) {
        item.Submenus.forEach((sub) => {
          if (sub.SubmenuOrder) {
            SubOrderMap[sub.Submenuname] = Number(sub.SubmenuOrder);
          }
        });
      }
    });

    const matchedTitles = findMatches(navdata, visibleMenuItems);

    const filteredNavdata = navdata.filter((navItem) =>
      _some(matchedTitles, (match) => match?.title === navItem?.title)
    );

    const sortedFilteredNavdata = filteredNavdata.sort((a, b) => {
      const orderA = menuOrderMap[a.title] || Infinity;
      const orderB = menuOrderMap[b.title] || Infinity;

      return orderA - orderB;
    });

    // Sort submenus
    sortedFilteredNavdata.forEach((item) => {
      if (item.submenu) {
        item.submenu = item.submenu.sort((a, b) => {
          const orderA = SubOrderMap[a.title] || Infinity;
          const orderB = SubOrderMap[b.title] || Infinity;
          return orderA - orderB;
        });
      }
    });

    setFilteredNavdata(sortedFilteredNavdata);
    const filterNavigationData = (navData: any, matchedTitles: any) => {
      const allowedTitles = _map(matchedTitles, 'title');

      return _filter(
        _map(navData, (item) => {
          if (_includes(allowedTitles, item?.title)) {
            if (item.submenu) {
              const filteredSubmenu = _filter(item?.submenu, (subItem) =>
                _includes(allowedTitles, subItem?.title)
              );

              return filteredSubmenu.length > 0
                ? { ...item, submenu: filteredSubmenu }
                : null;
            }
            return item;
          }
          return null;
        }),
        (item) => item !== null
      );
    };
    const displayedNavdata = filterNavigationData(
      filteredNavdata,
      matchedTitles
    );
    const uniqueDisplayedNavdata = _uniqBy(displayedNavdata, 'id');
    setDisplayedNavdata(uniqueDisplayedNavdata);
  };

  const matchedTitles = findMatches(navdata, dataManagerList);

  const matchedTitlesMap = matchedTitles.reduce<{ [key: string]: string }>(
    (map, obj) => {
      map[obj.title] = obj.customName;
      return map;
    },
    {}
  );

  useEffect(() => {
    if (!_isEmpty(sideMenuData)) {
      fetchSidemenudata();
    } else {
      fetchactiveplugin();
    }
  }, [
    loginPopupStatus,
    sideMenuData,
    pluginData,
    healthFormData,
    companySettings,
    categoryCounts,
  ]);

  const getTitle = () => {
    const matchedTitle = matchedTitles.find(
      (item) => item.title === 'Dashboard'
    );
    return matchedTitle ? matchedTitle.customName : 'Dashboard';
  };

  const navData = !_isEmpty(sideMenuData)
    ? displayedNavdata
    : filtredActiveplugin;

  function extractPaths(navData: any[]): { path: any }[] {
    const pathsArray: { path: any }[] = [
      { path: '/dashboard' },
      { path: '/login' },
    ];

    navData.forEach((item) => {
      if (item.path) {
        pathsArray.push({ path: item.path });
      }

      if (item.submenu && Array.isArray(item.submenu)) {
        item.submenu.forEach((subItem: { path: any; subsubmenu: any[] }) => {
          if (subItem.path) {
            pathsArray.push({ path: subItem.path });
          }

          if (subItem.subsubmenu && Array.isArray(subItem.subsubmenu)) {
            subItem.subsubmenu.forEach((subsubItem: { path: any }) => {
              if (subsubItem.path) {
                pathsArray.push({ path: subsubItem.path });
              }
            });
          }
        });
      }
    });

    return pathsArray;
  }

  const paths = extractPaths(navData);

  //for broker role
  const filterBrokerNavItems = (navData: any[]) => {
    const userMeta: any = getUserMeta();
    return _filter(
      _map(navData, (item) => {
        if (!_includes(item?.role, userMeta?.role_id)) {
          return null;
        }
        const newItem = { ...item };
        if (newItem?.submenu) {
          newItem.submenu = filterBrokerNavItems(newItem?.submenu);
        }

        if (newItem?.subsubmenu) {
          newItem.subsubmenu = filterBrokerNavItems(newItem?.subsubmenu);
        }

        return newItem;
      }),
      Boolean
    );
  };

  // for org admin
  const filterActiveNavItems = (
    navData: NavItem[],
    activePlugins: string[]
  ): NavItem[] => {
    const healthForms: any = fetchHealthForms();
    const userMeta: any = getUserMeta();
    const tabSettings: any = getTabSettings();

    const programs = healthForms?.program_selection?.split(',');

    return _filter(
      _map(navData, (item: any) => {
        // Recursively filter submenus and subsubmenus
        const filteredSubmenu = item.submenu
          ? filterActiveNavItems(item.submenu, activePlugins)
          : NULL;
        const filteredSubsubmenu = item.subsubmenu
          ? filterActiveNavItems(item.subsubmenu, activePlugins)
          : NULL;

        if (
          item?.plugin === 'Covid' &&
          companySettings?.covid_menu === 0 &&
          companySettings?.passport_menu === 0
        ) {
          return NULL; // Remove "Covid" if both Covid and Passport menus are disabled
        } else if (
          item?.plugin === 'Covid' &&
          companySettings?.covid_menu === 0 &&
          companySettings?.passport_menu === 1
        ) {
          return {
            ...item,
            title: 'Covid Passport',
            path: ORG_ROUTE?.COVID_19_PASSPORT,
          }; // Redirect "Covid" to "Covid Passport" if Covid menu is disabled
        }

        // Special handling for "media" and "forms" slugs
        if (item?.slug === 'forms' && _isEmpty(filteredSubmenu)) {
          return NULL; // Remove "media" or "forms" if they have no valid submenu
        }

        if (
          item.plugin === 'Media' &&
          item.slug === 'fitness-videos' &&
          companySettings?.video_action === 0
        ) {
          return NULL;
        }

        if (
          item.slug === 'census-custom-fields' &&
          companySettings?.census_status === 0
        ) {
          return NULL;
        }

        if (
          item?.plugin === 'Hra' &&
          item?.slug === 'eha' &&
          companySettings?.is_emo_health_asssessments === 0
        ) {
          return NULL;
        }

        if (
          !item?.plugin &&
          item?.slug === 'media' &&
          _isEmpty(filteredSubmenu)
        ) {
          return NULL; // Remove "media" or "forms" if they have no valid submenu
        }
        if (item?.slug === 'physician' && !_includes(programs, '1')) {
          return NULL;
        }
        if (item?.slug === 'dentist' && !_includes(programs, '2')) {
          return NULL;
        }
        if (item?.slug === 'optometrist' && !_includes(programs, '3')) {
          return NULL;
        }
        if (
          item?.slug === 'tobacco-affidavit-form' &&
          !_includes(programs, '4')
        ) {
          return NULL;
        }
        if (item?.slug === 'disease-form' && !_includes(programs, '1')) {
          return NULL;
        }
        if (
          item?.slug === 'form-customization' &&
          _isEmpty(filteredSubsubmenu)
        ) {
          return NULL;
        }

        // report
        if (
          item?.slug === 'report-download' &&
          !_some(
            [
              'Healthcheckup',
              'Events',
              'Reimbursements',
              'Challenge',
              'Incentive',
              'Trackers',
              'Quiz',
              'Quicklink',
              'Biometricresult',
              'Covid',
              'Media',
              'Emotionalwellbeing',
              'Myplan',
              'Companies',
            ],
            (plugin) => _includes(activePlugins, plugin)
          )
        ) {
          return NULL;
        }

        if (item?.slug === 'reports' && _isEmpty(filteredSubmenu)) {
          return NULL;
        }

        // Check if the item has a plugin and whether it's in the active plugins
        if (item?.plugin && !_includes(activePlugins, item.plugin)) {
          return NULL; // If the plugin isn't active, exclude this item
        }

        //  role check
        if (!_includes(item?.role, userMeta?.role_id)) {
          return NULL;
        }

        // champion role check
        if (userMeta?.role_id === ROLE.CHAMPION && item?.c_plugin) {
          if (item?.c_plugin === 's_incentive') {
            item.path = ORG_ROUTE?.CUSTOM_POINTS_LIST;
          }
          if (item?.c_plugin === 's_document') {
            item.path = ORG_ROUTE.ORG_DOCUMENTS;
            item.submenu = UNDEFINED;
          }
          if (item?.c_plugin === 's_chat') {
            item.path = ORG_ROUTE.CHAT;
            item.submenu = UNDEFINED;
          }
          if (!tabSettings?.[item?.c_plugin]) {
            return NULL;
          }
        }

        // Return the item with filtered submenus and subsubmenus
        return {
          ...item,
          submenu: filteredSubmenu || item.submenu, // Retain original submenu if it's unchanged
          subsubmenu: filteredSubsubmenu || item.subsubmenu, // Retain original subsubmenu if it's unchanged
        };
      }),
      (item) => item !== NULL // Filter out null items
    );
  };

  return {
    getTitle,
    matchedTitlesMap,
    navData,
    paths,
    fetchSidemenudata,
    fetchactiveplugin,
    dataManagerList,
    // displayedNavdata,
    filtredActiveplugin,
    filterActiveNavItems,
    filterBrokerNavItems,
  };
};

export default NavbarMenuFilter;
