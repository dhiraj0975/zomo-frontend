'use client';

import ChampionAssignedTab from '@/components/ChampionRole/ChampionAssignedTab';
import { ORG_ROUTE } from '@/utils/routeConstant';
import { useParams } from 'next/navigation';
import React from 'react';

const AssignChampionPagination = () => {
  const { champion_id } = useParams();
  return (
    <ChampionAssignedTab
      route={`${ORG_ROUTE.ASSIGN_CHAMPION}/${champion_id}`}
    />
  );
};

export default AssignChampionPagination;
