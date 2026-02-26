'use client';

import { Fragment, useEffect, useState } from 'react';
import EmptyTable from '@/components/Table/EmptyTable';
import _size from 'lodash/size';
import _join from 'lodash/join';
import Stack from '@mui/material/Stack';
import TableCell from '@mui/material/TableCell';
import TableRow from '@mui/material/TableRow';
import CustomTable from '@/components/Table';
import useMediaQuery from '@mui/material/useMediaQuery';
import Grid from '@mui/material/Grid';
import _map from 'lodash/map';
import _find from 'lodash/find';
import { useParams, useRouter, useSearchParams } from 'next/navigation';
import {
  SCREEN_SOLUTION,
  BUTTON_TYPE,
  LIMIT,
  NULL,
} from '@common/constants/defaults';
import TableRowsLoader from '@/components/Table/tableRowsLoader';
import { useErrorToast, useServerToast } from '@/utils/serverError';
import ReOrderListModal from '@/components/ReOrderListModal';
import {
  addRemoveCaptain,
  addTeamMembers,
  deleteTeamMembers,
  teamMembersPaginate,
  teamMembersListing,
  teamMemberReorder,
  getUsersList,
} from '@/redux/actions/oragnizationActions/Challenges';
import Filter from '@/components/Filter';
import useAuth from '@/contexts/useAuth';
import { useFormik } from 'formik';
import * as Yup from 'yup';
import SelectBox from '@/components/SelectBox';
import Button from '@/components/Button';
import ActionButton from '@/components/Table/actionButton';
import { BackSvg, DeleteSvg } from '@/images/module';
import CustomizedSwitch from '@/components/Switch/Switch';
import PageContainer from '@/components/Container/pageContainer';
import ConfirmationModal from '@/components/Modal/ConfirmtionModal';
import DeleteConfirmationModal from '@/components/Modal/DeleteConfirmation';
import { useTranslation } from '@/contexts/LangContext';
import {
  manageMembersColumns,
  manageMembersReorderingColumns,
} from '@/utils/tableColumns';
import WithRole from '@/utils/withRole';
import { useApiQueries } from '@/api';
import IconButtonStyled from '@/components/IconButton';
import { modulesAccess } from '@/utils/allowRoles';
import { ORG_ROUTE } from '@/utils/routeConstant';
import { setPageRoute } from '@common/helpers/defaults';

