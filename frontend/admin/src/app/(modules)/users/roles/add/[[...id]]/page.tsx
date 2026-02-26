'use client';

// Libraries
import * as Yup from 'yup';
import { useState, useEffect } from 'react';
import { useFormik } from 'formik';
import { useRouter, useSearchParams, useParams } from 'next/navigation';
import Typography from '@mui/material/Typography';
import Box from '@mui/material/Box';
import Grid from '@mui/material/Grid';
import Stack from '@mui/material/Stack';
import _size from 'lodash/size';
import _filter from 'lodash/filter';
import _includes from 'lodash/includes';

// Common Components
import Switch from '@/components/Switch';
import Tabs from '@/components/Tabs';
import Button from '@/components/Button';
import { Form, StatusSectionStyled } from '@/styles/common';
import LoadingScreen from '@/components/Loader';
import PermissionSection from '@/components/Permissions';
import Role from './role';
import Access from './access';

// Utils
import { modulesAccess } from '@/utils/allowRoles';
import withRole from '@/utils/withRole';
import {
  BUTTON_TYPE,
  BUTTON_VARIANT_TYPE,
  EMPTY_ARRAY,
  EMPTY_STRING,
  NULL,
  UNDEFINED,
} from '@common/constants/defaults';
import { ROLE_ADD_TYPE } from '@common/constants/roleNames';
import Meta from '@/utils/meta';
import { userRoleAdd } from '@/utils/breadcrumbList';
import { useServerToast, useErrorToast } from '@/utils/serverError';
import { useBreadcrumb } from '@/utils/useBreadcrumb';

// Redux
import { useDispatch, useSelector, RootState } from '@/redux/store';
import { setRolesListRefetch } from '@/redux/slices/usersSlice';

// API
import { useApiQueries } from '@/api';

