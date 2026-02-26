'use client';

// Libraries
import React from 'react';

// Common Components
import AddFile from '@/components/CommonPages/Documents/File/AddFile';

// Utils
import WithRole from '@/utils/withRole';
import { ORG_ROUTE } from '@/utils/routeConstant';
import { modulesAccess } from '@/utils/allowRoles';
import useLangTranslation from '@/contexts/useLangTranslation';

const ViewFiles = () => {
  useLangTranslation({
    menu: ['OrgAdmin'],
    sub_menu: {
      OrgAdmin: ['Menu', 'Documents'],
    },
  });
  return <AddFile pagePath={ORG_ROUTE.FILES} />;
};

export default WithRole(ViewFiles, modulesAccess.documents.file);
