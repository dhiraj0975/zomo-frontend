'use client';

// Libraries
import { useParams } from 'next/navigation';
import Box from '@mui/material/Box';

// Common Components
import AddNewQuiz from '@/components/CommonPages/quiz/addQuiz';

// Utils
import { modulesAccess } from '@/utils/allowRoles';
import withRole from '@/utils/withRole';
import { NULL } from '@common/constants/defaults';
import Meta from '@/utils/meta';
import { webinarQuizAdd } from '@/utils/breadcrumbList';
import { useBreadcrumb } from '@/utils/useBreadcrumb';

// Redux
import { setWebinarQuizListRefetch } from '@/redux/slices/questionsSlice';

const AddQuiz = () => {
  const params = useParams<{ webinarId: string; id: string[] }>();
  const quizId = params?.id?.[0] ? parseInt(params.id[0]) : NULL;
  const webinarId = params?.webinarId ? parseInt(params?.webinarId) : NULL;

  useBreadcrumb(
    'Learning',
    webinarQuizAdd(webinarId, quizId ? 'Edit Quiz' : 'Add Quiz')
  );

  return (
    <Box>
      <Meta title={quizId ? 'Edit Quiz' : 'Add Quiz'} description='' />
      <AddNewQuiz
        routePath={`/learning/webinars/${webinarId}/webinar-quiz`}
        quizId={quizId}
        webinarId={webinarId}
        setQuizzesListRefetch={setWebinarQuizListRefetch}
      />
    </Box>
  );
};

export default withRole(AddQuiz, modulesAccess?.questions?.quizzes?.quiz?.add);
