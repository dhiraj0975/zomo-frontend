'use client';

import Box from '@mui/material/Box';
import TableCell from '@mui/material/TableCell';
import Stack from '@mui/material/Stack';
import TableRow from '@mui/material/TableRow';
import { Fragment, useEffect, useState } from 'react';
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
  AddUpdateEmotionalWellBeingPost,
  deleteEmotionalWellBeingContent,
  getEmotionalWellBeingPostData,
} from '@/redux/actions/oragnizationActions/Media';
import { useErrorToast, useServerToast } from '@/utils/serverError';
import _find from 'lodash/find';
import { mediaCheckLists } from '@common/mocks/defaults';
import { ORG_ROUTE } from '@/utils/routeConstant';
import { setPageRoute } from '@common/helpers/defaults';
import Filter from '@/components/Filter';
import ViewModal from '../../components/ViewModal';
import AddPosts from './components/AddPosts';
import Button from '@/components/Button';
import { mediaContentColumns } from '@/utils/tableColumns';
import WithRole from '@/utils/withRole';
import { useApiQueries } from '@/api';
import { modulesAccess } from '@/utils/allowRoles';

const EmotionalWellBeingPost = () => {
  const { addUpdateQuery, deleteQuery, getPaginationQuery } = useApiQueries();
  const { user } = useAuth();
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
  const [contentData, setContentData] = useState<any>(NULL);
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

  const [addModal, setAddModal] = useState(false);

  const handlePageChange = (page: number, limit: any) => {
    let route: any = setPageRoute(
      ORG_ROUTE.EMO_WELL_BEING_POST,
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
      order_by: 'wb.title',
      order: 'ASC',
    };
    setLoading(true);
    const res = await getEmotionalWellBeingPostData(
      getPaginationQuery,
      payload
    );
    if (res?.success === 1) {
      setContentData(res?.data?.list);
      setPaginate({
        ...paginate,
        total: res?.data?.total,
        pages: res?.data?.pages,
        page: res?.data?.page,
        limit: res?.data?.limit,
      });
    } else {
      setContentData(NULL);
      serverErrorToast(res);
    }
    setLoading(false);
  };

  useEffect(() => {
    refreshData(currentPage, searchStr, currentLimit);
  }, [currentPage, searchStr, currentLimit]);

  const displayType = (type: any) => {
    return _find(mediaCheckLists.displayTypeList, (o) => o.value === type)
      ?.name;
  };

  const handleFilterSubmit = (values: any) => {
    router.replace(
      `${ORG_ROUTE.EMO_WELL_BEING_POST}${`?search=${encodeURIComponent(
        values.searchValue
      )}`}`
    );
  };

  const handleFilterReset = () => {
    router.replace(ORG_ROUTE.EMO_WELL_BEING_POST);
  };

  const handleStatusUpdate = async () => {
    setUpdateLoading(true);

    const payload = {
      id: editId,
      org_id: user.org_id,
      status,
    };

    const res = await AddUpdateEmotionalWellBeingPost(
      addUpdateQuery,
      payload,
      editId
    );
    if (res?.success === 1) {
      successToast(res?.message);
      handleClose();
      refreshData(currentPage, searchStr, currentLimit);
    } else {
      serverErrorToast(res);
    }
    setUpdateLoading(false);
  };

  const handletDeleteContent = async () => {
    setDeleteLoading(true);

    const payload = {
      id: editId,
    };

    const res = await deleteEmotionalWellBeingContent(deleteQuery, payload);
    if (res?.success === 1) {
      successToast(res?.message);
      handleClose();
      refreshData(1);
      router.replace(ORG_ROUTE.EMO_WELL_BEING_POST);
    } else {
      serverErrorToast(res);
    }
    setDeleteLoading(false);
  };

  const handleClose = () => {
    setEditId(NULL);
    setOpenDeleteModal(false);
    setOpenUpdateStatusModal(false);
    setAddModal(false);
  };

  return (
    <Fragment>
      <ConfirmationModal
        openModal={updateStatusModal}
        title='Change Status Confirmation'
        loading={updateLoading}
        toggle={handleClose}
        description='Are you sure that you want to change status?'
        action={handleStatusUpdate}
      />
      <DeleteConfirmationModal
        openModal={openDeleteModal}
        content={'Are you sure that you want to delete this post?'}
        loading={deleteLoading}
        toggle={handleClose}
        deleteRecord={handletDeleteContent}
      />
      {descModal && (
        <ViewModal
          open={descModal}
          close={() => setDescModal(false)}
          data={desc}
        />
      )}
      {addModal && (
        <AddPosts
          title={editId ? 'Edit Content' : 'Add Content'}
          open={addModal}
          editId={editId}
          refreshData={refreshData}
          close={() => {
            setAddModal(false);
            setEditId(NULL);
          }}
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
          text={'Add Post'}
          onClick={() => setAddModal(true)}
        />
      </Stack>
      <CustomTable
        col={mediaContentColumns}
        page={paginate?.page}
        limit={paginate.limit}
        handlePageChange={handlePageChange}
        totalRecords={paginate?.total}
        totalPages={paginate?.pages}
        pagination={true}
      >
        {loading ? (
          <TableRowsLoader
            columnNum={_size(mediaContentColumns)}
            rowsNum={LIMIT}
          />
        ) : _size(contentData) === 0 ? (
          <EmptyTable colNum={_size(mediaContentColumns)} />
        ) : (
          _map(contentData, (row, index: number) => (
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
                      title: row?.title,
                      more_desc: row?.more_desc,
                      short_desc: row?.short_desc,
                    });
                  }}
                >
                  {row.title}
                </Box>
              </TableCell>
              <TableCell>
                {row.parent_id ? EMPTY_FIELD : displayType(row.display_type)}
              </TableCell>
              <TableCell>{row.category_heirarchy}</TableCell>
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
              <TableCell width={'200px'}>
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
                    onClick={() => {
                      setAddModal(true);
                      setEditId(row.id);
                    }}
                  />
                </Stack>
              </TableCell>
            </TableRow>
          ))
        )}
      </CustomTable>
    </Fragment>
  );
};

export default WithRole(EmotionalWellBeingPost, modulesAccess.media);
