'use client';

import DeleteConfirmationModal from '@/components/Modal/DeleteConfirmation';
import CustomTable from '@/components/Table';
import EmptyTable from '@/components/Table/EmptyTable';
import TableRowsLoader from '@/components/Table/tableRowsLoader';
import useAuth from '@/contexts/useAuth';
import { DeleteSvg, EditSvg, ViewSvg } from '@/images/module';
import { parseTitleContent, setPageRoute } from '@common/helpers/defaults';
import {
  LIMIT,
  NULL,
  SCREEN_SOLUTION,
  UNDEFINED,
} from '@common/constants/defaults';
import { ORG_ROUTE } from '@/utils/routeConstant';
import { useErrorToast, useServerToast } from '@/utils/serverError';
import Stack from '@mui/material/Stack';
import TableCell from '@mui/material/TableCell';
import TableRow from '@mui/material/TableRow';
import { useRouter, useSearchParams } from 'next/navigation';
import { Fragment, useEffect, useState } from 'react';
import _map from 'lodash/map';
import _size from 'lodash/size';
import ActionButton from '@/components/Table/actionButton';
import {
  deleteQuickLinkFolder,
  quickLinksFoldersPaginate,
} from '@/redux/actions/oragnizationActions/quicklink';
import AddFolderModal from './components/AddFolderModal';
import Filter from '@/components/Filter';
import useMediaQuery from '@mui/material/useMediaQuery';
import Button from '@/components/Button';
import ViewQuicklinkModal from './components/ViewQuicklinkModal';
import WithRole from '@/utils/withRole';
import { useApiQueries } from '@/api';
import { modulesAccess } from '@/utils/allowRoles';
import FallbackImage from '@/components/FallBackImage';

const OrgQuickLinksFolders = () => {
  const { deleteQuery, getPaginationQuery } = useApiQueries();
  const router = useRouter();
  const { user } = useAuth();
  const isMobile = useMediaQuery(SCREEN_SOLUTION.MOBILE);
  const [addModal, setAddModal] = useState(false);
  const [viewModal, setViewModal] = useState(false);
  const [quicklinks, setQuickLinks] = useState<any>(NULL);

  const searchParams = useSearchParams();
  const paramsPage: any = searchParams.get('page');
  const currentPage = paramsPage === NULL ? 1 : parseInt(paramsPage);
  const paramsLimit: any = searchParams.get('limit');
  const currentLimit = paramsLimit === NULL ? LIMIT : parseInt(paramsLimit);
  const searchStr: any = searchParams.get('search');
  const [paginate, setPaginate] = useState<any>({
    total: 0,
    pages: 0,
    page: 1,
    limit: LIMIT,
  });
  const [loading, setLoading] = useState(false);
  const [updateLoading, setUpdateLoading] = useState(false);
  const [openDeleteModal, setOpenDeleteModal] = useState(false);
  const [editId, setEditId] = useState(null);
  const tabelCol = ['Folder Name', 'Actions'];
  const [paginateData, setPaginateData] = useState<any>([]);
  const serverErrorToast = useServerToast();
  const successToast = useErrorToast('success');

  useEffect(() => {
    refreshData(currentPage, searchStr, currentLimit);
  }, [searchStr, currentPage, currentLimit]);

  const handlePageChange = (page: number, limit: any) => {
    let route: any = setPageRoute(
      ORG_ROUTE.ORG_FOLDERS,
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
      c_companies_id: user.org_id,
      page,
      limit,
      search_str: searchStr || UNDEFINED,
      order_by: 'id',
      order: 'ASC',
    };
    setLoading(true);
    const res = await quickLinksFoldersPaginate(getPaginationQuery, payload);
    if (res?.success === 1) {
      setPaginateData(res?.data?.list);
      setPaginate({
        ...paginate,
        total: res?.data?.total,
        pages: res?.data?.pages,
        page: res?.data?.page,
        limit: res?.data?.limit,
      });
    } else {
      setPaginateData(NULL);
      serverErrorToast(res);
    }
    setLoading(false);
  };

  const handleDelete = async () => {
    setUpdateLoading(true);

    const payload = {
      id: editId,
      c_companies_id: user.org_id,
    };

    const res = await deleteQuickLinkFolder(deleteQuery, payload);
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
    setEditId(NULL);
    setAddModal(false);
    setViewModal(false);
    setQuickLinks(NULL);
  };

  const handleFilterSubmit = (values: any) => {
    router.replace(
      `${ORG_ROUTE.ORG_FOLDERS}${`?search=${
        encodeURIComponent(values.searchValue) || ''
      }`}`
    );
  };

  const handleFilterReset = () => {
    router.replace(ORG_ROUTE.ORG_FOLDERS);
  };

  return (
    <Fragment>
      {openDeleteModal && (
        <DeleteConfirmationModal
          openModal={openDeleteModal}
          content={
            'Quicklinks associated with this folders will also be deleted so are you sure delete this folder?'
          }
          loading={updateLoading}
          toggle={handleClose}
          deleteRecord={handleDelete}
        />
      )}
      {viewModal && (
        <ViewQuicklinkModal
          open={viewModal}
          close={handleClose}
          data={quicklinks}
        />
      )}
      {addModal && (
        <AddFolderModal
          title={editId ? 'Edit Quicklink Folder' : 'Add Quicklink Folder'}
          open={addModal}
          editId={editId}
          close={handleClose}
          refreshData={refreshData}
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
        <Button
          onClick={() => {
            setAddModal(true);
          }}
          minwidth={isMobile ? '100%' : 'fit-content'}
          text='Add Quicklink Folder'
        />
      </Stack>
      <CustomTable
        col={tabelCol}
        handlePageChange={handlePageChange}
        limit={paginate.limit}
        page={paginate?.page}
        totalRecords={paginate?.total}
        totalPages={paginate?.pages}
        pagination={true}
      >
        {loading ? (
          <TableRowsLoader columnNum={_size(tabelCol)} rowsNum={LIMIT} />
        ) : _size(paginateData) === 0 ? (
          <EmptyTable colNum={_size(tabelCol)} />
        ) : (
          _map(paginateData, (row, index) => {
            const parts = parseTitleContent(row?.folder_name);
            return (
              <TableRow key={row.id}>
                <TableCell>
                  {_map(parts, (part, idx) =>
                    part?.type === 'image' ? (
                      <FallbackImage
                        key={`img-${idx}`}
                        bucketImaga={part?.src}
                        type='15'
                        width={24}
                        height={24}
                        alt='title-inline'
                        item_id={part?.itemId}
                        fallbackSrcSize={{
                          width: 24,
                          height: 24,
                        }}
                        style={{ verticalAlign: 'middle' }}
                      />
                    ) : (
                      <span
                        key={`text-${idx}`}
                        dangerouslySetInnerHTML={{ __html: part.content }}
                        style={{
                          verticalAlign: 'middle',
                        }}
                      />
                    )
                  )}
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
                        setEditId(row.id);
                        setAddModal(true);
                      }}
                    />
                    <ActionButton
                      icon={<ViewSvg />}
                      title='View'
                      onClick={() => {
                        setQuickLinks({
                          name: row.folder_name,
                          quicklink: row.Quicklink,
                        });
                        setViewModal(true);
                      }}
                    />
                  </Stack>
                </TableCell>
              </TableRow>
            );
          })
        )}
      </CustomTable>
    </Fragment>
  );
};

export default WithRole(OrgQuickLinksFolders, modulesAccess.quickLinks);
