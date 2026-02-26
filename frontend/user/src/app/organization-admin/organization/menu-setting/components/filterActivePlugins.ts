import _map from 'lodash/map';
import _filter from 'lodash/filter';
import _forEach from 'lodash/forEach';
import _isEmpty from 'lodash/isEmpty';
import _toPairs from 'lodash/toPairs';
import _sortBy from 'lodash/sortBy';
import _fromPairs from 'lodash/fromPairs';

import { menuSettings, mockMenuSettings } from './MockData';

const filterActivePlugins = (
  activePlugins: string[] = [],
  menuPlugin?: any
) => {
  let menuData: menuSettings;
  if (!menuPlugin) {
    menuData = mockMenuSettings;
  } else {
    let newMenuSettings: menuSettings = _forEach(mockMenuSettings, (value) => {
      value.Mainmenuhideshow = '0';
      if (value?.Submenus?.length > 0) {
        _forEach(value?.Submenus as any, (subValue) => {
          subValue.Submenuhideshow = '0';
        });
      }
    });
    menuData = {
      Dashboard: { ...(menuPlugin?.Dashboard || newMenuSettings.Dashboard) },
      Agreement: { ...(menuPlugin?.Agreement || newMenuSettings.Agreement) },
      Activities: {
        ...(menuPlugin?.Activities || newMenuSettings.Activities),
      },
      Activity_Forms: {
        ...(menuPlugin?.Activity_Forms || newMenuSettings.Activity_Forms),
      },
      Reimbursements: {
        ...(menuPlugin?.Reimbursements || newMenuSettings.Reimbursements),
      },
      Health_Forms: {
        ...(menuPlugin?.Health_Forms || newMenuSettings.Health_Forms),
      },
      Devices_Sync: {
        ...(menuPlugin?.Devices_Sync || newMenuSettings.Devices_Sync),
      },
      My_Health: {
        ...(menuPlugin?.My_Health || newMenuSettings.My_Health),
      },
      Plans: { ...(menuPlugin?.Plans || newMenuSettings.Plans) },
      Trackers: {
        ...(menuPlugin?.Trackers || newMenuSettings.Trackers),
      },
      Events: { ...(menuPlugin?.Events || newMenuSettings.Events) },

      Challenges: {
        ...(menuPlugin?.Challenges || newMenuSettings.Challenges),
      },
      Quizzes: { ...(menuPlugin?.Quizzes || newMenuSettings.Quizzes) },
      Support: { ...(menuPlugin?.Support || newMenuSettings.Support) },
      Internalmail: {
        ...(menuPlugin?.Internalmail || newMenuSettings.Internalmail),
      },
      ['Emotional_Well-Being']: {
        ...(menuPlugin?.['Emotional_Well-Being'] ||
          newMenuSettings['Emotional_Well-Being']),
      },
      Media: { ...(menuPlugin?.Media || newMenuSettings.Media) },
      Quicklink: {
        ...(menuPlugin?.Quicklink || newMenuSettings.Quicklink),
      },
    };
  }

  if (!activePlugins.includes('Incentive')) {
    delete menuData.Activities;
  }
  if (!activePlugins.includes('Activitytracker')) {
    delete menuData.Activity_Forms;
  }
  if (!activePlugins.includes('Reimbursements')) {
    delete menuData.Reimbursements;
  }
  if (!activePlugins.includes('Healthcheckup')) {
    delete menuData.Health_Forms;
  }
  if (!activePlugins.includes('Deviceconfigurations')) {
    delete menuData.Devices_Sync;
  }
  if (!activePlugins.includes('Myplan')) {
    delete menuData.Plans;
  }
  if (!activePlugins.includes('Covid')) {
    delete menuData.Covid_Passport;
  }
  if (!activePlugins.includes('Covid') && !activePlugins.includes('Trackers')) {
    delete menuData.Trackers;
  } else {
    if (activePlugins.includes('Covid') && activePlugins.includes('Trackers')) {
      if (menuData.Trackers) {
        menuData.Trackers.Submenus = camparedSubmenuList(
          menuPlugin?.Trackers?.Submenus,
          mockMenuSettings.Trackers?.Submenus
        );
      }
    }

    if (
      activePlugins.includes('Covid') &&
      !activePlugins.includes('Trackers')
    ) {
      if (menuData.Trackers) {
        menuData.Trackers.Submenus = _filter(
          camparedSubmenuList(
            menuPlugin?.Trackers?.Submenus,
            mockMenuSettings.Trackers?.Submenus
          ),
          (o) => o.Submenuname === 'Covid Passport'
        );
      }
    }

    if (
      !activePlugins.includes('Covid') &&
      activePlugins.includes('Trackers')
    ) {
      if (menuData.Trackers) {
        menuData.Trackers.Submenus = _filter(
          camparedSubmenuList(
            menuPlugin?.Trackers?.Submenus,
            mockMenuSettings?.Trackers?.Submenus
          ),
          (o) => o.Submenuname !== 'Covid Passport'
        );
      }
    }
  }
  if (!activePlugins.includes('Events')) {
    delete menuData.Events;
  }
  if (!activePlugins.includes('Challenge')) {
    delete menuData.Challenges;
  }
  if (
    !activePlugins.includes('Healthcheckup') &&
    !activePlugins.includes('Hra')
  ) {
    delete menuData.My_Health;
  } else {
    if (
      activePlugins.includes('Healthcheckup') &&
      activePlugins.includes('Hra')
    ) {
      if (menuData.My_Health) {
        menuData.My_Health.Submenus = camparedSubmenuList(
          menuPlugin?.My_Health?.Submenus,
          mockMenuSettings?.My_Health?.Submenus
        );
      }
    }
    if (
      activePlugins.includes('Healthcheckup') &&
      !activePlugins.includes('Hra')
    ) {
      if (menuData.My_Health) {
        menuData.My_Health.Submenus = _filter(
          camparedSubmenuList(
            menuPlugin?.My_Health?.Submenus,
            mockMenuSettings?.My_Health?.Submenus
          ),
          (o) => o.Submenuname === 'Health Data'
        );
      }
    }
    if (
      !activePlugins.includes('Healthcheckup') &&
      activePlugins.includes('Hra')
    ) {
      if (menuData.My_Health) {
        menuData.My_Health.Submenus = _filter(
          camparedSubmenuList(
            menuPlugin?.My_Health?.Submenus,
            mockMenuSettings?.My_Health?.Submenus
          ),
          (o) => o.Submenuname !== 'Health Data'
        );
      }
    }
  }
  if (!activePlugins.includes('Quiz')) {
    delete menuData.Quizzes;
  }
  if (!activePlugins.includes('Internalmail')) {
    delete menuData.Internalmail;
  }
  if (!activePlugins.includes('Emotionalwellbeing')) {
    delete menuData['Emotional_Well-Being'];
  }
  if (!activePlugins.includes('Media')) {
    delete menuData.Media;
  }
  if (!activePlugins.includes('Quicklink')) {
    delete menuData.Quicklink;
  }
  return menuData;
};