const ManageMembers = () => {
  const { addUpdateQuery, deleteQuery, getListQuery, getPaginationQuery } =
    useApiQueries();
  const router = useRouter();
  const { t } = useTranslation();
  const { id } = useParams<any>();
  const { user } = useAuth();
  const scheduleId = _size(id) > 0 ? parseInt(id[0]) : NULL;
  const teamId = _size(id) > 1 ? parseInt(id[1]) : NULL;
  const [users, setUsers] = useState<any>([]);
  const [userLoading, setUserLoading] = useState(false);
  const [addLoading, setAddLoading] = useState(false);
  const [loading, setLoading] = useState(false);
  const [membersList, setMembersList] = useState<any>([]);
  const serverErrorToast = useServerToast();
  const successToast = useErrorToast('success');

  const searchParams = useSearchParams();
  const challengeType: any = searchParams.get('challengeType');
  const searchStr: any = searchParams.get('search');
  const paramsPage: any = searchParams.get('page');
  const currentPage = paramsPage === NULL ? 1 : parseInt(paramsPage);
  const paramsLimit: any = searchParams.get('limit');
  const currentLimit = paramsLimit === NULL ? LIMIT : parseInt(paramsLimit);
  const isMobile = useMediaQuery(SCREEN_SOLUTION.MOBILE);

  const [status, setStatus] = useState<any>(NULL);
  const [updateStatusModal, setUpdateStatusModal] = useState(false);
  const [updateLoading, setUpdateLoading] = useState(false);
  const [openDeleteModal, setOpenDeleteModal] = useState(false);
  const [captainId, setCaptainId] = useState(NULL);
  const [captainLoading, setCaptainLoading] = useState(false);
  const [disable, setDisable] = useState(false);
  const [openReorderModal, setOpenReorderModal] = useState(false);
  const [paginate, setPaginate] = useState({
    total: 0,
    pages: 0,
    page: 1,
    limit: LIMIT,
    assignCaptainStatus: 0,
  });

  // table

  const handlePageChange = (page: number, limit: any) => {
    let route: any = setPageRoute(
      `${ORG_ROUTE.MANAGE_TEAMS}/manage-members/${scheduleId}/${teamId}`,
      paginate.page,
      paginate.limit,
      page,
      limit
    );
    router.push(route);
    setPaginate({ ...paginate, page, limit });
  };

  const refreshData = async (
    page: any,
    searchStr: any,
    limit: any = paginate.limit
  ) => {
    const payload = {
      page,
      limit,
      search_str: searchStr || '',
      team_id: teamId,
    };
    setLoading(true);
    const res = await teamMembersPaginate(getPaginationQuery, payload);
    if (res?.success === 1) {
      setMembersList(res?.data?.list);
      setPaginate({
        ...paginate,
        total: res?.data?.total,
        pages: res?.data?.pages,
        page: res?.data?.page,
        limit: res?.data?.limit,
        assignCaptainStatus: res?.data?.assignCaptainStatus,
      });
      setDisable(res?.data?.assignCaptainStatus === 1);
    } else {
      setMembersList(NULL);
      serverErrorToast(res);
    }
    setLoading(false);
  };

  const handleFilterSubmit = (values: any) => {
    router.replace(
      `${
        ORG_ROUTE.MANAGE_TEAMS
      }/manage-members/${scheduleId}/${teamId}${`?search=${encodeURIComponent(
        values.searchValue
      )}`}`
    );
  };

  const handleFilterReset = () => {
    router.replace(
      `${ORG_ROUTE.MANAGE_TEAMS}/manage-members/${scheduleId}/${teamId}`
    );
  };

  useEffect(() => {
    if (teamId) {
      refreshData(currentPage, searchStr, currentLimit);
    }
  }, [currentPage, searchStr, currentLimit, teamId]);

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
      refreshData(currentPage, searchStr, currentLimit);
    } else {
      serverErrorToast(res);
    }
    setAddLoading(false);
  };

  const getUsers = async (inputValue: string | any[]) => {
    if (inputValue.length >= 3) {
      setUserLoading(true);
      const res = await getUsersList(getListQuery, {
        schedule_id: scheduleId,
        is_team: 'yes',
        team_id: teamId,
        search: inputValue,
      });
      if (res?.success === 1) {
        setUsers(res?.data);
      } else {
        serverErrorToast(res);
      }
      setUserLoading(false);
    }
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
      refreshData(currentPage, searchStr, currentLimit);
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
      refreshData(currentPage, searchStr, currentLimit);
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
      refreshData(currentPage, searchStr, currentLimit);
    } else {
      serverErrorToast(res);
    }
    setCaptainLoading(false);
  };

  return (
    <Fragment>
      {openDeleteModal && (
        <DeleteConfirmationModal
          openModal={openDeleteModal}
          content={'Are you sure that you want to delete this member?'}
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
      <PageContainer
        moduleTitle='Challenges'
        pageTitle='Add Members'
        plugin='Challenge'
        startIcon={
          <IconButtonStyled
            onClick={() => {
              // router.push(`${ORG_ROUTE.MANAGE_TEAMS}/${scheduleId}`);
              router.back();
            }}
            sx={{ mr: 1 }}
          >
            <BackSvg fillColor='var(--icon-opacity)' />
          </IconButtonStyled>
        }
      >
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
            name='member'
            value={formik?.values?.member}
            label='Select User'
            inputOnChange={getUsers}
            optionKey='code_full_name'
            mb={'0'}
            reFetchSearchList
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
      </PageContainer>
      {openReorderModal && (
        <ReOrderListModal
          open={openReorderModal}
          modalTitle='Change Team Members Order'
          close={() => {
            setOpenReorderModal(false);
            refreshData(currentPage, searchStr, currentLimit);
          }}
          listApiType='list'
          listApi={() =>
            teamMembersListing(getListQuery, {
              team_id: teamId,
            })
          }
          reOrderApi={(data: any) =>
            teamMemberReorder(addUpdateQuery, {
              schedule_id: scheduleId,
              team_id: teamId,
              user_id: user?.id,
              org_id: user?.org_id,
              action: 'org',
              reorder_ids: _join(_map(data, 'id'), ','),
            })
          }
          tableColumns={manageMembersReorderingColumns}
          tableBody={(row: any) => (
            <Fragment>
              <TableCell>{row?.users?.full_name}</TableCell>
              <TableCell>
                {row?.scheduleJoin !== NULL || row?.scheduleJoin?.id
                  ? t('Registered')
                  : t('Unregistered')}
              </TableCell>
            </Fragment>
          )}
        />
      )}
      <PageContainer
        moduleTitle=''
        pageTitle=''
        inCardTitle='Manage Members'
        plugin='Challenge'
      >
        <Grid container spacing={2}>
          <Grid size={{ xs: 12, md: challengeType === '1' ? 6 : 12 }}>
            <Filter
              handleSubmit={handleFilterSubmit}
              handleReset={handleFilterReset}
            />
          </Grid>
          {challengeType === '1' && (
            <Grid size={{ xs: 12, md: 6 }}>
              <Stack
                direction={{ xs: 'column', md: 'row' }}
                gap={2}
                justifyContent={'end'}
              >
                <Button
                  onClick={() => {
                    setOpenReorderModal(true);
                  }}
                  minwidth={isMobile ? '100%' : 'fit-content'}
                  text='Change Team Members Order'
                />
              </Stack>
            </Grid>
          )}
        </Grid>
        <CustomTable
          col={manageMembersColumns}
          handlePageChange={handlePageChange}
          page={paginate?.page}
          totalRecords={paginate?.total}
          totalPages={paginate?.pages}
          limit={paginate?.limit}
          pagination={true}
        >
          {loading ? (
            <TableRowsLoader
              columnNum={_size(manageMembersColumns)}
              rowsNum={_size(membersList) || LIMIT}
            />
          ) : _size(membersList) === 0 ? (
            <EmptyTable colNum={_size(manageMembersColumns)} />
          ) : (
            _map(membersList, (row, index: number) => (
              <TableRow key={index}>
                <TableCell>{row?.users?.full_name}</TableCell>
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
                        id: row?.id,
                        user_id: row?.user_id,
                        status: row?.status === 1 ? 0 : 1,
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
                        member_id: row?.id,
                        team_id: teamId,
                        user_id: row?.user_id,
                        schedule_id: scheduleId,
                      });
                      setOpenDeleteModal(true);
                    }}
                  />
                </TableCell>
                <TableCell>
                  <Button
                    type={BUTTON_TYPE.BUTTON}
                    loading={captainId === row?.id ? captainLoading : false}
                    minwidth={'fit-content'}
                    padding={'6px 15px'}
                    height={'56px'}
                    backgroundColor={row?.iscaptain ? '#F1416C' : '#1DC894'}
                    disabled={disable && !row?.iscaptain}
                    borderColor={row?.iscaptain ? '#F1416C' : '#1DC894'}
                    text={row?.iscaptain ? 'Un-assign(c)' : 'Assign(c)'}
                    onClick={() => {
                      if (captainLoading) return;
                      setCaptainId(row?.id);
                      assignCaptain(row);
                    }}
                  />
                </TableCell>
              </TableRow>
            ))
          )}
        </CustomTable>
      </PageContainer>
    </Fragment>
  );
};

export default WithRole(ManageMembers, modulesAccess.challenges);
