'use client';

// Libraries
import { useState } from 'react';
import { useRouter, useSearchParams } from 'next/navigation';
import Tabs from '@/components/Tabs';
import _isEmpty from 'lodash/isEmpty';
import _map from 'lodash/map';
import _size from 'lodash/size';

// Common Components
import QuizSection from './QuizSection';
import WebinarQuizSection from './WebinarQuizSection';
import CardStyled from '@/components/Card';
import NavbarMenuFilter from '@/components/Header/NavbarMenuFilter';
import UserContainer from '@/components/Container/userContainer';

// Utils
import { NULL } from '@common/constants/defaults';

// Contexts
import useAuth from '@/contexts/useAuth';
import useLangTranslation from '@/contexts/useLangTranslation';
import { useTranslation } from '@/contexts/LangContext';

const Quizzes = () => {
  useLangTranslation({
    menu: ['Quizzes'],
    sub_menu: {
      Quizzes: ['Quizzes', 'Categories'],
    },
  });

  const { user } = useAuth();
  const router = useRouter();
  const searchParams = useSearchParams();
  const { matchedTitlesMap } = NavbarMenuFilter();
  const { t } = useTranslation();

  const tab: any = searchParams.get('tab');
  const currentTab = tab === NULL ? '0' : tab;

  const [activeTab, setActiveTab] = useState<any>(currentTab);

  const tabsList = [
    {
      label: t('Quiz'),
      value: '0',
    },
    {
      label: t('Webinar Videos'),
      value: '1',
    },
  ];

  const handleTabChange = (value: any) => {
    router.push(`/quizzes?tab=${value}`);
    setActiveTab(value);
  };

  const TabPanel: any = (() => {
    switch (activeTab) {
      case '1':
        return <WebinarQuizSection />;
      default:
        return <QuizSection />;
    }
  })();

  return (
    <UserContainer pageTitle={'Quizzes'} plugin={'Quiz'}>
      <CardStyled
        ModelTitle={t(
          `Quizzes_${user?.org_id}`,
          matchedTitlesMap['Quizzes'] || 'Quizzes'
        )}
      >
        <Tabs
          list={tabsList}
          activeTab={activeTab}
          handleTabChange={handleTabChange}
          Justifycontent='center'
          indicator={true}
          mb='30px'
          mt='0'
          fullBorderBottom='1px solid var(--input-border-color)'
        />
        {TabPanel}
      </CardStyled>
    </UserContainer>
  );
};

export default Quizzes;