export default filterActivePlugins;

export const filterDataSettings = (values: any): any => {
  let data: any = {};

  const subMenuData = (subMenu: any, key: string) => {
    let subData: any = {};
    _map(subMenu, (value) => {
      let subMenuKey = value?.Submenuname?.replaceAll(' ', '_');
      subData = {
        ...subData,
        [`${key}_${subMenuKey}`]: value?.Submenucustomname,
        [`Order_${key}_${subMenuKey}`]: value?.SubmenuOrder,
        [`Enable_${key}_${subMenuKey}`]: value?.Submenuhideshow,
        [`Icon_${key}_${subMenuKey}`]: value?.Iconmenus,
      };
      if (value?.Submenus?.length > 0) {
        // Combine the results from the recursive call with the current data
        subData = {
          ...subData,
          ...subMenuData(value?.Submenus, `${key}_${subMenuKey}`),
        };
      }
    });
    return subData;
  };

  _map(values, (value, key) => {
    data = {
      ...data,
      [`${key}`]: value.Mainmenucustomname,
      [`Order_${key}`]: value.MainmenuOrder,
      [`Enable_${key}`]: value.Mainmenuhideshow,
      [`Icon_${key}`]: value.Iconmenus,
    };
    if (value?.Submenus?.length > 0) {
      // Combine the results from the recursive call with the current data
      data = {
        ...data,
        ...subMenuData(value?.Submenus, key),
      };
    }
  });

  return data;
};

export const camparedSubmenuList = (serverData: any, mockData: any) => {
  let camparedData = mockData;

  _map(serverData, (serverValue, key) => {
    _map(camparedData, (campareValue, index) => {
      if (campareValue?.Submenuname === serverValue?.Submenuname) {
        camparedData[index] = serverValue;
      }
      if (campareValue?.Submenus) {
        camparedData[index].Submenus = !_isEmpty(serverValue?.Submenus)
          ? camparedSubmenuList(serverValue?.Submenus, campareValue?.Submenus)
          : campareValue?.Submenus;
      }
    });
  });

  return camparedData;
};

type MenuItem = {
  Mainmenuname: string;
  Mainmenucustomname: string;
  MainmenuOrder: string;
  Mainmenuhideshow: string;
  Submenus?: {
    Submenuname: string;
    Submenucustomname: string;
    SubmenuOrder: string;
    Submenuhideshow: string;
    Submenus?: MenuItem['Submenus'];
  }[];
  Iconmenus: string;
};

type MenuObject = {
  [key: string]: MenuItem;
};

