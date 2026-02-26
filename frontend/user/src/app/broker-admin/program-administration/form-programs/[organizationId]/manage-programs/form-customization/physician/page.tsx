'use client';

// Libraries
import React from 'react';
import { useParams, useRouter } from 'next/navigation';

// Common Components
import Physician from '@/components/CommonPages/Programs/FormCustomization/Physician';

// Utils
import { BROKER_ADMIN_ROUTE } from '@/utils/routeConstant';
import { brokerAdminModulesAccess } from '@/utils/allowRoles';
import WithRole from '@/utils/withRole';

const ManagePrograms = () => {
  const router = useRouter();

  const { organizationId } = useParams<any>();

  return (
    <Physician
      organizationId={parseInt(organizationId)}
      goToDashboard={() => router.push(BROKER_ADMIN_ROUTE.DASHBOARD)}
    />
  );
};

export default WithRole(
  ManagePrograms,
  brokerAdminModulesAccess.programAdministration.formPrograms.formCustomization
    .physician
);
