'use client';

// Libraries
import Box from '@mui/material/Box';
import { useParams } from 'next/navigation';
import _includes from 'lodash/includes';

// Common Components
import EHAResultsSection from '@/components/GlobalCoachUserActions/EHAResults';

// Utils
import ROLE from '@common/constants/roles';
import Meta from '@/utils/meta';
import { modulesAccess } from '@/utils/allowRoles';
import withRole from '@/utils/withRole';
import { NULL } from '@common/constants/defaults';
import { globalCoachOrganizationEhrResults } from '@/utils/breadcrumbList';
import { useBreadcrumb } from '@/utils/useBreadcrumb';

// Hook
import useAuth from '@/contexts/useAuth';

const EHAResults = () => {
  const params = useParams<{ organizationId: string; userId: string }>();
  const organizationId = params?.organizationId
    ? parseInt(params.organizationId)
    : NULL;
  const userId = params?.userId ? parseInt(params.userId) : NULL;

  const { userRole }: any = useAuth();

  const isCoach = _includes([ROLE.COACH], userRole);
  useBreadcrumb(
    'Users',
    globalCoachOrganizationEhrResults(isCoach, organizationId)
  );

  return (
    <Box>
      <Meta title='EHA Results' description='' />
      <EHAResultsSection organizationId={organizationId} userId={userId} />
    </Box>
  );
};

export default withRole(
  EHAResults,
  modulesAccess?.globalCoachAndCoach?.administration?.organizations?.users
    ?.ehaResults
);
