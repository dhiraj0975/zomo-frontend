'use client';

// Libraries
import { useParams } from 'next/navigation';
import Box from '@mui/material/Box';

// Common Components
import Sections from '@/components/CommonPages/quiz/viewSections';

// Utils
import { modulesAccess } from '@/utils/allowRoles';
import withRole from '@/utils/withRole';
import { NULL } from '@common/constants/defaults';
import Meta from '@/utils/meta';
import { webinarQuizSectionsTable } from '@/utils/breadcrumbList';
import { useBreadcrumb } from '@/utils/useBreadcrumb';

const ViewSections = () => {
  const params = useParams<{
    quizId: string;
    webinarId: string;
  }>();
  const quizId = params?.quizId ? parseInt(params?.quizId) : NULL;
  const webinarId = params?.webinarId ? parseInt(params?.webinarId) : NULL;

  useBreadcrumb('Learning', webinarQuizSectionsTable(webinarId));

  return (
    <Box>
      <Meta title='Sections' description='' />
      <Sections
        routePath={`/learning/webinars/${webinarId}/webinar-quiz/${quizId}/view-sections`}
        quizId={quizId}
        webinarId={webinarId}
      />
    </Box>
  );
};

export default withRole(
  ViewSections,
  modulesAccess?.questions?.quizzes?.quiz?.viewSections?.list
);