export const sortMenu = (menu: MenuObject): MenuObject => {
  // Convert object to entries and sort by MainmenuOrder using Lodash's sortBy
  const entries = _toPairs(menu);

  // Sort the main menu items by MainmenuOrder
  const sortedEntries = _sortBy(entries, ([, a]) => parseInt(a.MainmenuOrder));

  // Recursively sort submenus and nested submenus using Lodash
  const sortedMenu = _map(sortedEntries, ([key, menuItem]) => {
    // If there are submenus, sort them by SubmenuOrder
    if (menuItem?.Submenus) {
      menuItem.Submenus = _sortBy(menuItem?.Submenus, (submenu) =>
        parseInt(submenu.SubmenuOrder)
      );

      // Recursively sort any nested submenus
      menuItem.Submenus = _map(menuItem?.Submenus, (submenu: any) => {
        if (submenu?.Submenus) {
          submenu.Submenus = sortMenu({ temp: submenu.Submenus }).temp;
        }
        return submenu;
      });
    }

    return [key, menuItem];
  });

  // Reconstruct the sorted object
  return _fromPairs(sortedMenu);
};

export const transformMenuData = (data: any) => {
  const result: any = {};
  const keys = Object.keys(data);

  const getOrder = (prefix: string) =>
    parseInt(data[`Order_${prefix}`], 10) || 0;
  const isEnabled = (prefix: string) => data[`Enable_${prefix}`] === '1';
  const getIcon = (prefix: string) => data[`Icon_${prefix}`] || '';
  const getCustomName = (prefix: string) => data[prefix] || '';

  // Identify main menu entries
  keys.forEach((key) => {
    if (!key.startsWith('Order_')) return;

    const mainMenu = key.replace('Order_', '');
    if (
      !mainMenu.includes('_') ||
      [
        'Activity_Forms',
        'Emotional_Well-Being',
        'Devices_Sync',
        'Health_Forms',
        'My_Health',
      ].includes(mainMenu)
    ) {
      result[mainMenu] = {
        Mainmenuname: mainMenu.replace(/_/g, ' '),
        Mainmenucustomname: getCustomName(mainMenu),
        MainmenuOrder: getOrder(mainMenu).toString(),
        Mainmenuhideshow: isEnabled(mainMenu) ? '1' : '0',
        Submenus: [],
        Iconmenus: getIcon(mainMenu),
      };
    }
  });

  // Recursive function to add submenus
  const addSubmenu = (menu: any, prefix: string) => {
    const submenus = keys.filter((key) => key.startsWith(`Order_${prefix}_`));

    submenus?.forEach((submenuKey) => {
      const submenuName = submenuKey.replace(`Order_${prefix}_`, '');
      const submenuPrefix = `${prefix}_${submenuName}`;
      const submenu = {
        Submenuname: submenuName.replace(/_/g, ' '),
        Submenucustomname: getCustomName(submenuPrefix),
        Submenuhideshow: isEnabled(submenuPrefix) ? '1' : '0',
        SubmenuOrder: getOrder(submenuPrefix).toString(),
        Iconmenus: getIcon(submenuPrefix),
        Submenus: [],
      };

      if (
        ![
          'Biometrics Weight Log',
          'Biometrics Blood Pressure Log',
          'Biometrics Cholesterol Log',
          'Biometrics Blood Glucose Log',
        ].includes(submenu?.Submenuname)
      ) {
        menu.Submenus?.push(submenu);
      }
      addSubmenu(submenu, submenuPrefix); // Recursive call for deeper submenus
    });

    // Sort submenus by order
    menu.Submenus?.sort(
      (a: any, b: any) =>
        parseInt(a.SubmenuOrder, 10) - parseInt(b.SubmenuOrder, 10)
    );
  };

  // Add submenus to main menus
  Object.keys(result).forEach((mainMenu) => {
    addSubmenu(result[mainMenu], mainMenu);
  });

  // Sort main menus by order
  const sortedResult = Object.values(result).sort(
    (a: any, b: any) =>
      parseInt(a.MainmenuOrder, 10) - parseInt(b.MainmenuOrder, 10)
  );

  return transformMenuDataIntoObject(sortedResult);
};

const transformMenuDataIntoObject = (data: any) => {
  const result: any = {};
  data.forEach((menu: any) => {
    const key = menu.Mainmenuname.replace(/\s+/g, '_'); // Replace spaces with underscores
    result[key] = {
      Mainmenuname: menu.Mainmenuname,
      Mainmenucustomname: menu.Mainmenucustomname || '',
      MainmenuOrder: menu.MainmenuOrder,
      Mainmenuhideshow: menu.Mainmenuhideshow,
      Submenus: menu.Submenus?.length > 0 ? menu.Submenus : '',
      Iconmenus: menu.Iconmenus,
    };
  });
  return result;
};
