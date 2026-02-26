'use client';

// Libraries
import React from 'react';
import { useParams } from 'next/navigation';

// Common Components
import Programs from '@/components/CommonPages/Programs';

// Utils
import { BROKER_ADMIN_ROUTE } from '@/utils/routeConstant';
import { brokerAdminModulesAccess } from '@/utils/allowRoles';
import WithRole from '@/utils/withRole';

const ManagePrograms = () => {
  const { organizationId } = useParams<any>();

  return (
    <Programs
      organizationId={parseInt(organizationId)}
      pagePath={`${BROKER_ADMIN_ROUTE.FORM_PROGRAMS}/${organizationId}/manage-programs`}
    />
  );
};

export default WithRole(
  ManagePrograms,
  brokerAdminModulesAccess.programAdministration.formPrograms.managePrograms
);
