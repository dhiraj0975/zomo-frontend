'use client';

import Stack from '@mui/material/Stack';
import TableCell from '@mui/material/TableCell';
import TableRow from '@mui/material/TableRow';
import React, { Fragment, useEffect, useState } from 'react';
import _map from 'lodash/map';
import _size from 'lodash/size';
import _filter from 'lodash/filter';
import _includes from 'lodash/includes';
import { EMPTY_FIELD, LIMIT, NULL } from '@common/constants/defaults';
import PageContainer from '@/components/Container/pageContainer';
import useLangTranslation from '@/contexts/useLangTranslation';
import { ORG_ROUTE } from '@/utils/routeConstant';
import { useParams, useRouter, useSearchParams } from 'next/navigation';
import {
  createTeams,
  deleteTeams,
  teamsPaginate,
} from '@/redux/actions/oragnizationActions/Challenges';
import { useErrorToast, useServerToast } from '@/utils/serverError';
import useAuth from '@/contexts/useAuth';
import { BackSvg, DeleteSvg, EditSvg } from '@/images/module';
import EmptyTable from '@/components/Table/EmptyTable';
import TableRowsLoader from '@/components/Table/tableRowsLoader';
import CustomTable from '@/components/Table';
import { setPageRoute } from '@common/helpers/defaults';
import ActionButton from '@/components/Table/actionButton';
import DeleteConfirmationModal from '@/components/Modal/DeleteConfirmation';
import CustomizedSwitch from '@/components/Switch/Switch';
import Filter from '@/components/Filter';
import ConfirmationModal from '@/components/Modal/ConfirmtionModal';
import Button from '@/components/Button';
import { ManageGroupSVG } from '@/images/module/challenges';
import Typography from '@mui/material/Typography';
import { useTranslation } from '@/contexts/LangContext';
import MergeTeamModal from './components/MergeTeamModal';
import CheckBoxButton from '@/components/CheckBox/CheckBoxButton';
import { manageTeamsColumns } from '@/utils/tableColumns';
import WithRole from '@/utils/withRole';
import { useApiQueries } from '@/api';
import IconButtonStyled from '@/components/IconButton';
import { modulesAccess } from '@/utils/allowRoles';

