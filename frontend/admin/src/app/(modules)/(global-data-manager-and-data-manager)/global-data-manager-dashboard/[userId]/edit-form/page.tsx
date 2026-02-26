'use client';

// Libraries
import { useRouter } from 'next/navigation';

// Common Components
import EditForm from '@/components/Forms/editForm';

// Utils
import { EMPTY_STRING } from '@common/constants/defaults';
import { modulesAccess } from '@/utils/allowRoles';
import withRole from '@/utils/withRole';
import { globalDataManagerDashboardEditFormFormAdd } from '@/utils/breadcrumbList';
import { useBreadcrumb } from '@/utils/useBreadcrumb';

// Redux
import { useDispatch, useSelector, RootState } from '@/redux/store';
import { setUsersListRefetch } from '@/redux/slices/DataManager/usersSlice';

const EditSubmittedForm = () => {
  useBreadcrumb('Dashboard', globalDataManagerDashboardEditFormFormAdd);

  const router = useRouter();

  const dispatch = useDispatch();
  const tableFilter = useSelector(
    (state: RootState) => state.commonReducer.tableFilter
  );

  return (
    <EditForm
      onBack={() => {
        dispatch(setUsersListRefetch(true));
        router.push(
          `/global-data-manager-dashboard${tableFilter?.users || EMPTY_STRING}`
        );
      }}
    />
  );
};

export default withRole(
  EditSubmittedForm,
  modulesAccess?.globalDataManagerAndDataManager?.globalDataManagerDashboard
    ?.editForm
);
