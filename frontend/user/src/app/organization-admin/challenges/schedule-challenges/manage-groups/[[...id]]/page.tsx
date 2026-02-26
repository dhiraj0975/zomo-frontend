'use client';

import Stack from '@mui/material/Stack';
import TableCell from '@mui/material/TableCell';
import TableRow from '@mui/material/TableRow';
import { Fragment, useEffect, useState } from 'react';
import _map from 'lodash/map';
import _size from 'lodash/size';
import { LIMIT, NULL } from '@common/constants/defaults';
import PageContainer from '@/components/Container/pageContainer';
import useLangTranslation from '@/contexts/useLangTranslation';
import { ORG_ROUTE } from '@/utils/routeConstant';
import { useParams, useRouter, useSearchParams } from 'next/navigation';
import {
  createGroup,
  deleteGroup,
  groupPaginate,
} from '@/redux/actions/oragnizationActions/Challenges';
import { useErrorToast, useServerToast } from '@/utils/serverError';
import useAuth from '@/contexts/useAuth';
import { DeleteSvg, EditSvg, ViewSVGWithCircle } from '@/images/module';
import EmptyTable from '@/components/Table/EmptyTable';
import TableRowsLoader from '@/components/Table/tableRowsLoader';
import CustomTable from '@/components/Table';
import { setPageRoute } from '@common/helpers/defaults';
import ActionButton from '@/components/Table/actionButton';
import DeleteConfirmationModal from '@/components/Modal/DeleteConfirmation';
import CustomizedSwitch from '@/components/Switch/Switch';
import Filter from '@/components/Filter';
import CreateGroups from './components/CreateGroups';
import ConfirmationModal from '@/components/Modal/ConfirmtionModal';
import ViewTeamModal from './components/ViewTeamModal';
import { manageGroupsColumns } from '@/utils/tableColumns';
import WithRole from '@/utils/withRole';
import { useApiQueries } from '@/api';
import { modulesAccess } from '@/utils/allowRoles';

const AddGroup = () => {
  const { addUpdateQuery, deleteQuery, getPaginationQuery } = useApiQueries();
  useLangTranslation({
    menu: ['OrgAdmin'],
    sub_menu: {
      OrgAdmin: ['Menu', 'Challenges'],
    },
  });
  const { id } = useParams<any>();
  const { user } = useAuth();
  const scheduleId = _size(id) > 0 ? parseInt(id[0]) : NULL;
  const editId = _size(id) > 1 ? parseInt(id[1]) : NULL;

  const router = useRouter();
  const [paginateLoading, setPaginateLoading] = useState(false);
  const successToast = useErrorToast('success');
  const serverErrorToast = useServerToast();
  const [paginate, setPaginate] = useState({
    total: 0,
    pages: 0,
    page: 1,
    limit: LIMIT,
  });
  const [groupList, setGroupList] = useState<any>([]);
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
  const [openViewTeamModal, setOpenViewTeamModal] = useState(false);
  const [teamData, setTeamData] = useState<any>(NULL);

  // table
  useEffect(() => {
    refreshData(currentPage, searchStr, currentLimit);
  }, [currentPage, searchStr, currentLimit]);

  const handlePageChange = (page: number, limit: any) => {
    let route: any = setPageRoute(
      editId
        ? `${ORG_ROUTE.MANAGE_GROUPS}/${scheduleId}/${editId}`
        : `${ORG_ROUTE.MANAGE_GROUPS}/${scheduleId}`,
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
    };
    setPaginateLoading(true);
    const res = await groupPaginate(getPaginationQuery, payload);
    if (res?.success === 1) {
      setGroupList(res?.data?.list);
      setPaginate({
        ...paginate,
        total: res?.data?.total,
        pages: res?.data?.pages,
        page: res?.data?.page,
        limit: res?.data?.limit,
      });
    } else {
      setGroupList(NULL);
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
    const res = await deleteGroup(deleteQuery, payload);
    if (res?.success === 1) {
      successToast(res?.message);
      handleClose();
      refreshData(currentPage, searchStr, currentLimit);
      router.replace(`${ORG_ROUTE.MANAGE_GROUPS}/${scheduleId}`);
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

    const res = await createGroup(addUpdateQuery, payload, statusId);
    if (res?.success === 1) {
      successToast(res.message);
      handleClose();
      router.replace(`${ORG_ROUTE.MANAGE_GROUPS}/${scheduleId}`);
      refreshData(currentPage, searchStr, currentLimit);
    } else {
      serverErrorToast(res);
    }
    setUpdateLoading(false);
  };

  const handleClose = () => {
    setOpenDeleteModal(false);
    setUpdateStatusModal(false);
    setOpenViewTeamModal(false);
    setTeamData(NULL);
    setDeleteRecord(NULL);
    setStatusId(NULL);
  };

  const handleFilterSubmit = (values: any) => {
    if (editId) {
      router.replace(
        `${
          ORG_ROUTE.MANAGE_GROUPS
        }/${scheduleId}/${editId}${`?search=${encodeURIComponent(
          values.searchValue
        )}`}`
      );
    } else {
      router.replace(
        `${
          ORG_ROUTE.MANAGE_GROUPS
        }/${scheduleId}${`?search=${encodeURIComponent(values.searchValue)}`}`
      );
    }
  };

  const handleFilterReset = () => {
    if (editId) {
      router.replace(`${ORG_ROUTE.MANAGE_GROUPS}/${scheduleId}/${editId}`);
    } else {
      router.replace(`${ORG_ROUTE.MANAGE_GROUPS}/${scheduleId}`);
    }
  };

  return (
    <Fragment>
      <CreateGroups refreshData={refreshData} />
      {/* listing */}
      <PageContainer
        moduleTitle=''
        pageTitle=''
        inCardTitle='Scheduled Groups'
        plugin='Challenge'
      >
        {openDeleteModal && (
          <DeleteConfirmationModal
            openModal={openDeleteModal}
            content={'Are you sure that you want to delete this group?'}
            loading={deleteLoading}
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
        {openViewTeamModal && (
          <ViewTeamModal
            open={openViewTeamModal}
            close={handleClose}
            data={teamData}
          />
        )}

        <Filter
          handleSubmit={handleFilterSubmit}
          handleReset={handleFilterReset}
        />
        <CustomTable
          col={manageGroupsColumns}
          handlePageChange={handlePageChange}
          page={paginate?.page}
          totalRecords={paginate?.total}
          totalPages={paginate?.pages}
          limit={paginate?.limit}
          pagination={true}
          minHeight='300px'
          maxHeight='300px'
        >
          {paginateLoading ? (
            <TableRowsLoader
              columnNum={_size(manageGroupsColumns)}
              rowsNum={LIMIT}
            />
          ) : _size(groupList) === 0 ? (
            <EmptyTable colNum={_size(manageGroupsColumns)} />
          ) : (
            _map(groupList, (row, index) => (
              <TableRow key={row.id}>
                <TableCell>{row.name}</TableCell>
                <TableCell>{_size(row.team)}</TableCell>
                <TableCell>
                  <CustomizedSwitch
                    defaultChecked={row?.status === 1 ? true : false}
                    onChange={() => {
                      setStatusId(row.id);
                      setStatus(row.status === 1 ? 0 : 1);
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
                      link={`${ORG_ROUTE.MANAGE_GROUPS}/${scheduleId}/${row.id}`}
                    />
                    <ActionButton
                      icon={<ViewSVGWithCircle />}
                      title='View Teams'
                      onClick={() => {
                        setTeamData(row);
                        setOpenViewTeamModal(true);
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

export default WithRole(AddGroup, modulesAccess.challenges);
