'use client';

// Libraries
import React from 'react';

// Common Components
import AddActivities from '@/components/CommonPages/UpcomingActivities/ManualActivities/AddActivities';

// Utils
import WithRole from '@/utils/withRole';
import { ORG_ROUTE } from '@/utils/routeConstant';
import { modulesAccess } from '@/utils/allowRoles';
import useLangTranslation from '@/contexts/useLangTranslation';

const AddActivity = () => {
  useLangTranslation({
    menu: ['OrgAdmin'],
    sub_menu: {
      OrgAdmin: ['Menu', 'UpcomingActivities'],
    },
  });
  return <AddActivities pagePath={ORG_ROUTE.UPCOMING_ACTIVITIES} />;
};

export default WithRole(
  AddActivity,
  modulesAccess.upcomingActivities,
  'Upcomingactivities'
);
