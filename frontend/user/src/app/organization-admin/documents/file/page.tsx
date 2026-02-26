'use client';

// Libraries
import React from 'react';

// Common Components
import File from '@/components/CommonPages/Documents/File';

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
  return <File pagePath={ORG_ROUTE.FILES} />;
};

export default WithRole(ViewFiles, modulesAccess.documents.file);
