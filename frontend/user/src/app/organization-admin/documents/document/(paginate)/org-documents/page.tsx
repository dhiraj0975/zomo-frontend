'use client';

import CustomTable from '@/components/Table';
import EmptyTable from '@/components/Table/EmptyTable';
import TableRowsLoader from '@/components/Table/tableRowsLoader';
import useAuth from '@/contexts/useAuth';
import { setPageRoute, windowOpen, copyLink } from '@common/helpers/defaults';

import {
  EMPTY_FIELD,
  LIMIT,
  NULL,
  SCREEN_SOLUTION,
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
import _filter from 'lodash/filter';
import {
  deleteDocument,
  documentsPaginate,
} from '@/redux/actions/oragnizationActions/documents';
import { CopySvg, DeleteSvg, DownloadSvg, EditSvg } from '@/images/module';
import DeleteConfirmationModal from '@/components/Modal/DeleteConfirmation';
import ActionButton from '@/components/Table/actionButton';
import { useTranslation } from '@/contexts/LangContext';
import useMediaQuery from '@mui/material/useMediaQuery';
import Button from '@/components/Button';
import Filter from '@/components/Filter';
import WithRole from '@/utils/withRole';
import { documentColumns } from '@/utils/tableColumns';
import ViewMore from '@/components/ViewMore';
import { useApiQueries } from '@/api';
import { modulesAccess } from '@/utils/allowRoles';

const OrgDocuments = () => {
  const { deleteQuery, getPaginationQuery } = useApiQueries();
  const { t } = useTranslation();
  const router = useRouter();
  const { user } = useAuth();
  const isMobile = useMediaQuery(SCREEN_SOLUTION.MOBILE);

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
  const [editId, setEditId] = useState<any>(null);
  const [paginateData, setPaginateData] = useState<any>([]);
  const serverErrorToast = useServerToast();
  const successToast = useErrorToast('success');

  useEffect(() => {
    refreshData(currentPage, searchStr, currentLimit);
  }, [searchStr, currentPage, currentLimit]);

  const handlePageChange = (page: number, limit: any) => {
    let route: any = setPageRoute(
      ORG_ROUTE.ORG_DOCUMENTS,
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
      page,
      limit,
      search_str: searchStr || '',
      organization_id: user.org_id,
      order_by: 'document.created',
      order: 'ASC',
    };
    setLoading(true);
    const res = await documentsPaginate(getPaginationQuery, payload);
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
    };

    const res = await deleteDocument(deleteQuery, payload);
    if (res?.success === 1) {
      successToast(res?.message);
      handleClose();
      refreshData(1);
      router.replace(ORG_ROUTE.ORG_DOCUMENTS);
    } else {
      serverErrorToast(res);
    }
    setUpdateLoading(false);
  };

  const handleClose = () => {
    setOpenDeleteModal(false);
    setEditId(NULL);
  };

  const handleFilterSubmit = (values: any) => {
    router.replace(
      `${ORG_ROUTE.ORG_DOCUMENTS}${`?search=${
        encodeURIComponent(values.searchValue) || ''
      }`}`
    );
  };

  const handleFilterReset = () => {
    router.replace(ORG_ROUTE.ORG_DOCUMENTS);
  };

  return (
    <Fragment>
      {openDeleteModal && (
        <DeleteConfirmationModal
          openModal={openDeleteModal}
          content={'Are you sure that you want to delete this document?'}
          loading={updateLoading}
          toggle={handleClose}
          deleteRecord={handleDelete}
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
            router.push(ORG_ROUTE.ADD_DOCUMENTS);
          }}
          minwidth={isMobile ? '100%' : 'fit-content'}
          text='Add Document'
        />
      </Stack>
      <CustomTable
        col={documentColumns}
        handlePageChange={handlePageChange}
        limit={paginate.limit}
        page={paginate?.page}
        totalRecords={paginate?.total}
        totalPages={paginate?.pages}
        pagination={true}
      >
        {loading ? (
          <TableRowsLoader columnNum={_size(documentColumns)} rowsNum={LIMIT} />
        ) : _size(paginateData) === 0 ? (
          <EmptyTable colNum={_size(documentColumns)} />
        ) : (
          _map(paginateData, (row, index) => (
            <TableRow key={row.id}>
              <TableCell>{row?.title || EMPTY_FIELD}</TableCell>
              <TableCell>
                <ViewMore
                  title={`${row?.title || EMPTY_FIELD} - ${t('Description')}`}
                  description={row?.description || EMPTY_FIELD}
                  maxChar={120}
                />
              </TableCell>
              <TableCell align='center'>
                <ActionButton
                  icon={<DownloadSvg />}
                  title='Download'
                  onClick={() => {
                    windowOpen(row?.doc_url);
                  }}
                />
                <ActionButton
                  icon={<CopySvg />}
                  title='Copy Link'
                  onClick={() => {
                    copyLink(row?.doc_url);
                    successToast('File link copied');
                  }}
                  mr='0'
                />
              </TableCell>
              <TableCell>
                {row.is_login ? t('Logged in') : t('Public')}
              </TableCell>
              <TableCell>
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
                    link={`${ORG_ROUTE.ADD_DOCUMENTS}/${row.id}`}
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

export default WithRole(OrgDocuments, modulesAccess.documents.document);
