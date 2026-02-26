'use client';

// Libraries
import { useRouter, useParams } from 'next/navigation';

// Common Components
import EditForm from '@/components/Forms/editForm';

// Utils
import { EMPTY_STRING, NULL } from '@common/constants/defaults';
import { modulesAccess } from '@/utils/allowRoles';
import withRole from '@/utils/withRole';
import { globalDataManagerAssessmentsReviewEditFormTable } from '@/utils/breadcrumbList';
import { useBreadcrumb } from '@/utils/useBreadcrumb';

// Redux
import { useDispatch, useSelector, RootState } from '@/redux/store';
import { setOrgSpecificUserListRefetch } from '@/redux/slices/DataManager/usersSlice';

const EditSubmittedForm = () => {
  const params = useParams<{ organizationId: string; userId: string }>();

  const organizationId = params?.organizationId
    ? parseInt(params?.organizationId)
    : NULL;

  const router = useRouter();

  const dispatch = useDispatch();
  const tableFilter = useSelector(
    (state: RootState) => state.commonReducer.tableFilter
  );

  useBreadcrumb(
    'Review',
    globalDataManagerAssessmentsReviewEditFormTable(organizationId)
  );

  return (
    <EditForm
      onBack={() => {
        dispatch(setOrgSpecificUserListRefetch(true));
        router.push(
          `/data-management/global-data-manager-assignments/${organizationId}/users${
            tableFilter?.orgSpecificUsers || EMPTY_STRING
          }`
        );
      }}
    />
  );
};

export default withRole(
  EditSubmittedForm,
  modulesAccess?.globalDataManagerAndDataManager?.dataManagement
    ?.globalDataManagerAssignments?.users?.editForm
);
