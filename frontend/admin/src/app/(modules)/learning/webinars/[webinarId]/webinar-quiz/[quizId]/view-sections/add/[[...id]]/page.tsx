'use client';

// Libraries
import { useParams } from 'next/navigation';
import Box from '@mui/material/Box';

// Common Components
import AddNewSection from '@/components/CommonPages/quiz/viewSections/addSection';

// Utils
import { modulesAccess } from '@/utils/allowRoles';
import withRole from '@/utils/withRole';
import { NULL } from '@common/constants/defaults';
import Meta from '@/utils/meta';
import { webinarQuizSectionAdd } from '@/utils/breadcrumbList';
import { useBreadcrumb } from '@/utils/useBreadcrumb';

const AddSection = () => {
  const params = useParams<{
    quizId: string;
    id: string[];
    webinarId: string;
  }>();
  const quizId = params?.quizId ? parseInt(params.quizId) : NULL;
  const sectionId = params?.id?.[0] ? parseInt(params.id[0]) : NULL;
  const webinarId = params?.webinarId ? parseInt(params?.webinarId) : NULL;

  useBreadcrumb(
    'Learning',
    webinarQuizSectionAdd(
      webinarId,
      quizId,
      sectionId ? 'Edit Section' : 'Add Section'
    )
  );

  return (
    <Box>
      <Meta title={sectionId ? 'Edit Section' : 'Add Section'} description='' />
      <AddNewSection
        routePath={`/learning/webinars/${webinarId}/webinar-quiz/${quizId}/view-sections`}
        quizId={quizId}
        sectionId={sectionId}
        webinarId={webinarId}
      />
    </Box>
  );
};

export default withRole(
  AddSection,
  modulesAccess?.questions?.quizzes?.quiz?.viewSections?.add
);
