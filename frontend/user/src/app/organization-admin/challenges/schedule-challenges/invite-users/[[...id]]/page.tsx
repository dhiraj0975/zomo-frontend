'use client';

import Stack from '@mui/material/Stack';
import TableCell from '@mui/material/TableCell';
import TableRow from '@mui/material/TableRow';
import { Fragment, useEffect, useState } from 'react';
import {
  BUTTON_TYPE,
  EMPTY_ARRAY,
  EMPTY_FIELD,
  LIMIT,
  NULL,
} from '@common/constants/defaults';
import ROLE from '@common/constants/roles';
import { useFormik } from 'formik';
import {
  deleteInvitedUser,
  getOneScheduleChallenge,
  inviteUsersForChallenge,
} from '@/redux/actions/oragnizationActions/Challenges';
import { useErrorToast, useServerToast } from '@/utils/serverError';
import { getUsersList } from '@/redux/actions/oragnizationActions/users';
import useAuth from '@/contexts/useAuth';
import SelectBox from '@/components/SelectBox';
import CustomTable from '@/components/Table';
import TableRowsLoader from '@/components/Table/tableRowsLoader';
import EmptyTable from '@/components/Table/EmptyTable';
import _size from 'lodash/size';
import _map from 'lodash/map';
import { BackSvg, DeleteSvg } from '@/images/module';
import ActionButton from '@/components/Table/actionButton';
import PageContainer from '@/components/Container/pageContainer';
import { useParams, useRouter } from 'next/navigation';
import Button from '@/components/Button';
import { ORG_ROUTE } from '@/utils/routeConstant';
import * as Yup from 'yup';
import DeleteConfirmationModal from '@/components/Modal/DeleteConfirmation';
import { inviteUsersColumns } from '@/utils/tableColumns';
import WithRole from '@/utils/withRole';
import { useApiQueries } from '@/api';
import IconButtonStyled from '@/components/IconButton';
import { modulesAccess } from '@/utils/allowRoles';

