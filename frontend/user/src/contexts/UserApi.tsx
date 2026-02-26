import { useEffect, useState } from 'react';
import useAuth from './useAuth';
import ROLE from '@common/constants/roles';
import { checkRole } from '@common/helpers/defaults';

export const UserApi = () => {
  const { user, userRole } = useAuth();
  const [fetchSideMenuSettingsdata, setSideMenuSettings] = useState();
  const [fetchActivePluginsdatas, setActivePlugin] = useState();
  const [fetchCompanySettingsdata, setCompanySettings] = useState();
  const [healthFormsdata, setHealthForms] = useState();

  const getLocalStorage = (key: string) => {
    if (key && localStorage) {
      const data = localStorage.getItem(key);
      // Check if data is neither null nor the string "undefined"
      if (data && data !== 'undefined') {
        try {
          return JSON.parse(data);
        } catch (error) {
          // Optionally, clear the invalid data or reset it
          localStorage.removeItem(key);
        }
      }
    }
    return null; // Return null if no valid data found
  };
  useEffect(() => {
    const fetchData = async () => {
      if (checkRole([ROLE.REGISTERED, ROLE.SPOUSE], userRole)) {
        const storedCompanySettings = getLocalStorage('companySettings');
        const storedActivePlugins = getLocalStorage('activePlugins');
        const storedSideMenuSettings = getLocalStorage('sideMenuSettings');
        const storedHealthForms = getLocalStorage('healthForms');

        if (storedCompanySettings) {
          setCompanySettings(storedCompanySettings);
        }

        if (storedActivePlugins) {
          setActivePlugin(storedActivePlugins);
        }

        if (storedSideMenuSettings) {
          setSideMenuSettings(storedSideMenuSettings);
        }

        if (storedHealthForms) {
          setHealthForms(storedHealthForms);
        }
      }
    };

    fetchData();

    const refreshInterval = setInterval(fetchData, 30 * 60 * 1000);
    // Cleanup interval on component unmount
    return () => clearInterval(refreshInterval);
  }, [user]);

  return {
    fetchSideMenuSettingsdata,
    fetchActivePluginsdatas,
    fetchCompanySettingsdata,
    healthFormsdata,
  };
};
