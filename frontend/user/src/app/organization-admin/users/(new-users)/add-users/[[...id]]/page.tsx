'use client';

//utils
import { NULL } from '@common/constants/defaults';

//library
import React from 'react';

import { useParams } from 'next/navigation';
import _isEmpty from 'lodash/isEmpty';
import _find from 'lodash/find';
import _map from 'lodash/map';
import _size from 'lodash/size';

//redux
import AddUpdateUserForm from '@/components/CommonPages/EditUser/AddUpdateForm';
import WithRole from '@/utils/withRole';
import PageContainer from '@/components/Container/pageContainer';
import { modulesAccess } from '@/utils/allowRoles';
import useLangTranslation from '@/contexts/useLangTranslation';

const NewUserForm = () => {
  useLangTranslation({
    menu: ['OrgAdmin'],
    sub_menu: {
      OrgAdmin: ['Menu', 'User'],
    },
  });
  const { id } = useParams<any>();
  const type = _size(id) > 0 ? id[0] : NULL;
  const userId = _size(id) > 1 ? parseInt(id[1]) : NULL;

  return (
    <PageContainer moduleTitle={'Users'} pageTitle={'Add New User'}>
      <AddUpdateUserForm type={type} userId={userId} />
    </PageContainer>
  );
};

export default WithRole(NewUserForm, modulesAccess.users.users);
