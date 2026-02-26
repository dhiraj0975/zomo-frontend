'use client';

import React from 'react';
import _map from 'lodash/map';
import _size from 'lodash/size';
import WithRole from '@/utils/withRole';
import { ORG_ROUTE } from '@/utils/routeConstant';
import { useParams } from 'next/navigation';
import CustomPointListTable from '../../components/CustomPointListTable';
import { modulesAccess } from '@/utils/allowRoles';

const ImportedPointsListData = () => {
  const { id } = useParams<any>();
  return (
    <CustomPointListTable
      requestId={id}
      navigateRoute={`${ORG_ROUTE.IMPORTED_POINT_CENSUS}/${id}`}
    />
  );
};

export default WithRole(
  ImportedPointsListData,
  modulesAccess.incentive.uploadCustomPoints
);