const InviteUsers = () => {
  const { addUpdateQuery, deleteQuery, getListQuery, getOneQuery } =
    useApiQueries();
  const { id } = useParams<any>();
  const scheduleId = _size(id) > 0 ? parseInt(id[0]) : NULL;
  const [loading, setLoading] = useState(false);
  const serverErrorToast = useServerToast();
  const successToast = useErrorToast('success');
  const [users, setUsers] = useState(EMPTY_ARRAY);
  const [userLoading, setUserLoading] = useState(false);
  const [selectedUsers, setSelectedUsers] = useState<any>(EMPTY_ARRAY);
  const router = useRouter();
  const { user } = useAuth();
  const [openDeleteModal, setOpenDeleteModal] = useState(false);
  const [deleteLoading, setDeleteLoading] = useState(false);
  const [deleteRecord, setDeleteRecord] = useState(NULL);

  const formik = useFormik({
    initialValues: {
      invite_user: NULL,
    },
    validationSchema: Yup.object().shape({
      invite_user: Yup.object().required('Please Select User'),
    }),
    onSubmit: (values) => {
      handleInviteUser(values.invite_user);
    },
  });

  useEffect(() => {
    if (scheduleId) {
      setDefaultData(scheduleId);
    }
  }, [scheduleId]);

  const setDefaultData = async (id: any) => {
    setLoading(true);
    const res = await getOneScheduleChallenge(getOneQuery, {
      id,
      org_id: user?.org_id,
    });
    if (res?.success === 1) {
      setSelectedUsers(res?.data?.inviteUserTemp);
    } else {
      serverErrorToast(res);
    }
    setLoading(false);
  };

  const getUsers = async () => {
    setUserLoading(true);
    const res = await getUsersList(getListQuery, {
      role_id: [ROLE.REGISTERED, ROLE.SPOUSE],
      org_id: user.org_id,
      status: 1,
    });
    if (res?.success === 1) {
      setUsers(res?.data);
    } else {
      serverErrorToast(res);
    }
    setUserLoading(false);
  };

  const handleDeleteUser = async () => {
    if (deleteRecord) {
      setDeleteLoading(true);
      const payload = {
        id: deleteRecord?.['id'],
        user_id: deleteRecord?.['user_id'],
      };
      const res = await deleteInvitedUser(deleteQuery, payload);
      if (res?.success === 1) {
        successToast(res?.message);
        handleClose();
        setDefaultData(scheduleId);
      } else {
        serverErrorToast(res);
      }
      setDeleteLoading(false);
    }
  };

  const handleInviteUser = async (newValue: any) => {
    setLoading(true);

    const payload = {
      user_id: newValue.id,
      org_id: user.org_id,
      schedule_id: scheduleId,
      added_by: user.id,
    };

    const res = await inviteUsersForChallenge(addUpdateQuery, payload);
    if (res?.success === 1) {
      successToast(res?.message);
      setDefaultData(scheduleId);
    } else {
      serverErrorToast(res);
    }
    formik.resetForm();
    setLoading(false);
  };

  const handleClose = () => {
    setOpenDeleteModal(false);
    setDeleteRecord(NULL);
  };

  return (
    <Fragment>
      {openDeleteModal && (
        <DeleteConfirmationModal
          openModal={openDeleteModal}
          content={'Are you sure that you want to delete this user?'}
          loading={deleteLoading}
          toggle={handleClose}
          deleteRecord={handleDeleteUser}
        />
      )}
      <PageContainer
        moduleTitle='Challenge'
        pageTitle='Invite Users'
        plugin='Challenge'
        startIcon={
          <IconButtonStyled
            onClick={() => {
              router.back();
            }}
            sx={{ mr: 1 }}
          >
            <BackSvg fillColor='var(--icon-opacity)' />
          </IconButtonStyled>
        }
      >
        <Stack component={'form'} gap={'16px'} onSubmit={formik.handleSubmit}>
          <SelectBox
            list={users}
            loading={userLoading}
            formik={formik}
            name={`invite_user`}
            value={formik?.values?.invite_user}
            label='Search User'
            onDropdownOpen={getUsers}
            optionKey='full_name'
            mb={'0'}
            size={14}
          />
          <Stack direction={'row'} mt={'8px'} gap={'14px'} flexWrap={'wrap'}>
            <Button
              type={BUTTON_TYPE.SUBMIT}
              loading={loading}
              text={'Save'}
              formik={formik}
              effect='progress'
            />
            <Button
              className='outline-primary'
              text='Cancel'
              onClick={() => router.push(ORG_ROUTE.SCHEDULE_CHALLENGES)}
            />
          </Stack>
        </Stack>

        <CustomTable
          col={inviteUsersColumns}
          pagination={false}
          maxHeight={'350px'}
        >
          {loading ? (
            <TableRowsLoader
              columnNum={_size(inviteUsersColumns)}
              rowsNum={LIMIT}
            />
          ) : _size(selectedUsers) === 0 ? (
            <EmptyTable
              colNum={_size(inviteUsersColumns)}
              message='No User Invited Yet'
            />
          ) : (
            _map(selectedUsers, (row, index) => (
              <TableRow key={row.id}>
                <TableCell>{row?.user?.full_name || EMPTY_FIELD}</TableCell>
                <TableCell>
                  <Stack direction={'row'}>
                    <ActionButton
                      icon={<DeleteSvg />}
                      title='Delete'
                      onClick={() => {
                        setOpenDeleteModal(true);
                        setDeleteRecord(row);
                      }}
                    />
                  </Stack>
                </TableCell>
              </TableRow>
            ))
          )}
        </CustomTable>
      </PageContainer>
    </Fragment>
  );
};

export default WithRole(InviteUsers, modulesAccess.challenges);
