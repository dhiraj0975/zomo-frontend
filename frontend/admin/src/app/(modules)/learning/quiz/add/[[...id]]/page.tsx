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
import { quizAdd } from '@/utils/breadcrumbList';
import { useBreadcrumb } from '@/utils/useBreadcrumb';

// Redux
import { setQuizzesListRefetch } from '@/redux/slices/questionsSlice';

const AddQuiz = () => {
  const params = useParams<{ id: string[] }>();
  const quizId = params?.id?.[0] ? parseInt(params.id[0]) : NULL;

  useBreadcrumb('Learning', quizAdd(quizId ? 'Edit Quiz' : 'Add Quiz'));

  return (
    <Box>
      <Meta title={quizId ? 'Edit Quiz' : 'Add Quiz'} description='' />
      <AddNewQuiz
        routePath='/learning/quiz'
        quizId={quizId}
        setQuizzesListRefetch={setQuizzesListRefetch}
      />
    </Box>
  );
};

export default withRole(AddQuiz, modulesAccess?.questions?.quizzes?.quiz?.add);
