'use client';

// Libraries
import Box from '@mui/material/Box';

// Common Components
import Quiz from '@/components/CommonPages/quiz';

// Utils
import { modulesAccess } from '@/utils/allowRoles';
import withRole from '@/utils/withRole';
import Meta from '@/utils/meta';
import { quizListTable } from '@/utils/breadcrumbList';
import { useBreadcrumb } from '@/utils/useBreadcrumb';

// Redux
import { useSelector, RootState } from '@/redux/store';
import {
  setQuizzesList,
  setQuizzesListActions,
} from '@/redux/slices/questionsSlice';

const Quizzes = () => {
  useBreadcrumb('Learning', quizListTable);

  const { quizzesList } = useSelector(
    (state: RootState) => state.questionsReducer
  );

  return (
    <Box>
      <Meta title='Quiz' description='' />
      <Quiz
        routePath='/learning/quiz'
        quizzesList={quizzesList}
        setQuizzesList={setQuizzesList}
        setQuizzesListActions={setQuizzesListActions}
      />
    </Box>
  );
};

export default withRole(Quizzes, modulesAccess?.questions?.quizzes?.quiz?.list);