const ManageTeams = () => {
  const { addUpdateQuery, deleteQuery, getPaginationQuery } = useApiQueries();
  useLangTranslation({
    menu: ['OrgAdmin'],
    sub_menu: {
      OrgAdmin: ['Menu', 'Challenges'],
    },
  });
  const { t } = useTranslation();
  const { id } = useParams<any>();
  const { user } = useAuth();
  const scheduleId = _size(id) > 0 ? parseInt(id[0]) : NULL;
  const editId = _size(id) > 1 ? parseInt(id[1]) : NULL;
  const router = useRouter();
  const [paginateLoading, setPaginateLoading] = useState(false);
  const successToast = useErrorToast('success');
  const serverErrorToast = useServerToast();
  const [paginate, setPaginate] = useState({
    reorderStatus: 0,
    total: 0,
    pages: 0,
    page: 1,
    limit: LIMIT,
  });
  const [teamsList, setTeamsList] = useState<any>([]);
  const searchParams = useSearchParams();
  const searchStr: any = searchParams.get('search');
  const paramsPage: any = searchParams.get('page');
  const currentPage = paramsPage === NULL ? 1 : parseInt(paramsPage);
  const paramsLimit: any = searchParams.get('limit');
  const currentLimit = paramsLimit === NULL ? LIMIT : parseInt(paramsLimit);
  const [openDeleteModal, setOpenDeleteModal] = useState(false);
  const [deleteRecord, setDeleteRecord] = useState(NULL);
  const [deleteLoading, setDeleteLoading] = useState(false);
  const [updateLoading, setUpdateLoading] = useState(false);
  const [updateStatusModal, setUpdateStatusModal] = useState(false);
  const [statusId, setStatusId] = useState(NULL);
  const [status, setStatus] = useState<any>(NULL);
  const [checkedIds, setCheckedIds] = useState<any>([]);
  const [mergeError, setMergeError] = useState(false);
  const [mergeModal, setMergeModal] = useState(false);

  const handleCheckBoxChange = (selectedRowId: any) => {
    setCheckedIds(
      _includes(checkedIds, selectedRowId)
        ? checkedIds.filter((id: any) => id !== selectedRowId)
        : [...checkedIds, selectedRowId]
    );
  };

  // table
  useEffect(() => {
    refreshData(currentPage, searchStr, currentLimit);
  }, [currentPage, searchStr, currentLimit]);

  const handlePageChange = (page: number, limit: any) => {
    let route: any = setPageRoute(
      editId
        ? `${ORG_ROUTE.MANAGE_TEAMS}/${scheduleId}/${editId}`
        : `${ORG_ROUTE.MANAGE_TEAMS}/${scheduleId}`,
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
      org_id: user.org_id,
      schedule_id: scheduleId,
      page,
      limit,
      search_str: searchStr || '',
      // order_by: 'created',
      order: 'ASC',
    };
    setPaginateLoading(true);
    setCheckedIds([]);
    const res = await teamsPaginate(getPaginationQuery, payload);
    if (res?.success === 1) {
      setTeamsList(res?.data?.list);
      setPaginate({
        ...paginate,
        reorderStatus: res?.data?.reorderStatus || 0,
        total: res?.data?.total,
        pages: res?.data?.pages,
        page: res?.data?.page,
        limit: res?.data?.limit,
      });
    } else {
      setTeamsList(NULL);
      serverErrorToast(res);
    }
    setPaginateLoading(false);
  };

  const handleDelete = async () => {
    setDeleteLoading(true);
    const payload = {
      id: deleteRecord?.['id'],
      schedule_id: scheduleId,
    };
    const res = await deleteTeams(deleteQuery, payload);
    if (res?.success === 1) {
      successToast(res?.message);
      handleClose();
      refreshData(currentPage, searchStr, currentLimit);
    } else {
      serverErrorToast(res);
    }
    setDeleteLoading(false);
    setOpenDeleteModal(false);
  };

  const handleStatusUpdate = async () => {
    setUpdateLoading(true);

    const payload = {
      id: statusId,
      schedule_id: scheduleId,
      org_id: user.org_id,
      status,
    };

    const res = await createTeams(addUpdateQuery, payload, statusId);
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
    setDeleteRecord(NULL);
    setStatusId(NULL);
  };

  const handleFilterSubmit = (values: any) => {
    if (editId) {
      router.replace(
        `${
          ORG_ROUTE.MANAGE_TEAMS
        }/${scheduleId}/${editId}${`?search=${encodeURIComponent(
          values.searchValue
        )}`}`
      );
    } else {
      router.replace(
        `${ORG_ROUTE.MANAGE_TEAMS}/${scheduleId}${`?search=${encodeURIComponent(
          values.searchValue
        )}`}`
      );
    }
  };

  const handleFilterReset = () => {
    if (editId) {
      router.replace(`${ORG_ROUTE.MANAGE_TEAMS}/${scheduleId}/${editId}`);
    } else {
      router.replace(`${ORG_ROUTE.MANAGE_TEAMS}/${scheduleId}`);
    }
  };

  const handleMergeTeams = async (checkedIds: any) => {
    if (_size(checkedIds) < 2) {
      setMergeError(true);
      return;
    } else {
      setMergeModal(true);
    }
  };

  useEffect(() => {
    if (_size(checkedIds) >= 2) {
      setMergeError(false);
    }
  }, [checkedIds]);

  useEffect(() => {
    if (mergeError) {
      const timer = setTimeout(() => {
        setMergeError(false); // This is the state update that could be slow
      }, 5000);

      return () => clearTimeout(timer); // Clear timeout if effect is cleaned up
    }
  }, [mergeError]);

  return (
    <Fragment>
      {/* listing */}
      <PageContainer
        moduleTitle='Challenges'
        pageTitle='Scheduled Teams'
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
        {openDeleteModal && (
          <DeleteConfirmationModal
            openModal={openDeleteModal}
            content={'Are you sure that you want to delete this team?'}
            loading={deleteLoading}
            toggle={handleClose}
            deleteRecord={handleDelete}
          />
        )}
        {mergeModal && (
          <MergeTeamModal
            open={mergeModal}
            close={() => setMergeModal(false)}
            scheduleId={scheduleId}
            selectedTeams={_filter(teamsList, (team) =>
              _includes(checkedIds, team.id)
            )}
            refreshData={() =>
              refreshData(currentPage, searchStr, currentLimit)
            }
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
          direction={{ xs: 'column', md: 'row' }}
          justifyContent={'space-between'}
          gap={'16px'}
        >
          <Filter
            handleSubmit={handleFilterSubmit}
            handleReset={handleFilterReset}
          />
          <Stack direction={{ xs: 'column', sm: 'row' }} gap={'16px'}>
            <Button
              onClick={() => {
                handleMergeTeams(checkedIds);
              }}
              width={'auto'}
              minwidth={'fit-content'}
              text='Merge Teams'
            />
            <Button
              onClick={() => {
                router.push(`${ORG_ROUTE.MANAGE_TEAMS}/add-team/${scheduleId}`);
              }}
              width={'auto'}
              minwidth={'fit-content'}
              text='Add More'
            />
          </Stack>
        </Stack>
        {mergeError && (
          <Typography
            variant='caption'
            mb={1}
            color='var(--error-text-color)'
            textAlign='center'
          >
            {t('Please select at least 2 teams to merge')}
          </Typography>
        )}
        <CustomTable
          col={manageTeamsColumns}
          handlePageChange={handlePageChange}
          page={paginate?.page}
          totalRecords={paginate?.total}
          totalPages={paginate?.pages}
          limit={paginate?.limit}
          pagination={true}
        >
          {paginateLoading ? (
            <TableRowsLoader
              columnNum={_size(manageTeamsColumns)}
              rowsNum={LIMIT}
            />
          ) : _size(teamsList) === 0 ? (
            <EmptyTable colNum={_size(manageTeamsColumns)} />
          ) : (
            _map(teamsList, (row, index) => (
              <TableRow key={row.id}>
                <TableCell
                  sx={{
                    width: '50px',
                  }}
                >
                  <CheckBoxButton
                    checked={_includes(checkedIds, row.id)}
                    onClick={() => {
                      handleCheckBoxChange(row.id);
                    }}
                  />
                </TableCell>
                <TableCell>{row?.tname}</TableCell>
                <TableCell>{row?.team_size || EMPTY_FIELD}</TableCell>
                <TableCell>{row?.joinUserCount || EMPTY_FIELD}</TableCell>
                <TableCell>{row?.cancelUserCount || EMPTY_FIELD}</TableCell>
                <TableCell>
                  <CustomizedSwitch
                    defaultChecked={row?.status === 1 ? true : false}
                    onChange={() => {
                      setStatusId(row?.id);
                      setStatus(row?.status === 1 ? 0 : 1);
                      setUpdateStatusModal(!updateStatusModal);
                    }}
                  />
                </TableCell>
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
                    <ActionButton
                      icon={<EditSvg />}
                      title='Edit'
                      link={`${ORG_ROUTE.MANAGE_TEAMS}/add-team/${scheduleId}/${row?.id}`}
                    />
                    <ActionButton
                      icon={<ManageGroupSVG />}
                      title='Manage Members'
                      link={`${ORG_ROUTE.MANAGE_TEAMS}/manage-members/${scheduleId}/${row?.id}?challengeType=${paginate?.reorderStatus}`}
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

export default WithRole(ManageTeams, modulesAccess.challenges);
