'use client';

import { useApiQueries } from '@/api';
import { NULL } from '@common/constants/defaults';
import {
  getActivePlugins,
  getLanguageStore,
  getLocalStorage,
  getTranslationStorage,
  setLanguageStore,
  setLocalStorage,
  setTranslationInStorage,
  TRANSLATIONS_STORAGE_KEY,
} from '@/utils/localStorage';
import { createContext, useContext, useState } from 'react';
import _find from 'lodash/find';
import _isEmpty from 'lodash/isEmpty';
import _merge from 'lodash/merge';
import { useServerToast } from '@/utils/serverError';
import useAuth from './useAuth';
import { setLangHeaders } from '@/utils/axiosInstance';

export interface LangPayloadType {
  language: string | null;
  menu: string[];
  sub_menu?: {
    [key: string]: string[];
  };
  type: string;
  org_id?: number | string;
}

export interface LangType {
  id: number;
  title: string;
  alias: string;
}

export interface LangContextType {
  langLoading: boolean;
  lang: LangType;
  setLang: (lang: LangType) => void;
  t: (key: string, fallback?: string) => string;
  getTranslation: (payload: LangPayloadType) => Promise<void>;
}

const LanguageContext = createContext<LangContextType>({
  langLoading: false,
  lang: { id: 1, title: 'English', alias: 'eng' },
  setLang: (lang: LangType) => lang,
  t: (key: string, fallback?: string) => key || fallback || '',
  getTranslation: (payload: LangPayloadType) => Promise.resolve(),
});

const LanguageProvider = ({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) => {
  const { getListQuery } = useApiQueries();
  const { companySettings, user } = useAuth();
  const activePlugin = getActivePlugins();
  const [language, setLanguage] = useState<LangType>(
    user?.preferred_language ||
      getLanguageStore() || { id: 1, title: 'English', alias: 'eng' }
  );
  const [langLoading, setLangLoading] = useState<boolean>(false);
  const [translations, setTranslations] = useState<Record<string, string>>(
    getTranslationStorage() || {}
  );
  const serverErrorToast = useServerToast();
  // const getMomentLocale = (alias: string) => {
  //   switch (alias) {
  //     case 'eng':
  //       return 'en-gb';
  //     case 'zh':
  //       return 'zh-cn';
  //     default:
  //       return alias;
  //   }
  // };

  // const setLocale = (lang: LangType) => {
  //   const locale = getMomentLocale(lang.alias);
  //   import(`moment/locale/${locale}`).then(() => {
  //     moment.locale(locale);
  //   });
  // };

  // useEffect(() => {
  //   setLocale(language);
  // }, [language]);

  const setLang = (lang: LangType) => {
    setLanguage(lang);
    setTranslationInStorage({});
    setLanguageStore(lang);
    setLangHeaders();
    window.location.reload();
  };

  const getTranslation = async (payload: LangPayloadType) => {
    setLangLoading(true);
    await getListQuery('/translator/read', payload)
      .then((res) => {
        setLangLoading(false);
        const { success, data, error } = res?.data;
        if (success === 1) {
          const existingTranslations = getTranslationStorage() || {};
          const transData = _merge({}, existingTranslations, data || {});
          // const transData = translations ? { ...translations, ...data } : data;
          setTranslationInStorage(transData);
          setTranslations(transData);
        } else {
          serverErrorToast(res?.data);
        }
      })
      .catch((error) => {
        setLangLoading(false);
        if (error?.message?.includes('aborted')) {
          console.warn('Translation request aborted — ignoring.');
          return;
        }
        serverErrorToast(error);
      });
    // }
  };

  const t = (key: string, fallback?: string) => {
    if (translations === NULL) {
      return fallback || key;
    }
    return translations?.[key] ? translations[key] : fallback || key;
  };

  return (
    <LanguageContext.Provider
      value={{
        langLoading,
        lang: language,
        t,
        setLang,
        getTranslation,
      }}
    >
      {children}
    </LanguageContext.Provider>
  );
};

const useTranslation = () => {
  const context = useContext(LanguageContext);
  if (context === undefined) {
    throw new Error('useLang must be used within a LangProvider');
  }
  return context;
};

export { useTranslation, LanguageProvider };
