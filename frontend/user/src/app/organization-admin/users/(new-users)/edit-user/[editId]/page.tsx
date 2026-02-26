'use client';

// Libraries
import React from 'react';
import { useParams } from 'next/navigation';

// Common Components
import EditUser from '@/components/CommonPages/EditUser';

// Utils
import WithRole from '@/utils/withRole';
import { ORG_ROUTE } from '@/utils/routeConstant';
import { modulesAccess } from '@/utils/allowRoles';
import useLangTranslation from '@/contexts/useLangTranslation';

const EditUserForm = () => {
  useLangTranslation({
    menu: ['OrgAdmin'],
    sub_menu: {
      OrgAdmin: ['Menu', 'User'],
    },
  });
  const { editId } = useParams<any>();

  return (
    <EditUser
      editId={parseInt(editId)}
      pagePath={`${ORG_ROUTE.EDIT_USER}/${editId}`}
    />
  );
};

export default WithRole(EditUserForm, modulesAccess.users.users);
