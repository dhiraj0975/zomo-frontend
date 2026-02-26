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
import { quizSectionAdd } from '@/utils/breadcrumbList';
import { useBreadcrumb } from '@/utils/useBreadcrumb';

const AddSection = () => {
  const params = useParams<{ quizId: string; id: string[] }>();
  const quizId = params?.quizId ? parseInt(params.quizId) : NULL;
  const sectionId = params?.id?.[0] ? parseInt(params.id[0]) : NULL;

  useBreadcrumb(
    'Learning',
    quizSectionAdd(quizId, sectionId ? 'Edit Section' : 'Add Section')
  );

  return (
    <Box>
      <Meta title={sectionId ? 'Edit Section' : 'Add Section'} description='' />
      <AddNewSection
        routePath={`/learning/quiz/${quizId}/view-sections`}
        quizId={quizId}
        sectionId={sectionId}
      />
    </Box>
  );
};

export default withRole(
  AddSection,
  modulesAccess?.questions?.quizzes?.quiz?.viewSections?.add
);
