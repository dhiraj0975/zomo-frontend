'use client';

// Libraries
import Box from '@mui/material/Box';
import { useSearchParams, useParams } from 'next/navigation';
import _includes from 'lodash/includes';

// Common Components
import AddCommentSection from '@/components/GlobalCoachUserActions/Comments/AddComment';

// Utils
import ROLE from '@common/constants/roles';
import Meta from '@/utils/meta';
import { modulesAccess } from '@/utils/allowRoles';
import withRole from '@/utils/withRole';
import { NULL } from '@common/constants/defaults';
import { globalCoachOrganizationCommentsTypeAdd } from '@/utils/breadcrumbList';
import { useBreadcrumb } from '@/utils/useBreadcrumb';

// Hook
import useAuth from '@/contexts/useAuth';

const AddComment = () => {
  const params = useParams<{
    organizationId: string;
    userId: string;
    id: string[];
  }>();
  const organizationId = params?.organizationId
    ? parseInt(params.organizationId)
    : NULL;
  const userId = params?.userId ? parseInt(params.userId) : NULL;
  const commentId = params?.id?.[0] ? parseInt(params.id[0]) : NULL;

  const { userRole }: any = useAuth();
  const searchParams = useSearchParams();
  const activeTab: any = searchParams.get('tab');

  const currentType = activeTab === '0' ? 'Task' : 'Note';

  const isCoach = _includes([ROLE.COACH], userRole);
  useBreadcrumb(
    'Users',
    globalCoachOrganizationCommentsTypeAdd(
      isCoach,
      organizationId,
      userId,
      commentId ? `Edit ${currentType}` : `Add ${currentType}`,
      activeTab
    )
  );

  return (
    <Box>
      <Meta title={`${commentId ? 'Edit' : 'Add'} Comment`} description='' />
      <AddCommentSection
        organizationId={organizationId}
        userId={userId}
        commentId={commentId}
        activeTab={activeTab}
        currentType={currentType}
      />
    </Box>
  );
};

export default withRole(
  AddComment,
  modulesAccess?.globalCoachAndCoach?.administration?.organizations?.users
    ?.comments?.addType
);
