import Tabs from '@/components/Tabs';
import useAuth from '@/contexts/useAuth';
import ROLE from '@common/constants/roles';
import { ORG_ROUTE } from '@/utils/routeConstant';
import { usePathname, useRouter } from 'next/navigation';
import React, { useEffect, useState } from 'react';

const TabContainer = () => {
  const { user } = useAuth();
  const [activeTab, setActiveTab] = useState(
    user.role_id === ROLE.CHAMPION ? 1 : 0
  );
  const router = useRouter();
  const pathname = usePathname().split('/');

  const activityTabs =
    user.role_id === ROLE.CHAMPION
      ? [
          { label: 'Custom Point List', value: 1 },
          { label: 'Upload Point Census', value: 2 },
          { label: 'Imported Point Census List', value: 3 },
        ]
      : [
          { label: 'Custom Point Add', value: 0 },
          { label: 'Custom Point List', value: 1 },
          { label: 'Upload Point Census', value: 2 },
          { label: 'Imported Point Census List', value: 3 },
          { label: 'Point Slider Settings', value: 4 },
          // { label: 'Custom Point Sync', value: 5 },
        ];

  useEffect(() => {
    if (pathname.includes('custom-points-list')) {
      setActiveTab(1);
    } else if (pathname.includes('upload-point-census')) {
      setActiveTab(2);
    } else if (pathname.includes('imported-point-census')) {
      setActiveTab(3);
    } else if (pathname.includes('point-slider-settings')) {
      setActiveTab(4);
    } else if (pathname.includes('custom-point-sync')) {
      setActiveTab(5);
    } else {
      setActiveTab(0);
    }
  }, [pathname]);

  const handleTabsChange = (newValue: number) => {
    setActiveTab(newValue);
    switch (newValue) {
      case 1:
        router.push(ORG_ROUTE.CUSTOM_POINTS_LIST);
        break;
      case 2:
        router.push(ORG_ROUTE.UPLOAD_POINT_CENSUS);
        break;
      case 3:
        router.push(ORG_ROUTE.IMPORTED_POINT_CENSUS);
        break;
      case 4:
        router.push(ORG_ROUTE.POINT_SLIDER_SETTINGS);
        break;
      case 5:
        router.push(ORG_ROUTE.CUSTOM_POINT_SYNC);
        break;
      default:
        router.push(ORG_ROUTE.ADD_CUSTOM_POINTS);
        break;
    }
  };

  return (
    <Tabs
      list={activityTabs}
      activeTab={activeTab}
      handleTabChange={handleTabsChange}
      Justifycontent='center'
      indicator={true}
      fullBorderBottom={'1px solid #959CA9'}
      mb={'0'}
      mt={'0'}
    />
  );
};

export default TabContainer;