const AddRole = () => {
  const params = useParams<{ id: string[] }>();
  const roleId = params?.id?.[0] ? parseInt(params.id[0]) : NULL;

  const { getOneQuery, addUpdateQuery, getListQuery } = useApiQueries();
  const router = useRouter();
  const searchParams = useSearchParams();
  const serverErrorToast = useServerToast();
  const successToast = useErrorToast('success');

  const tab: any = searchParams.get('tab');
  const currentTab = tab === NULL ? 0 : parseInt(tab);
  useBreadcrumb(
    'Users',
    userRoleAdd(roleId ? 'Edit User Role' : 'Add User Role')
  );

  const dispatch = useDispatch();
  const { tableFilter } = useSelector(
    (state: RootState) => state.commonReducer
  );

  const [loading, setLoading] = useState(false);
  const [buttonLoading, setButtonLoading] = useState(false);
  const [activeTab, setActiveTab] = useState(currentTab);
  const [modulesList, setModulesList] = useState(EMPTY_ARRAY);
  const [expanded, setExpanded] = useState<string | boolean>(false);
  const [expandedSub, setExpandedSub] = useState<string | boolean>(false);
  const [status, setStatus] = useState(true);
  const [initialValues] = useState<any>({
    title: EMPTY_STRING,
    alias: EMPTY_STRING,
    description: EMPTY_STRING,
    accessCheckList: EMPTY_ARRAY,
    actionIdList: EMPTY_ARRAY,
  });

  const setDefaultValue = async () => {
    setLoading(true);
    try {
      const response: any = await getOneQuery('/role/get-one', {
        id: roleId,
      });
      if (response?.data?.success) {
        formik.setFieldValue(
          'title',
          response?.data?.data?.title || EMPTY_STRING
        );
        formik.setFieldValue(
          'alias',
          response?.data?.data?.alias || EMPTY_STRING
        );
        formik.setFieldValue(
          'description',
          response?.data?.data?.role_desc || EMPTY_STRING
        );
        formik.setFieldValue(
          'accessCheckList',
          response?.data?.data?.access || EMPTY_STRING
        );
        setStatus(response?.data?.data?.status ? true : false);
        setLoading(false);
        return;
      }
      serverErrorToast(response);
    } catch (error) {
      setLoading(false);
      return serverErrorToast(error);
    }
  };

  const getRoleModules = async (roleId: number) => {
    try {
      const response: any = await getListQuery(
        '/role-permission/get-role-modules',
        {
          role_id: roleId,
        }
      );
      if (response?.data?.success) {
        return setModulesList(response?.data?.data);
      }
      serverErrorToast(response);
    } catch (error) {
      return serverErrorToast(error);
    }
  };

  useEffect(() => {
    getRoleModules(roleId || 0);
    if (roleId) setDefaultValue();
  }, []);

  useEffect(() => {
    if (currentTab !== activeTab) {
      setActiveTab(currentTab);
    }
  }, [currentTab]);

  const handleTabChange = (value: number) => {
    setActiveTab(value);
    if (roleId) return router.push(`/users/roles/add/${roleId}?tab=${value}`);
    router.push(`/users/roles/add?tab=${value}`);
  };

  const validationSchema = Yup.object().shape({
    title: Yup.string().required('Title is required.'),
    alias: Yup.string().required('Alias is required.'),
    description: Yup.string().required('Description is required.'),
  });

  const formik = useFormik({
    initialValues,
    validationSchema,
    onSubmit: async (values) => {
      setButtonLoading(true);
      try {
        const response: any = await addUpdateQuery(
          roleId ? '/role/update' : '/role/create',
          {
            id: roleId ? roleId : UNDEFINED,
            title: values?.title,
            alias: values?.alias,
            role_desc: values?.description,
            access: values?.accessCheckList,
            permissions: values?.actionIdList,
            role_company_type: 0,
            status: status ? 1 : 0,
          },
          roleId ? 'put' : UNDEFINED
        );
        if (response?.data?.success) {
          successToast(
            roleId
              ? 'Role has been updated successfully.'
              : 'Role has been created successfully.'
          );
          dispatch(setRolesListRefetch(true));
          return router.push(
            `/users/roles${tableFilter?.roles || EMPTY_STRING}`
          );
        }
        setButtonLoading(false);
        serverErrorToast(response);
      } catch (error) {
        setButtonLoading(false);
        return serverErrorToast(error);
      }
    },
  });

  const addPermission = async (actionId: number) => {
    const actionIds = formik?.values?.actionIdList;
    if (_includes(actionIds, actionId)) {
      formik.setFieldValue(
        'actionIdList',
        _filter(actionIds, (id) => id !== actionId)
      );
    } else {
      formik.setFieldValue('actionIdList', [...actionIds, actionId]);
    }
  };

  const TabPanel: any = (() => {
    switch (activeTab) {
      case 1:
        return <Access formik={formik} />;
      case 2:
        return (
          <PermissionSection
            roleId={roleId}
            modulesList={modulesList}
            save={addPermission}
            expanded={expanded}
            expandedSub={expandedSub}
            setExpanded={setExpanded}
            setExpandedSub={setExpandedSub}
            selectedActionId={formik?.values?.actionIdList}
            addRolePage
          />
        );
      default:
        return <Role formik={formik} />;
    }
  })();

  if (loading) return <LoadingScreen />;

  return (
    <Box>
      <Meta
        title={roleId ? 'Edit User Role' : 'Add User Role'}
        description=''
      />
      <Tabs
        list={ROLE_ADD_TYPE}
        activeTab={activeTab}
        handleTabChange={handleTabChange}
        marginBottom={30}
      />
      <Form onSubmit={formik.handleSubmit} noValidate>
        <Grid container alignItems='center' spacing={2} marginBottom={2.5}>
          <Grid size={{ xs: 12, sm: 12, md: 4, lg: 4 }}>
            <Typography variant='h2'>{ROLE_ADD_TYPE[activeTab]}</Typography>
          </Grid>
          <Grid
            size={{ xs: 12, sm: 12, md: 8, lg: 8 }}
            gap={1.3}
            sx={StatusSectionStyled}
          >
            {roleId && (
              <Box>
                <Stack
                  direction='row'
                  alignItems='center'
                  spacing={1.3}
                  className='cursor-pointer'
                >
                  <Switch
                    defaultChecked={status}
                    onChange={() => setStatus(!status)}
                  />
                  <Typography color='var(--color-title)'>Status</Typography>
                </Stack>
              </Box>
            )}
            <Box>
              <Button
                type={BUTTON_TYPE.SUBMIT}
                variant={BUTTON_VARIANT_TYPE.CONTAINED}
                text={roleId ? 'Update' : 'Create'}
                backgroundColor='var(--color-button-background-alt)'
                borderColor='var(--color-button-background-alt)'
                loading={buttonLoading}
                width={85}
              />
            </Box>
            <Box>
              <Button
                variant={BUTTON_VARIANT_TYPE.CONTAINED}
                text='Cancel'
                backgroundColor='var(--color-button-background-secondary)'
                textColor='var(--color-button-text-secondary)'
                borderColor='var(--color-button-background-secondary)'
                onClick={() =>
                  router.push(
                    `/users/roles${tableFilter?.roles || EMPTY_STRING}`
                  )
                }
                width={85}
              />
            </Box>
          </Grid>
        </Grid>
        <Box maxWidth={{ lg: '90%', xl: '80%' }}>{TabPanel}</Box>
      </Form>
    </Box>
  );
};

export default withRole(AddRole, modulesAccess?.users?.roles?.add);
