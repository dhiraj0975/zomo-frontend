'use client';

// Libraries
import { useParams } from 'next/navigation';
import Box from '@mui/material/Box';

// Common Components
import Questions from '@/components/CommonPages/quiz/viewQuestions';

// Utils
import { modulesAccess } from '@/utils/allowRoles';
import withRole from '@/utils/withRole';
import { NULL } from '@common/constants/defaults';
import Meta from '@/utils/meta';
import { webinarQuizQuestionsTable } from '@/utils/breadcrumbList';
import { useBreadcrumb } from '@/utils/useBreadcrumb';

const ViewQuestion = () => {
  const params = useParams<{
    quizId: string;
    webinarId: string;
  }>();
  const quizId = params?.quizId ? parseInt(params?.quizId) : NULL;
  const webinarId = params?.webinarId ? parseInt(params?.webinarId) : NULL;

  useBreadcrumb('Learning', webinarQuizQuestionsTable(webinarId));

  return (
    <Box>
      <Meta title='Questions' description='' />
      <Questions
        routePath={`/learning/webinars/${webinarId}/webinar-quiz/${quizId}/view-questions`}
        quizId={quizId}
        webinarId={webinarId}
      />
    </Box>
  );
};

export default withRole(
  ViewQuestion,
  modulesAccess?.questions?.quizzes?.quiz?.viewQuestions?.list
);
