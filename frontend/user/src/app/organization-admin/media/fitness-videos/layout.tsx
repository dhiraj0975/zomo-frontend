'use client';

import React, { useEffect, useState } from 'react';
import { ORG_ROUTE } from '@/utils/routeConstant';
import { usePathname, useRouter } from 'next/navigation';
import Tabs from '@/components/Tabs';
import useLangTranslation from '@/contexts/useLangTranslation';
import PageContainer from '@/components/Container/pageContainer';
import WithRole from '@/utils/withRole';
import { modulesAccess } from '@/utils/allowRoles';

const MediaLayout = ({ children }: { children: React.ReactNode }) => {
  useLangTranslation({
    menu: ['OrgAdmin'],
    sub_menu: {
      OrgAdmin: ['Menu', 'Media'],
    },
  });
  const [activeTab, setActiveTab] = useState(0);
  const router = useRouter();
  const pathname = usePathname().split('/');

  const activityTabs = [
    { label: 'Fitness Video' },
    { label: 'Fitness Categories' },
    { label: 'Fitness Focus' },
    { label: 'Fitness Equipment' },
    { label: 'Fitness Series' },
    { label: 'Fitness Instructors' },
    { label: 'Fitness Difficulty' },
    { label: 'Fitness Duration' },
  ];

  useEffect(() => {
    if (pathname.includes('fitness-categories')) {
      setActiveTab(1);
    } else if (pathname.includes('fitness-focus')) {
      setActiveTab(2);
    } else if (pathname.includes('fitness-equipment')) {
      setActiveTab(3);
    } else if (pathname.includes('fitness-series')) {
      setActiveTab(4);
    } else if (pathname.includes('fitness-instructors')) {
      setActiveTab(5);
    } else if (pathname.includes('fitness-difficulty')) {
      setActiveTab(6);
    } else if (pathname.includes('fitness-duration')) {
      setActiveTab(7);
    } else {
      setActiveTab(0);
    }
  }, [pathname]);

  const handleTabsChange = (newValue: number) => {
    setActiveTab(newValue);
    switch (newValue) {
      case 1:
        router.push(ORG_ROUTE.FITNESS_CATEGORIES);
        break;
      case 2:
        router.push(ORG_ROUTE.FITNESS_FOCUS);
        break;
      case 3:
        router.push(ORG_ROUTE.FITNESS_EQUIPMENT);
        break;
      case 4:
        router.push(ORG_ROUTE.FITNESS_SERIES);
        break;
      case 5:
        router.push(ORG_ROUTE.FITNESS_INSTRUCTORS);
        break;
      case 6:
        router.push(ORG_ROUTE.FITNESS_DIFFICULTY);
        break;
      case 7:
        router.push(ORG_ROUTE.FITNESS_DURATION);
        break;
      default:
        router.push(ORG_ROUTE.FITNESS_VIDEO);
        break;
    }
  };

  const handleTitle = (tab: number) => {
    switch (tab) {
      case 1:
        return 'Fitness Categories';
      case 2:
        return 'Fitness Focus';
      case 3:
        return 'Fitness Equipment';
      case 4:
        return 'Fitness Series';
      case 5:
        return 'Fitness Instructors';
      case 6:
        return 'Fitness Difficulty';
      case 7:
        return 'Fitness Duration';
      default:
        return 'Fitness';
    }
  };

  if (pathname.includes('fitness-video') && pathname.includes('add')) {
    return children;
  }

  return (
    <PageContainer
      moduleTitle='Media'
      pageTitle={handleTitle(activeTab)}
      plugin='Media'
    >
      <Tabs
        list={activityTabs}
        activeTab={activeTab}
        handleTabChange={handleTabsChange}
        Justifycontent='center'
        indicator={true}
        fullBorderBottom={'1px solid #959CA9'}
        mb={'0'}
        mt={'0'}
        gap='10px'
        scrollButtons={'auto'}
      />
      {children}
    </PageContainer>
  );
};

export default WithRole(MediaLayout, modulesAccess.media);
