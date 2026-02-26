'use client';

// Libraries
import { useRouter, useParams } from 'next/navigation';

// Common Components
import ViewForm from '@/components/Forms/viewForm';

// Utils
import { modulesAccess } from '@/utils/allowRoles';
import withRole from '@/utils/withRole';
import { NULL, EMPTY_STRING } from '@common/constants/defaults';
import { globalDataManagerAssessmentsReviewEditFormTable } from '@/utils/breadcrumbList';
import { useBreadcrumb } from '@/utils/useBreadcrumb';

// Redux
import { useDispatch, useSelector, RootState } from '@/redux/store';
import { setOrgSpecificUserListRefetch } from '@/redux/slices/DataManager/usersSlice';

const ViewSubmittedForm = () => {
  const params = useParams<{ organizationId: string; userId: string }>();
  const organizationId = params?.organizationId
    ? parseInt(params?.organizationId)
    : NULL;
  const userId = params?.userId ? parseInt(params?.userId) : NULL;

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
    <ViewForm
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
  ViewSubmittedForm,
  modulesAccess?.globalDataManagerAndDataManager?.dataManagement
    ?.globalDataManagerAssignments?.users?.viewSubmittedForm
);
