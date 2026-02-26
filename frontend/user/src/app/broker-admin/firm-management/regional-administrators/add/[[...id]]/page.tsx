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
import { setRegionalAdministratorsListRefetch } from '@/redux/slices/brokerSlices/firmManagementSlice';

const AddRegionalAdministrators = () => {
  const router = useRouter();
  const { id } = useParams<any>();
  const userId = _size(id) > 0 ? parseInt(id[0]) : NULL;

  const dispatch = useDispatch();
  const { tableFilter } = useSelector((state: RootState) => state.commonSlice);

  return (
    <AddUser
      userId={userId}
      moduleTitle='All Regional Administrators'
      pageTitle='Add Regional Administrator'
      roleId={ROLE.REGIONAL_ADMIN}
      createRole={ROLE_NAME[ROLE.REGIONAL_ADMIN]}
      userAdded={() => dispatch(setRegionalAdministratorsListRefetch(true))}
      redirection={() => {
        router.push(
          `${BROKER_ADMIN_ROUTE.REGIONAL_ADMINISTRATORS}${
            tableFilter.regionalAdministrators || EMPTY_STRING
          }`
        );
      }}
      goBackAfterAvatarSelectionPath={`${BROKER_ADMIN_ROUTE.ADD_REGIONAL_ADMINISTRATORS}/${userId}`}
    />
  );
};

export default WithRole(
  AddRegionalAdministrators,
  brokerAdminModulesAccess.firmManagement.regionalAdministrators.add
);
