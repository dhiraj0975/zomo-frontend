'use client';

// Libraries
import { useSearchParams } from 'next/navigation';
import Box from '@mui/material/Box';
import _map from 'lodash/map';

// Common Components
import DataMapping from './dataMapping';
import ImportDataTable from './importDataTable';

// Utils
import Meta from '@/utils/meta';
import { modulesAccess } from '@/utils/allowRoles';
import withRole from '@/utils/withRole';
import { useBreadcrumb } from '@/utils/useBreadcrumb';
import { importWeightLossDataMapping } from '@/utils/breadcrumbList';

const CensusDataMapping = () => {
  const searchParams = useSearchParams();
  const type: any = searchParams.get('type');

  useBreadcrumb('Data Mapping', importWeightLossDataMapping);

  return (
    <Box>
      <Meta title='Data Mapping' description='' />
      {(type === 'mapping_data' || type === 'view_mapping_data') && (
        <DataMapping />
      )}
      {type === 'show_mapping_data' && <ImportDataTable />}
    </Box>
  );
};

export default withRole(
  CensusDataMapping,
  modulesAccess?.challenges?.importWeightLossData?.list
);
