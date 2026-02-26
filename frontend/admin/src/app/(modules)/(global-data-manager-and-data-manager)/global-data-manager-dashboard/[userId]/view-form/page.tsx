'use client';

// Libraries
import { useRouter } from 'next/navigation';

// Common Components
import ViewForm from '@/components/Forms/viewForm';

// Utils
import { modulesAccess } from '@/utils/allowRoles';
import withRole from '@/utils/withRole';
import { EMPTY_STRING } from '@common/constants/defaults';
import { globalDataManagerDashboardViewFormAdd } from '@/utils/breadcrumbList';
import { useBreadcrumb } from '@/utils/useBreadcrumb';

// Redux
import { useDispatch, useSelector, RootState } from '@/redux/store';
import { setUsersListRefetch } from '@/redux/slices/DataManager/usersSlice';

const ViewSubmittedForm = () => {
  useBreadcrumb('Dashboard', globalDataManagerDashboardViewFormAdd);

  const router = useRouter();

  const dispatch = useDispatch();
  const tableFilter = useSelector(
    (state: RootState) => state.commonReducer.tableFilter
  );

  return (
    <ViewForm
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
  ViewSubmittedForm,
  modulesAccess?.globalDataManagerAndDataManager?.globalDataManagerDashboard
    ?.viewSubmittedForm
);
