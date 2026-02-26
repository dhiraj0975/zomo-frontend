'use client';

// Libraries
import { useParams, useRouter } from 'next/navigation';
import _size from 'lodash/size';

// Common Components
import AddUser from '../../../AddUser';

// Utils
import { BROKER_ADMIN_ROUTE } from '@/utils/routeConstant';
import ROLE from '@common/constants/roles';
import { ROLE_NAME } from '@common/constants/roleNames';
import WithRole from '@/utils/withRole';
import { brokerAdminModulesAccess } from '@/utils/allowRoles';
import { EMPTY_STRING, NULL } from '@common/constants/defaults';

// Redux
import { RootState, useDispatch, useSelector } from '@/redux/store';
import { setBrokersListRefetch } from '@/redux/slices/brokerSlices/firmManagementSlice';

const AddRegionalAdministrators = () => {
  const router = useRouter();
  const { id } = useParams<any>();
  const userId = _size(id) > 0 ? parseInt(id[0]) : NULL;

  const dispatch = useDispatch();
  const { tableFilter } = useSelector((state: RootState) => state.commonSlice);

  return (
    <AddUser
      userId={userId}
      moduleTitle='All Brokers'
      pageTitle='Add Broker'
      roleId={ROLE.BROKER}
      createRole={ROLE_NAME[ROLE.BROKER]}
      userAdded={() => dispatch(setBrokersListRefetch(true))}
      redirection={() => {
        router.push(
          `${BROKER_ADMIN_ROUTE.BROKERS}${tableFilter.brokers || EMPTY_STRING}`
        );
      }}
      goBackAfterAvatarSelectionPath={`${BROKER_ADMIN_ROUTE.ADD_BROKERS}/${userId}`}
    />
  );
};

export default WithRole(
  AddRegionalAdministrators,
  brokerAdminModulesAccess.firmManagement.brokers.add
);
