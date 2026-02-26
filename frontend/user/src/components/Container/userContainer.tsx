import { useTranslation } from '@/contexts/LangContext';
import { getActivePlugins } from '@/utils/localStorage';
import React, {
  Fragment,
  PropsWithChildren,
  useLayoutEffect,
  useMemo,
  useState,
} from 'react';
import _includes from 'lodash/includes';
import _some from 'lodash/some';
import _castArray from 'lodash/castArray';
import _uniq from 'lodash/uniq';
import _flatMap from 'lodash/flatMap';
import _filter from 'lodash/filter';
import _isEmpty from 'lodash/isEmpty';
import Meta from '@/utils/meta';
import ErrorPage from '@/app/(module)/ErrorPage/page';
import NavbarMenuFilter from '../Header/NavbarMenuFilter';

const UserContainer = ({
  children,
  pageTitle,
  plugin,
}: PropsWithChildren<{
  pageTitle: string;
  plugin?: string | string[];
}>) => {
  const { t } = useTranslation();
  const { navData, dataManagerList } = NavbarMenuFilter();
  const activePlugin = getActivePlugins();
  // Ensure navData and activePlugin are arrays
  const menuData = Array.isArray(navData) ? navData : [];
  const enabledPlugins: string[] = Array.isArray(activePlugin)
    ? activePlugin
    : (() => {
        try {
          const parsed = JSON.parse(activePlugin || '[]');
          return Array.isArray(parsed) ? parsed : [];
        } catch {
          return [];
        }
      })();

  const inputPlugins = _castArray(plugin);
  const currentTitle = pageTitle || '';

  const [show, setShow] = useState<boolean | null>(null);
  // Collect all plugins from navData (top-level + submenu)
  const allowedPlugins = useMemo(
    () =>
      _uniq(
        _filter(
          _flatMap(menuData, (item) => [
            item?.plugin,
            ...(item?.plugins || []),
            ..._flatMap(item?.submenu || [], (sub) => [
              sub?.plugin,
              ...(sub?.plugins || []),
            ]),
          ]),
          Boolean
        )
      ),
    [menuData]
  );

  useLayoutEffect(() => {
    const checkIsAllowed = async () => {
      const isActivitiesAllowed =
        currentTitle === 'Activities' &&
        (_some(
          dataManagerList,
          (item) =>
            item?.Mainmenuname === 'Activities' &&
            item?.Mainmenuhideshow !== '0' &&
            _includes(enabledPlugins, 'Incentive')
        ) ||
          (_isEmpty(dataManagerList) &&
            _includes(enabledPlugins, 'Incentive')));

      const isSupportAllowed =
        currentTitle === 'Support' &&
        _some(menuData, (item) => item?.title === 'Support');

      const isPluginAllowed = _some(
        inputPlugins,
        (p) => _includes(allowedPlugins, p) && _includes(enabledPlugins, p)
      );
      const isAllowed =
        isPluginAllowed || isSupportAllowed || isActivitiesAllowed;

      setShow(isAllowed ? true : false);
    };
    checkIsAllowed();
  }, [menuData]);

  if (show === null) {
    return null;
  }

  if (show === false) {
    return <ErrorPage />;
  }
  return (
    <Fragment>
      <Meta title={t(pageTitle)} description='' />
      <Fragment>{children}</Fragment>
    </Fragment>
  );
};

export default UserContainer;
