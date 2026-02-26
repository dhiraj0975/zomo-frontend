'use client';

// Libraries
import Box from '@mui/material/Box';
import { useParams } from 'next/navigation';
import _includes from 'lodash/includes';

// Common Components
import EventAttendanceSection from '@/components/GlobalCoachUserActions/EventAttendance';

// Utils
import ROLE from '@common/constants/roles';
import { modulesAccess } from '@/utils/allowRoles';
import withRole from '@/utils/withRole';
import Meta from '@/utils/meta';
import { NULL } from '@common/constants/defaults';
import { globalCoachOrganizationEventAttendanceTable } from '@/utils/breadcrumbList';
import { useBreadcrumb } from '@/utils/useBreadcrumb';

// Hook
import useAuth from '@/contexts/useAuth';

const EventAttendance = () => {
  const params = useParams<{ organizationId: string; userId: string }>();
  const organizationId = params?.organizationId
    ? parseInt(params.organizationId)
    : NULL;
  const userId = params?.userId ? parseInt(params.userId) : NULL;

  const { userRole }: any = useAuth();

  const isCoach = _includes([ROLE.COACH], userRole);
  useBreadcrumb(
    'Users',
    globalCoachOrganizationEventAttendanceTable(isCoach, organizationId)
  );

  return (
    <Box>
      <Meta title='Event Attendance' description='' />
      <EventAttendanceSection organizationId={organizationId} userId={userId} />
    </Box>
  );
};

export default withRole(
  EventAttendance,
  modulesAccess?.globalCoachAndCoach?.administration?.organizations?.users
    ?.eventAttendance
);
