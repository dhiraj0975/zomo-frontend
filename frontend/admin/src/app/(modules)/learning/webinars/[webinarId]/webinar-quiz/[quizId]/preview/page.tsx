'use client';

// Libraries
import { useParams } from 'next/navigation';
import Box from '@mui/material/Box';

// Common Components
import PreviewQuiz from '@/components/CommonPages/quiz/preview';

// Utils
import { modulesAccess } from '@/utils/allowRoles';
import withRole from '@/utils/withRole';
import Meta from '@/utils/meta';
import { NULL } from '@common/constants/defaults';
import { webinarQuizPreview } from '@/utils/breadcrumbList';
import { useBreadcrumb } from '@/utils/useBreadcrumb';

const Preview = () => {
  const params = useParams<{
    quizId: string;
    webinarId: string;
  }>();
  const quizId = params?.quizId ? parseInt(params?.quizId) : NULL;
  const webinarId = params?.webinarId ? parseInt(params?.webinarId) : NULL;

  useBreadcrumb('Learning', webinarQuizPreview(webinarId));

  return (
    <Box>
      <Meta title='Preview' description='' />
      <PreviewQuiz quizId={quizId} webinarId={webinarId} />
    </Box>
  );
};

export default withRole(
  Preview,
  modulesAccess?.questions?.quizzes?.quiz?.preview
);
