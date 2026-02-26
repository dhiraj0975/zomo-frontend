'use client';

// Libraries
import React from 'react';
import { useParams } from 'next/navigation';

// Common Components
import Incentives from '@/components/CommonPages/Incentives';

// Utils
import { BROKER_ADMIN_ROUTE } from '@/utils/routeConstant';
import { brokerAdminModulesAccess } from '@/utils/allowRoles';
import WithRole from '@/utils/withRole';

const ManageIncentives = () => {
  const { organizationId } = useParams<any>();

  return (
    <Incentives
      organizationId={parseInt(organizationId)}
      pagePath={`${BROKER_ADMIN_ROUTE.INCENTIVES}/${organizationId}/manage-incentives`}
    />
  );
};

export default WithRole(
  ManageIncentives,
  brokerAdminModulesAccess.programAdministration.incentives.manageIncentives
);
