'use client';

import { useEffect, useState } from 'react';
import CustomTable from '@/components/Table';
import EmptyTable from '@/components/Table/EmptyTable';
import _size from 'lodash/size';
import Stack from '@mui/material/Stack';
import TableCell from '@mui/material/TableCell';
import TableRow from '@mui/material/TableRow';
import _map from 'lodash/map';
import _find from 'lodash/find';
import { useParams } from 'next/navigation';
import { BUTTON_TYPE, LIMIT, NULL } from '@common/constants/defaults';
import ROLE from '@common/constants/roles';
import TableRowsLoader from '@/components/Table/tableRowsLoader';
import { useErrorToast, useServerToast } from '@/utils/serverError';
import {
  addRemoveCaptain,
  addTeamMembers,
  deleteTeamMembers,
  teamMembersListing,
} from '@/redux/actions/oragnizationActions/Challenges';
import { getUsersList } from '@/redux/actions/oragnizationActions/users';
import useAuth from '@/contexts/useAuth';
import { useFormik } from 'formik';
import * as Yup from 'yup';
import SelectBox from '@/components/SelectBox';
import Button from '@/components/Button';
import ActionButton from '@/components/Table/actionButton';
import { DeleteSvg } from '@/images/module';
import CustomizedSwitch from '@/components/Switch/Switch';
import ConfirmationModal from '@/components/Modal/ConfirmtionModal';
import DeleteConfirmationModal from '@/components/Modal/DeleteConfirmation';
import { useTranslation } from '@/contexts/LangContext';
import { manageMembers1Columns } from '@/utils/tableColumns';
import ModalStyled from '@/components/Modal';
import { useApiQueries } from '@/api';

interface ManageMembersProps {
  title: string;
  teamId: number | null;
  open: boolean;
  close: () => void;
}

