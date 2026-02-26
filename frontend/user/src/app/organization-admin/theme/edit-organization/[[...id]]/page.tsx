'use client';

// Libraries
import React from 'react';
import { useParams } from 'next/navigation';
import _size from 'lodash/size';

// Common Components
import ChampionAssignedTab from '@/components/ChampionRole/ChampionAssignedTab';
import PageContainer from '@/components/Container/pageContainer';
import EditOrganizationForm from '@/components/CommonPages/EditOrganization';

// Utils
import WithRole from '@/utils/withRole';
import { modulesAccess } from '@/utils/allowRoles';
import { NULL } from '@common/constants/defaults';
import { ORG_ROUTE } from '@/utils/routeConstant';

const ChampionEditOrganization = () => {
  const { id } = useParams<any>();
  const paramsId = _size(id) > 0 ? parseInt(id?.[0]) : NULL;

  return (
    <PageContainer
      moduleTitle='Theme'
      pageTitle={paramsId ? 'Edit Organization Logo' : 'Assigned User'}
    >
      {paramsId ? (
        <EditOrganizationForm editId={paramsId} />
      ) : (
        <ChampionAssignedTab route={ORG_ROUTE.CHAMPION_EDIT_ORGANIZATION} />
      )}
    </PageContainer>
  );
};

export default WithRole(
  ChampionEditOrganization,
  modulesAccess.theme.editOrganization
);
