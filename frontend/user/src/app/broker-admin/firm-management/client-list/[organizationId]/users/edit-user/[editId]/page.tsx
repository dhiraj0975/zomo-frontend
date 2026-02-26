'use client';

// Libraries
import React from 'react';
import { useParams } from 'next/navigation';

// Common Components
import EditUser from '@/components/CommonPages/EditUser';

// Utils
import WithRole from '@/utils/withRole';
import { BROKER_ADMIN_ROUTE } from '@/utils/routeConstant';
import { brokerAdminModulesAccess } from '@/utils/allowRoles';

const EditUserForm = () => {
  const { organizationId, editId } = useParams<any>();

  return (
    <EditUser
      organizationId={parseInt(organizationId)}
      editId={parseInt(editId)}
      pagePath={`${BROKER_ADMIN_ROUTE.CLIENT_LIST}/${organizationId}/users/edit-user/${editId}`}
      isReadOnly
    />
  );
};

export default WithRole(
  EditUserForm,
  brokerAdminModulesAccess.firmManagement.clientList.users.editUser
);
