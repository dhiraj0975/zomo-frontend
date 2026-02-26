'use client';

// Libraries
import React from 'react';
import { useParams } from 'next/navigation';

// Common Components
import File from '@/components/CommonPages/Documents/File';

// Utils
import WithRole from '@/utils/withRole';
import { BROKER_ADMIN_ROUTE } from '@/utils/routeConstant';
import { brokerAdminModulesAccess } from '@/utils/allowRoles';

const ViewFiles = () => {
  const { organizationId } = useParams<any>();

  return (
    <File
      organizationId={parseInt(organizationId)}
      pagePath={`${BROKER_ADMIN_ROUTE.FILE_LIST}/${organizationId}/view-files`}
      hideActions
    />
  );
};

export default WithRole(
  ViewFiles,
  brokerAdminModulesAccess.programAdministration.documents.fileList.viewFiles
);
