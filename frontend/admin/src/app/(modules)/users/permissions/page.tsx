'use client';

// Libraries
import { useEffect, useState } from 'react';
import styled from '@emotion/styled';
import Box from '@mui/material/Box';
import Stack from '@mui/material/Stack';
import Grid from '@mui/material/Grid';
import Typography from '@mui/material/Typography';
import _size from 'lodash/size';

// Common Components
import { BUTTON_TYPE, BUTTON_VARIANT_TYPE } from '@common/constants/defaults';
import Button from '@/components/Button';
import PermissionSection from '@/components/Permissions';
import Roles from './roles';

// Utils
import { modulesAccess } from '@/utils/allowRoles';
import { TableFilterStyled } from '@/styles/common';
import withRole from '@/utils/withRole';
import Meta from '@/utils/meta';
import { permissions } from '@/utils/breadcrumbList';
import { useServerToast, useErrorToast } from '@/utils/serverError';
import { useBreadcrumb } from '@/utils/useBreadcrumb';

// Redux
import { useDispatch, useSelector, RootState } from '@/redux/store';
import { setRolesList } from '@/redux/slices/commonSlice';
import { setModulesList } from '@/redux/slices/usersSlice';

// API
import { useApiQueries } from '@/api';

const StackStyled = styled(Stack)`
  @media (max-width: 1024px) {
    flex-direction: column;
  }
`;

const Permissions = () => {
  const { getDetails, getListQuery, addUpdateQuery } = useApiQueries();

  useBreadcrumb('Users', permissions);
  const dispatch = useDispatch();
  const serverErrorToast = useServerToast();
  const successToast = useErrorToast('success');

  const {
    modulesList: { list, roleId },
  } = useSelector((state: RootState) => state.usersReducer);
  const { isLoading, rolesList } = useSelector(
    (state: RootState) => state.commonReducer
  );

  const [loading, setLoading] = useState(false);
  const [buttonLoading, setButtonLoading] = useState(false);
  const [activeRole, setActiveRole] = useState(1);
  const [expanded, setExpanded] = useState<string | boolean>(false);
  const [expandedSub, setExpandedSub] = useState<string | boolean>(false);

  const refresh = async (roleId: number) => {
    setLoading(true);
    try {
      const response: any = await getListQuery(
        '/role-permission/get-role-modules',
        {
          role_id: roleId,
        }
      );
      if (response?.data?.success) {
        dispatch(
          setModulesList({
            list: response.data.data,
            roleId: roleId,
          })
        );
        return setLoading(false);
      }
      setLoading(false);
      serverErrorToast(response);
    } catch (error) {
      setLoading(false);
      return serverErrorToast(error);
    }
  };

  useEffect(() => {
    if (_size(rolesList) === 0) dispatch(setRolesList(getListQuery));
    if (_size(list) === 0 || roleId === 0) {
      setActiveRole(1);
      refresh(1);
    } else {
      setActiveRole(roleId);
    }
  }, []);

  const handelRoleChange = (value: number) => {
    setActiveRole(value);
    refresh(value);
    setExpanded(false);
    setExpandedSub(false);
  };

  const save = async (actionId: number, permission: number) => {
    setLoading(true);
    try {
      const response: any = await addUpdateQuery('/role-permission/save', {
        role_id: activeRole,
        method_id: actionId,
        permission: permission === 1 ? 0 : 1,
      });
      if (response?.data?.success) {
        successToast('Permission has been changed successfully.');
        refresh(activeRole);
        return;
      }
      setLoading(false);
      serverErrorToast(response);
    } catch (error) {
      setLoading(false);
      return serverErrorToast(error);
    }
  };

  const syncData = async () => {
    setButtonLoading(true);
    try {
      const response: any = await getDetails('/permission-method/sync-methods');
      if (response?.data?.success) {
        successToast('Sync has been done successfully.');
        if (
          response?.data?.data?.addedCount > 0 ||
          response?.data?.data?.deletedCount > 0
        )
          refresh(activeRole);
        return setButtonLoading(false);
      }
      setButtonLoading(false);
      serverErrorToast(response);
    } catch (error) {
      setButtonLoading(false);
      return serverErrorToast(error);
    }
  };

  return (
    <Box>
      <Meta title='Permissions' description='' />
      <Grid container alignItems='center' spacing={2} marginBottom={3.7}>
        <Grid size={{ xs: 12, sm: 12, md: 6, lg: 6 }}>
          <Typography variant='h2'>Permissions</Typography>
        </Grid>
        <Grid size={{ xs: 12, sm: 12, md: 6, lg: 6 }} sx={TableFilterStyled}>
          <Button
            type={BUTTON_TYPE.SUBMIT}
            variant={BUTTON_VARIANT_TYPE.CONTAINED}
            text='Sync'
            onClick={syncData}
            loading={buttonLoading}
            width={85}
          />
        </Grid>
      </Grid>
      <StackStyled direction='row' columnGap={2.5}>
        <Roles
          isLoading={isLoading === 'roles'}
          rolesList={rolesList}
          roleId={activeRole}
          handelRoleChange={handelRoleChange}
        />
        <PermissionSection
          roleId={activeRole}
          loading={loading}
          modulesList={list}
          save={save}
          expanded={expanded}
          expandedSub={expandedSub}
          setExpanded={setExpanded}
          setExpandedSub={setExpandedSub}
        />
      </StackStyled>
    </Box>
  );
};

export default withRole(Permissions, modulesAccess?.users?.permissions);
