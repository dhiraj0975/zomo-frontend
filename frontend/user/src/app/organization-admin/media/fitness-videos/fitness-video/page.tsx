'use client';

import Box from '@mui/material/Box';
import TableCell from '@mui/material/TableCell';
import Stack from '@mui/material/Stack';
import TableRow from '@mui/material/TableRow';
import { Fragment, useEffect, useState } from 'react';
import Button from '@/components/Button';
import { EMPTY_FIELD, LIMIT, NULL } from '@common/constants/defaults';
import CustomTable from '@/components/Table';
import TableRowsLoader from '@/components/Table/tableRowsLoader';
import EmptyTable from '@/components/Table/EmptyTable';
import { DeleteSvg, EditSvg } from '@/images/module';
import ActionButton from '@/components/Table/actionButton';
import _map from 'lodash/map';
import _size from 'lodash/size';
import { useRouter, useSearchParams } from 'next/navigation';
import ConfirmationModal from '@/components/Modal/ConfirmtionModal';
import DeleteConfirmationModal from '@/components/Modal/DeleteConfirmation';
import CustomizedSwitch from '@/components/Switch/Switch';
import useAuth from '@/contexts/useAuth';
import {
  AddUpdateFitness,
  deleteFitness,
  fitnessPagination,
} from '@/redux/actions/oragnizationActions/Media';
import { useErrorToast, useServerToast } from '@/utils/serverError';
import _find from 'lodash/find';
import { ORG_ROUTE } from '@/utils/routeConstant';
import { setPageRoute } from '@common/helpers/defaults';
import Filter from '@/components/Filter';
import ViewModal from '../../components/ViewModal';
import { fitnessVideoColumns } from '@/utils/tableColumns';
import WithRole from '@/utils/withRole';
import GlobalCell from '@/components/Table/globalCell';
import { useApiQueries } from '@/api';
import { modulesAccess } from '@/utils/allowRoles';

