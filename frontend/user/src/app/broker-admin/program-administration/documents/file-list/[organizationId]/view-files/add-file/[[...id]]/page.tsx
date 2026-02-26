'use client';

// Libraries
import React from 'react';
import { useParams } from 'next/navigation';

// Common Components
import AddFile from '@/components/CommonPages/Documents/File/AddFile';

// Utils
import WithRole from '@/utils/withRole';
import { BROKER_ADMIN_ROUTE } from '@/utils/routeConstant';
import { brokerAdminModulesAccess } from '@/utils/allowRoles';

const AddFiles = () => {
  const { organizationId } = useParams<any>();

  return (
    <AddFile
      organizationId={parseInt(organizationId)}
      pagePath={`${BROKER_ADMIN_ROUTE.FILE_LIST}/${organizationId}/view-files`}
    />
  );
};

export default WithRole(
  AddFiles,
  brokerAdminModulesAccess.programAdministration.documents.fileList.addFile
);
