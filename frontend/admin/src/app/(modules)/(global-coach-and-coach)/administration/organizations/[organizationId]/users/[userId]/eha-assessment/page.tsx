'use client';

// Libraries
import Box from '@mui/material/Box';
import { useParams } from 'next/navigation';
import _includes from 'lodash/includes';

// Common Components
import EhrAssessment from '@/components/GlobalCoachUserActions/EHAAssessment';

// Utils
import ROLE from '@common/constants/roles';
import { modulesAccess } from '@/utils/allowRoles';
import withRole from '@/utils/withRole';
import Meta from '@/utils/meta';
import { NULL } from '@common/constants/defaults';
import { globalCoachOrganizationEhrAssessment } from '@/utils/breadcrumbList';
import { useBreadcrumb } from '@/utils/useBreadcrumb';

// Hook
import useAuth from '@/contexts/useAuth';

const EHRAssessment = () => {
  const params = useParams<{ organizationId: string; userId: string }>();
  const organizationId = params?.organizationId
    ? parseInt(params.organizationId)
    : NULL;
  const userId = params?.userId ? parseInt(params.userId) : NULL;

  const { userRole }: any = useAuth();

  const isCoach = _includes([ROLE.COACH], userRole);
  useBreadcrumb(
    'Users',
    globalCoachOrganizationEhrAssessment(isCoach, organizationId)
  );

  return (
    <Box>
      <Meta title='EHR Assessment' description='' />
      <EhrAssessment organizationId={organizationId} userId={userId} />
    </Box>
  );
};

export default withRole(
  EHRAssessment,
  modulesAccess?.globalCoachAndCoach?.administration?.organizations?.users
    ?.ehrAssessment
);
