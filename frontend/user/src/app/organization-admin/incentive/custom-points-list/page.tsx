'use client';

import React from 'react';
import _map from 'lodash/map';
import _size from 'lodash/size';
import WithRole from '@/utils/withRole';
import CustomPointListTable from '../components/CustomPointListTable';
import { ORG_ROUTE } from '@/utils/routeConstant';
import { modulesAccess } from '@/utils/allowRoles';

const CustomPointList = () => {
  return <CustomPointListTable navigateRoute={ORG_ROUTE.CUSTOM_POINTS_LIST} />;
};

export default WithRole(
  CustomPointList,
  modulesAccess.incentive.customPointList
);
