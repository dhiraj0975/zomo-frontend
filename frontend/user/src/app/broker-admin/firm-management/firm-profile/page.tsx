'use client';

// Libraries
import React from 'react';

// Common Components
import EditOrganization from '@/components/CommonPages/EditOrganization';

// Contexts
import useLangTranslation from '@/contexts/useLangTranslation';

// Utils
import WithRole from '@/utils/withRole';
import { BROKER_ADMIN_ROUTE } from '@/utils/routeConstant';
import { brokerAdminModulesAccess } from '@/utils/allowRoles';

const OrganizationDetails = () => {
  useLangTranslation({
    menu: ['OrgAdmin'],
    sub_menu: {
      OrgAdmin: ['Menu', 'Organization'],
    },
  });

  return (
    <EditOrganization
      moduleTitle='Firm Management'
      pageTitle='Firm Profile'
      cancelRedirectionPath={BROKER_ADMIN_ROUTE.DASHBOARD}
    />
  );
};

export default WithRole(
  OrganizationDetails,
  brokerAdminModulesAccess.firmManagement.firmProfile
);