const FitnessVideos = () => {
  const { addUpdateQuery, deleteQuery, getPaginationQuery } = useApiQueries();
  const type = 'videos';
  const { user, companySettings } = useAuth();
  const router = useRouter();
  const searchParams = useSearchParams();
  const searchStr: any = searchParams.get('search');
  const paramsPage: any = searchParams.get('page');
  const currentPage = paramsPage === NULL ? 1 : parseInt(paramsPage);
  const paramsLimit: any = searchParams.get('limit');
  const currentLimit = paramsLimit === NULL ? LIMIT : parseInt(paramsLimit);
  const [loading, setLoading] = useState(true);
  const [updateLoading, setUpdateLoading] = useState(false);
  const [deleteLoading, setDeleteLoading] = useState(false);
  const [openDeleteModal, setOpenDeleteModal] = useState(false);
  const [editId, setEditId] = useState<any>(null);
  const [updateStatusModal, setOpenUpdateStatusModal] = useState(false);
  const [paginationData, setPaginationData] = useState<any>();
  const [paginate, setPaginate] = useState<any>({
    page: currentPage,
    limit: LIMIT,
    total: 0,
    pages: 0,
  });
  const [status, setStatus] = useState(0);
  const serverErrorToast = useServerToast();
  const successToast = useErrorToast('success');
  const [descModal, setDescModal] = useState(false);
  const [desc, setDesc] = useState<any>();

  const handlePageChange = (page: number, limit: any) => {
    let route: any = setPageRoute(
      ORG_ROUTE.FITNESS_VIDEO,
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
    searchStr?: any,
    limit: any = paginate.limit
  ) => {
    const payload = {
      org_id: user.org_id,
      page,
      limit,
      search_str: searchStr || '',
      video_setting: companySettings?.video_setting,
    };
    setLoading(true);
    const res = await fitnessPagination(getPaginationQuery, payload, type);
    if (res?.success === 1) {
      setPaginationData(res?.data?.list);
      setPaginate({
        ...paginate,
        total: res?.data?.total,
        pages: res?.data?.pages,
        page: res?.data?.page,
        limit: res?.data?.limit,
      });
    } else {
      setPaginationData(NULL);
      serverErrorToast(res);
    }
    setLoading(false);
  };

  useEffect(() => {
    refreshData(currentPage, searchStr, currentLimit);
  }, [currentPage, searchStr, currentLimit]);

  const handleFilterSubmit = (values: any) => {
    router.replace(
      `${ORG_ROUTE.FITNESS_VIDEO}${`?search=${encodeURIComponent(
        values.searchValue
      )}`}`
    );
  };

  const handleFilterReset = () => {
    router.replace(`${ORG_ROUTE.FITNESS_VIDEO}`);
  };

  const handleStatusUpdate = async () => {
    setUpdateLoading(true);
    const payload = {
      id: editId,
      org_id: user.org_id,
      status,
    };
    const res = await AddUpdateFitness(addUpdateQuery, payload, type, editId);
    if (res?.success === 1) {
      setOpenUpdateStatusModal(!updateStatusModal);
      successToast(res?.message);
      setEditId(NULL);
      refreshData(currentPage, searchStr, currentLimit);
    } else {
      serverErrorToast(res);
    }
    setUpdateLoading(false);
  };

  const handleDeleteRecord = async () => {
    setDeleteLoading(true);
    const payload = {
      id: editId,
    };
    const res = await deleteFitness(deleteQuery, payload, type);
    if (res?.success === 1) {
      setOpenDeleteModal(!openDeleteModal);
      successToast(res?.message);
      setEditId(NULL);
      refreshData(1);
      router.replace(`${ORG_ROUTE.FITNESS_VIDEO}`);
    } else {
      serverErrorToast(res);
    }
    setDeleteLoading(false);
  };

  return (
    <Fragment>
      <ConfirmationModal
        openModal={updateStatusModal}
        title='Change Status Confirmation'
        loading={updateLoading}
        toggle={() => {
          setEditId(NULL);
          setOpenUpdateStatusModal(!updateStatusModal);
        }}
        description='Are you sure that you want to change status?'
        action={handleStatusUpdate}
      />
      <DeleteConfirmationModal
        openModal={openDeleteModal}
        loading={deleteLoading}
        toggle={() => {
          setEditId(NULL);
          setOpenDeleteModal(!openDeleteModal);
        }}
        deleteRecord={handleDeleteRecord}
        content='Are you sure that you want to delete this fitness video?'
      />
      {descModal && (
        <ViewModal
          open={descModal}
          close={() => setDescModal(false)}
          data={desc}
        />
      )}
      <Stack
        direction={{ xs: 'column', sm: 'row' }}
        justifyContent={'space-between'}
        gap={'24px'}
      >
        <Filter
          handleSubmit={handleFilterSubmit}
          handleReset={handleFilterReset}
        />
        <Button
          width={'auto'}
          text={'Add Fitness Video'}
          onClick={() => router.push(`${ORG_ROUTE.FITNESS_VIDEO}/add`)}
        />
      </Stack>
      <CustomTable
        col={fitnessVideoColumns}
        page={paginate?.page}
        limit={paginate.limit}
        handlePageChange={handlePageChange}
        totalRecords={paginate?.total}
        totalPages={paginate?.pages}
        pagination={true}
      >
        {loading ? (
          <TableRowsLoader
            columnNum={_size(fitnessVideoColumns)}
            rowsNum={LIMIT}
          />
        ) : _size(paginationData) === 0 ? (
          <EmptyTable colNum={_size(fitnessVideoColumns)} />
        ) : (
          _map(paginationData, (row, index: number) => (
            <TableRow key={index}>
              <TableCell scope='row'>
                <Box
                  sx={{
                    color: 'var(--primary-button-background-color) !important',
                    fontWeight: '500 !important',
                    cursor: 'pointer',
                    width: 'fit-content',
                  }}
                  onClick={() => {
                    setDescModal(true);
                    setDesc({
                      title: row?.name,
                      description: row?.description,
                    });
                  }}
                >
                  <GlobalCell
                    text={row.name || EMPTY_FIELD}
                    condition={row.org_id === 0}
                  />
                </Box>
              </TableCell>
              <TableCell>{row.provider_name || EMPTY_FIELD}</TableCell>
              <TableCell>
                <CustomizedSwitch
                  defaultChecked={row?.status === 1 ? true : false}
                  onChange={() => {
                    setEditId(row.id);
                    setStatus(row.status === 1 ? 0 : 1);
                    setOpenUpdateStatusModal(!updateStatusModal);
                  }}
                />
              </TableCell>
              <TableCell>
                {row.org_id !== 0 ? (
                  <Stack direction={'row'}>
                    <ActionButton
                      icon={<DeleteSvg />}
                      title='Delete'
                      onClick={() => {
                        setEditId(row.id);
                        setOpenDeleteModal(!openDeleteModal);
                      }}
                    />
                    <ActionButton
                      icon={<EditSvg />}
                      title='Edit'
                      link={`${ORG_ROUTE.FITNESS_VIDEO}/add/${row.id}`}
                    />
                  </Stack>
                ) : (
                  EMPTY_FIELD
                )}
              </TableCell>
            </TableRow>
          ))
        )}
      </CustomTable>
    </Fragment>
  );
};

export default WithRole(FitnessVideos, modulesAccess.media);
