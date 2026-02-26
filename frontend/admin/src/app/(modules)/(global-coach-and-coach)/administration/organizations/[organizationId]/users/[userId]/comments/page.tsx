'use client';

// Libraries
import Box from '@mui/material/Box';
import { useParams } from 'next/navigation';
import _includes from 'lodash/includes';

// Common Components
import CommentsSection from '@/components/GlobalCoachUserActions/Comments';

// Utils
import ROLE from '@common/constants/roles';
import Meta from '@/utils/meta';
import { modulesAccess } from '@/utils/allowRoles';
import withRole from '@/utils/withRole';
import { NULL } from '@common/constants/defaults';
import { globalCoachOrganizationCommentsTab } from '@/utils/breadcrumbList';
import { useBreadcrumb } from '@/utils/useBreadcrumb';

// Hook
import useAuth from '@/contexts/useAuth';

const Comments = () => {
  const params = useParams<{ organizationId: string; userId: string }>();
  const organizationId = params?.organizationId
    ? parseInt(params.organizationId)
    : NULL;
  const userId = params?.userId ? parseInt(params.userId) : NULL;

  const { userRole }: any = useAuth();

  const isCoach = _includes([ROLE.COACH], userRole);
  useBreadcrumb(
    'Users',
    globalCoachOrganizationCommentsTab(isCoach, organizationId)
  );

  return (
    <Box>
      <Meta title='Comments' description='' />
      <CommentsSection organizationId={organizationId} userId={userId} />
    </Box>
  );
};

export default withRole(
  Comments,
  modulesAccess?.globalCoachAndCoach?.administration?.organizations?.users
    ?.comments?.list
);
