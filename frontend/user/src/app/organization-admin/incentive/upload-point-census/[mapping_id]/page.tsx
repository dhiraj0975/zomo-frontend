'use client';

import React, { Fragment } from 'react';
import _map from 'lodash/map';
import { useSearchParams } from 'next/navigation';
import DataMapping from './components/DataMapping';
import ImportDataTable from './components/ImportDataTable';
import WithRole from '@/utils/withRole';
import { modulesAccess } from '@/utils/allowRoles';

const CensusDataMapping = () => {
  const searchParams = useSearchParams();
  const type: any = searchParams.get('type');
  return (
    <Fragment>
      {(type === 'mapping_data' || type === 'view_mapping_data') && (
        <DataMapping />
      )}
      {type === 'show_mapping_data' && <ImportDataTable />}
    </Fragment>
  );
};

export default WithRole(
  CensusDataMapping,
  modulesAccess.incentive.uploadCustomPoints
);
