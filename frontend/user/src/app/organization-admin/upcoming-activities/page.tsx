'use client';

// Libraries
import React from 'react';

// Common Components
import UpcomingActivities from '@/components/CommonPages/UpcomingActivities';

// Utils
import WithRole from '@/utils/withRole';
import { ORG_ROUTE } from '@/utils/routeConstant';
import { modulesAccess } from '@/utils/allowRoles';
import useLangTranslation from '@/contexts/useLangTranslation';

const Activities = () => {
  useLangTranslation({
    menu: ['OrgAdmin'],
    sub_menu: {
      OrgAdmin: ['Menu', 'UpcomingActivities'],
    },
  });
  return <UpcomingActivities pagePath={ORG_ROUTE.UPCOMING_ACTIVITIES} />;
};

export default WithRole(
  Activities,
  modulesAccess.upcomingActivities,
  'Upcomingactivities'
);
