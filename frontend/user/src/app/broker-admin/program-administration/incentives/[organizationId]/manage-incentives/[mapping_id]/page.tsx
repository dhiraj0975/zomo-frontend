'use client';

// Libraries
import { Fragment } from 'react';
import _map from 'lodash/map';
import { useParams, useSearchParams } from 'next/navigation';

// Common Components
import DataMapping from './components/DataMapping';
import ImportDataTable from './components/ImportDataTable';

// Utils
import { BROKER_ADMIN_ROUTE } from '@/utils/routeConstant';

const CensusDataMapping = () => {
  const searchParams = useSearchParams();
  const type: any = searchParams.get('type');

  const { organizationId } = useParams<any>();

  return (
    <Fragment>
      {(type === 'mapping_data' || type === 'view_mapping_data') && (
        <DataMapping
          organizationId={parseInt(organizationId)}
          pagePath={`${BROKER_ADMIN_ROUTE.INCENTIVES}/${organizationId}/manage-incentives`}
        />
      )}
      {type === 'show_mapping_data' && (
        <ImportDataTable
          organizationId={parseInt(organizationId)}
          pagePath={`${BROKER_ADMIN_ROUTE.INCENTIVES}/${organizationId}/manage-incentives`}
        />
      )}
    </Fragment>
  );
};

export default CensusDataMapping;
