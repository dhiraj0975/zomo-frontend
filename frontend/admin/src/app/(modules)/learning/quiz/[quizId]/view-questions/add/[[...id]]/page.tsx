'use client';

// Libraries
import { useParams } from 'next/navigation';
import Box from '@mui/material/Box';

// Common Components
import AddNewQuestion from '@/components/CommonPages/quiz/viewQuestions/add';

// Utils
import { modulesAccess } from '@/utils/allowRoles';
import withRole from '@/utils/withRole';
import { quizQuestionAdd } from '@/utils/breadcrumbList';
import { NULL } from '@common/constants/defaults';
import Meta from '@/utils/meta';
import { useBreadcrumb } from '@/utils/useBreadcrumb';

const AddQuestion = () => {
  const params = useParams<{ quizId: string; id: string[] }>();
  const quizId = params?.quizId ? parseInt(params.quizId) : NULL;
  const questionId = params?.id?.[0] ? parseInt(params.id[0]) : NULL;

  useBreadcrumb(
    'Learning',
    quizQuestionAdd(quizId, questionId ? 'Edit Question' : 'Add Question')
  );

  return (
    <Box>
      <Meta
        title={questionId ? 'Edit Question' : 'Add Question'}
        description=''
      />
      <AddNewQuestion
        routePath={`/learning/quiz/${quizId}/view-questions`}
        quizId={quizId}
        questionId={questionId}
      />
    </Box>
  );
};

export default withRole(
  AddQuestion,
  modulesAccess?.questions?.quizzes?.quiz?.viewQuestions?.add
);
