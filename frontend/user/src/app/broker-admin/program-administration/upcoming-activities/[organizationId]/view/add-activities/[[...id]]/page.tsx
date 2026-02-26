'use client';

// Libraries
import React from 'react';
import { useParams } from 'next/navigation';

// Common Components
import AddActivities from '@/components/CommonPages/UpcomingActivities/ManualActivities/AddActivities';

// Utils
import WithRole from '@/utils/withRole';
import { BROKER_ADMIN_ROUTE } from '@/utils/routeConstant';
import { brokerAdminModulesAccess } from '@/utils/allowRoles';

const AddActivity = () => {
  const { organizationId } = useParams<any>();

  return (
    <AddActivities
      organizationId={parseInt(organizationId)}
      pagePath={`${BROKER_ADMIN_ROUTE.UPCOMING_ACTIVITIES}/${organizationId}/view?tab=1`}
    />
  );
};

export default WithRole(
  AddActivity,
  brokerAdminModulesAccess.programAdministration.upcomingActivities.add,
  'Upcomingactivities'
);
