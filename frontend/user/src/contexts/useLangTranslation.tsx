import { useLayoutEffect } from 'react';
import { useTranslation } from './LangContext';
import useAuth from './useAuth';

const useLangTranslation = (
  payload?: {
    menu: string[];
    sub_menu: {
      [key: string]: string[];
    };
    common?: string[];
  },
  type: string = 'Static'
) => {
  const { user } = useAuth();
  const { getTranslation, lang } = useTranslation();

  useLayoutEffect(() => {
    const menu = payload?.menu || [];
    const sub_menu = payload?.sub_menu || {};
    const common = payload?.common || [];
    getTranslation({
      menu: ['Common', 'Pagination', ...menu],
      sub_menu: {
        Common: ['Common', 'Menu', 'Month', 'Timezone', ...common],
        Pagination: ['FrontPagination'],
        ...sub_menu,
      },
      language: lang?.title || 'English',
      type: type,
      org_id: user?.org_id,
    });
  }, [lang, user]);
};

export default useLangTranslation;
