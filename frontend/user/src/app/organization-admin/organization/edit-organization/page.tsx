'use client';

// Libraries
import React from 'react';

// Common Components
import EditOrganizationForm from '@/components/CommonPages/EditOrganization';

// Contexts
import useLangTranslation from '@/contexts/useLangTranslation';

// Utils
import WithRole from '@/utils/withRole';
import { ORG_ROUTE } from '@/utils/routeConstant';
import { modulesAccess } from '@/utils/allowRoles';

const OrganizationDetails = () => {
  useLangTranslation({
    menu: ['OrgAdmin'],
    sub_menu: {
      OrgAdmin: ['Menu', 'Organization'],
    },
  });

  return (
    <EditOrganizationForm
      moduleTitle='Organization'
      pageTitle='Organization Information'
      cancelRedirectionPath={ORG_ROUTE.DASHBOARD}
    />
  );
};

export default WithRole(OrganizationDetails, modulesAccess.organization);
