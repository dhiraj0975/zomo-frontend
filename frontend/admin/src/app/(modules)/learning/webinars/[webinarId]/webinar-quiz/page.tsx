'use client';

// Libraries
import { useParams } from 'next/navigation';
import Box from '@mui/material/Box';

// Common Components
import Quiz from '@/components/CommonPages/quiz';

// Utils
import { modulesAccess } from '@/utils/allowRoles';
import withRole from '@/utils/withRole';
import Meta from '@/utils/meta';
import { NULL } from '@common/constants/defaults';
import { webinarQuizListTable } from '@/utils/breadcrumbList';
import { useBreadcrumb } from '@/utils/useBreadcrumb';

// Redux
import { useSelector, RootState } from '@/redux/store';
import {
  setWebinarQuizList,
  setWebinarQuizListActions,
} from '@/redux/slices/questionsSlice';

const Quizzes = () => {
  const params = useParams<{
    webinarId: string;
  }>();
  const webinarId = params?.webinarId ? parseInt(params?.webinarId) : NULL;

  useBreadcrumb('Learning', webinarQuizListTable);

  const { webinarQuizList } = useSelector(
    (state: RootState) => state.questionsReducer
  );

  return (
    <Box>
      <Meta title='Quiz' description='' />
      <Quiz
        routePath={`/learning/webinars/${webinarId}/webinar-quiz`}
        webinarId={webinarId}
        quizzesList={webinarQuizList}
        setQuizzesList={setWebinarQuizList}
        setQuizzesListActions={setWebinarQuizListActions}
      />
    </Box>
  );
};

export default withRole(Quizzes, modulesAccess?.questions?.quizzes?.quiz?.list);