const ManageMembers = ({ title, teamId, open, close }: ManageMembersProps) => {
  const { addUpdateQuery, deleteQuery, getListQuery } = useApiQueries();
  const { t } = useTranslation();
  const { id } = useParams<any>();
  const { user } = useAuth();
  const scheduleId = _size(id) > 0 ? parseInt(id[0]) : NULL;
  const [users, setUsers] = useState<any>([]);
  const [userLoading, setUserLoading] = useState(false);
  const [addLoading, setAddLoading] = useState(false);
  const [loading, setLoading] = useState(false);
  const [membersList, setMembersList] = useState<any>([]);
  const serverErrorToast = useServerToast();
  const successToast = useErrorToast('success');

  const [status, setStatus] = useState<any>(NULL);
  const [updateStatusModal, setUpdateStatusModal] = useState(false);
  const [updateLoading, setUpdateLoading] = useState(false);
  const [openDeleteModal, setOpenDeleteModal] = useState(false);
  const [captainId, setCaptainId] = useState(NULL);
  const [captainLoading, setCaptainLoading] = useState(false);
  const [disable, setDisable] = useState(false);

  useEffect(() => {
    if (teamId) {
      refreshData(teamId);
    }
  }, [teamId]);

  const formik = useFormik({
    initialValues: {
      member: NULL,
    },
    validationSchema: Yup.object().shape({
      member: Yup.object().required('Please Select User'),
    }),
    onSubmit: (values) => {
      handleAddMembers(values.member);
    },
  });

  const handleAddMembers = async (newValue: any) => {
    setAddLoading(true);
    const payload = {
      team_id: teamId,
      user_id: newValue.id,
      org_id: user.org_id,
      schedule_id: scheduleId,
    };

    const res = await addTeamMembers(addUpdateQuery, payload);
    if (res?.success === 1) {
      formik.resetForm();
      successToast(res?.message);
      refreshData(teamId);
    } else {
      serverErrorToast(res);
    }
    setAddLoading(false);
  };

  const refreshData = async (id: number | null) => {
    const payload = {
      team_id: id,
    };
    setLoading(true);
    const res = await teamMembersListing(getListQuery, payload);
    if (res?.success === 1) {
      setMembersList(res?.data);
    } else {
      setMembersList(NULL);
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

  const handleStatusUpdate = async () => {
    setUpdateLoading(true);

    const payload = {
      id: status.id,
      user_id: status.user_id,
      status: status.status,
    };

    const res = await addTeamMembers(addUpdateQuery, payload, status.id);
    if (res?.success === 1) {
      successToast(res?.message);
      handleClose();
      refreshData(teamId);
    } else {
      serverErrorToast(res);
    }
    setUpdateLoading(false);
  };

  const handleClose = () => {
    setOpenDeleteModal(false);
    setUpdateStatusModal(false);
    setStatus(NULL);
  };

  const handleDelete = async () => {
    setUpdateLoading(true);
    const payload = {
      team_id: teamId,
      user_id: status.user_id,
      schedule_id: scheduleId,
      member_id: status.member_id,
      action: 'delete',
    };
    const res = await deleteTeamMembers(deleteQuery, payload);
    if (res?.success === 1) {
      successToast(res?.message);
      handleClose();
      refreshData(teamId);
    } else {
      serverErrorToast(res);
    }
    setUpdateLoading(false);
  };

  const assignCaptain = async (user: any) => {
    setCaptainLoading(true);
    let payload = {};
    if (user.iscaptain) {
      payload = {
        action: 'un-assign',
        member_id: user.id,
        team_id: teamId,
        user_id: user.user_id,
        schedule_id: scheduleId,
      };
    } else {
      payload = {
        action: 'assign',
        member_id: user.id,
        team_id: teamId,
        user_id: user.user_id,
        schedule_id: scheduleId,
      };
    }
    const res = await addRemoveCaptain(deleteQuery, payload);
    if (res?.success === 1) {
      successToast(res?.message);

      refreshData(teamId);
    } else {
      serverErrorToast(res);
    }
    setCaptainLoading(false);
  };

  useEffect(() => {
    if (_size(membersList) > 0) {
      const find = _find(membersList, { iscaptain: 1 });
      if (find) {
        setDisable(true);
      } else {
        setDisable(false);
      }
    }
  }, [membersList]);

  return (
    <ModalStyled
      open={open}
      width={1000}
      minHeight={'600px'}
      onClose={close}
      title={title}
      closeButton
      stickyHeader
    >
      {openDeleteModal && (
        <DeleteConfirmationModal
          openModal={openDeleteModal}
          content={'Are you sure that you want to delete this Member?'}
          loading={updateLoading}
          toggle={handleClose}
          deleteRecord={handleDelete}
        />
      )}
      {updateStatusModal && (
        <ConfirmationModal
          openModal={updateStatusModal}
          title='Change Status Confirmation'
          loading={updateLoading}
          toggle={handleClose}
          description='Are you sure that you want to change status?'
          action={handleStatusUpdate}
        />
      )}

      <Stack
        direction={'row'}
        component={'form'}
        gap={'16px'}
        mb={'24px'}
        onSubmit={formik.handleSubmit}
      >
        <SelectBox
          list={users}
          loading={userLoading}
          formik={formik}
          name={`member`}
          value={formik?.values?.member}
          label='Select User'
          onDropdownOpen={getUsers}
          optionKey='code_full_name'
          mb={'0'}
          disableClearable
          required
        />
        <Button
          type={BUTTON_TYPE.SUBMIT}
          loading={addLoading}
          formik={formik}
          effect='progress'
          minwidth={'fit-content'}
          padding={'6px 15px'}
          height={56}
          text={'Add Member'}
        />
      </Stack>
      <CustomTable
        col={manageMembers1Columns}
        maxHeight='300px'
        pagination={false}
      >
        {loading ? (
          <TableRowsLoader
            columnNum={_size(manageMembers1Columns)}
            rowsNum={LIMIT}
          />
        ) : _size(membersList) === 0 ? (
          <EmptyTable colNum={_size(manageMembers1Columns)} />
        ) : (
          _map(membersList, (row, index) => (
            <TableRow key={row.id}>
              <TableCell>{`${row.users.first_name} ${row.users.last_name}`}</TableCell>
              <TableCell>
                {row?.scheduleJoin !== NULL || row?.scheduleJoin?.id
                  ? t('Registered')
                  : t('Unregistered')}
              </TableCell>
              <TableCell>
                <CustomizedSwitch
                  defaultChecked={row?.status === 1 ? true : false}
                  onChange={() => {
                    setStatus({
                      id: row.id,
                      user_id: row.user_id,
                      status: row.status === 1 ? 0 : 1,
                    });
                    setUpdateStatusModal(!updateStatusModal);
                  }}
                />
              </TableCell>
              <TableCell>
                <ActionButton
                  icon={<DeleteSvg />}
                  title='Delete'
                  onClick={() => {
                    setStatus({
                      member_id: row.id,
                      team_id: teamId,
                      user_id: row.user_id,
                      schedule_id: scheduleId,
                    });
                    setOpenDeleteModal(true);
                  }}
                />
              </TableCell>
              <TableCell>
                <Button
                  type={BUTTON_TYPE.BUTTON}
                  loading={captainId === row.id ? captainLoading : false}
                  minwidth={'fit-content'}
                  padding={'6px 15px'}
                  height={'56px'}
                  backgroundColor={row.iscaptain ? '#F1416C' : '#1DC894'}
                  disabled={disable && !row.iscaptain}
                  borderColor={row.iscaptain ? '#F1416C' : '#1DC894'}
                  text={row.iscaptain ? 'Un-assign(c)' : 'Assign(c)'}
                  onClick={() => {
                    if (captainLoading) return;
                    setCaptainId(row.id);
                    assignCaptain(row);
                  }}
                />
              </TableCell>
            </TableRow>
          ))
        )}
      </CustomTable>
    </ModalStyled>
  );
};

export default ManageMembers;
