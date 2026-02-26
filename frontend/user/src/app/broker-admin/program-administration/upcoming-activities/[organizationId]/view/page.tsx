'use client';

// Libraries
import React from 'react';
import { useParams } from 'next/navigation';

// Common Components
import UpcomingActivities from '@/components/CommonPages/UpcomingActivities';

// Utils
import WithRole from '@/utils/withRole';
import { BROKER_ADMIN_ROUTE } from '@/utils/routeConstant';
import { brokerAdminModulesAccess } from '@/utils/allowRoles';

const Activities = () => {
  const { organizationId } = useParams<any>();

  return (
    <UpcomingActivities
      organizationId={parseInt(organizationId)}
      pagePath={`${BROKER_ADMIN_ROUTE.UPCOMING_ACTIVITIES}/${organizationId}/view`}
      isReadOnly
    />
  );
};

export default WithRole(
  Activities,
  brokerAdminModulesAccess.programAdministration.upcomingActivities.view,
  'Upcomingactivities'
);
