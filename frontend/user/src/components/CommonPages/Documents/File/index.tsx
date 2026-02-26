'use client';

// Libraries
import React, { useEffect, useState, Fragment } from 'react';
import { useRouter, useSearchParams } from 'next/navigation';
import useMediaQuery from '@mui/material/useMediaQuery';
import Stack from '@mui/material/Stack';
import TableCell from '@mui/material/TableCell';
import TableRow from '@mui/material/TableRow';
import _map from 'lodash/map';
import _size from 'lodash/size';
import _filter from 'lodash/filter';

// Common Components
import CustomTable from '@/components/Table';
import EmptyTable from '@/components/Table/EmptyTable';
import TableRowsLoader from '@/components/Table/tableRowsLoader';
import DeleteConfirmationModal from '@/components/Modal/DeleteConfirmation';
import ActionButton from '@/components/Table/actionButton';
import Button from '@/components/Button';
import Filter from '@/components/Filter';
import PageContainer from '@/components/Container/pageContainer';
import ViewMore from '@/components/ViewMore';

// Contexts
import useAuth from '@/contexts/useAuth';
import { useTranslation } from '@/contexts/LangContext';

// Utils
import {
  copyPrivateDocumentLink,
  downloadDocumentLink,
} from '@common/helpers/document';
import {
  EMPTY_FIELD,
  EMPTY_STRING,
  EMPTY_ARRAY,
  LIMIT,
  NULL,
  PRIVATE_BUCKET_IMAGE_TYPE,
  SCREEN_SOLUTION,
} from '@common/constants/defaults';
import { setPageRoute } from '@common/helpers/defaults';
import { useErrorToast, useServerToast } from '@/utils/serverError';
import { documentFileColumns } from '@/utils/tableColumns';
import { ApiCrudResponse, Paginate } from '@common/types/defaults';
import { ViewFilesProps, FilesResponse, FileItem } from '../types';

// Redux
import {
  deleteFile,
  filesPaginate,
} from '@/redux/actions/oragnizationActions/documents';

// API
import { useApiQueries } from '@/api';

// Icons
import { CopySvg, DeleteSvg, DownloadSvg, EditSvg } from '@/images/module';

const File = ({ organizationId, pagePath, hideActions }: ViewFilesProps) => {
  const { deleteQuery, getPaginationQuery } = useApiQueries();

  const { t } = useTranslation();
  const router = useRouter();
  const { user } = useAuth();
  const serverErrorToast = useServerToast();
  const successToast = useErrorToast('success');
  const isMobile = useMediaQuery(SCREEN_SOLUTION.MOBILE);

  const searchParams = useSearchParams();
  const paramsPage: any = searchParams.get('page');
  const currentPage = paramsPage === NULL ? 1 : parseInt(paramsPage);
  const paramsLimit: any = searchParams.get('limit');
  const currentLimit = paramsLimit === NULL ? LIMIT : parseInt(paramsLimit);
  const searchStr: any = searchParams.get('search');

  const [loading, setLoading] = useState<boolean>(false);
  const [updateLoading, setUpdateLoading] = useState<boolean>(false);
  const [openDeleteModal, setOpenDeleteModal] = useState<boolean>(false);
  const [editId, setEditId] = useState<number | null>(NULL);
  const [filesList, setFilesList] = useState<FileItem[]>(EMPTY_ARRAY);
  const [paginate, setPaginate] = useState<Paginate>({
    total: 0,
    pages: 0,
    page: 1,
    limit: LIMIT,
  });

  const refreshData = async (
    page: any,
    searchStr?: any,
    limit: any = paginate.limit
  ) => {
    const payload = {
      page,
      limit,
      search_str: searchStr || EMPTY_STRING,
      organization_id: organizationId || user.org_id,
      order_by: 'files.created',
      order: 'ASC',
    };
    setLoading(true);
    const response: FilesResponse = await filesPaginate(
      getPaginationQuery,
      payload
    );
    if (response?.success === 1) {
      setFilesList(response?.data?.list);
      setPaginate({
        ...paginate,
        total: response?.data?.total,
        pages: response?.data?.pages,
        page: response?.data?.page,
        limit: response?.data?.limit,
      });
    } else {
      setFilesList(EMPTY_ARRAY);
      serverErrorToast(response);
    }
    setLoading(false);
  };

  useEffect(() => {
    refreshData(currentPage, searchStr, currentLimit);
  }, [searchStr, currentPage, currentLimit]);

  const handlePageChange = (page: number, limit: any) => {
    let route: any = setPageRoute(
      pagePath,
      paginate.page,
      paginate.limit,
      page,
      limit
    );
    router.push(route);
    setPaginate({ ...paginate, page, limit });
  };

  const handleDelete = async () => {
    setUpdateLoading(true);

    const payload = {
      id: editId,
    };

    const response: ApiCrudResponse = await deleteFile(deleteQuery, payload);
    if (response?.success === 1) {
      successToast(response?.message);
      handleClose();
      refreshData(1);
      router.replace(pagePath);
    } else {
      serverErrorToast(response);
    }
    setUpdateLoading(false);
  };

  const handleClose = () => {
    setOpenDeleteModal(false);
    setEditId(NULL);
  };

  const handleFilterSubmit = (values: any) => {
    router.replace(
      `${pagePath}${`?search=${
        encodeURIComponent(values.searchValue) || EMPTY_STRING
      }`}`
    );
  };

  const handleFilterReset = () => {
    router.replace(pagePath);
  };

  const columns = hideActions
    ? _filter(documentFileColumns, (col) => col.title !== 'Actions')
    : documentFileColumns;

  return (
    <PageContainer moduleTitle='Documents' pageTitle='File List'>
      {openDeleteModal && (
        <DeleteConfirmationModal
          openModal={openDeleteModal}
          content={'Are you sure that you want to delete this file?'}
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
            router.push(`${pagePath}/add-file`);
          }}
          minwidth={isMobile ? '100%' : 'fit-content'}
          text='Add File'
        />
      </Stack>
      <CustomTable
        col={columns}
        handlePageChange={handlePageChange}
        limit={paginate.limit}
        page={paginate?.page}
        totalRecords={paginate?.total}
        totalPages={paginate?.pages}
        pagination={true}
      >
        {loading ? (
          <TableRowsLoader columnNum={_size(columns)} rowsNum={LIMIT} />
        ) : _size(filesList) === 0 ? (
          <EmptyTable colNum={_size(columns)} />
        ) : (
          _map(filesList, (row: FileItem) => (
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
                    downloadDocumentLink(
                      row?.id,
                      PRIVATE_BUCKET_IMAGE_TYPE.DOCUMENT
                    );
                  }}
                />
                {!hideActions && (
                  <ActionButton
                    icon={<CopySvg />}
                    title='Copy Link'
                    onClick={() => {
                      copyPrivateDocumentLink(
                        row?.id,
                        PRIVATE_BUCKET_IMAGE_TYPE.DOCUMENT
                      );
                      successToast('File link copied');
                    }}
                    mr='0'
                  />
                )}
              </TableCell>
              {!hideActions && (
                <TableCell>
                  {row.is_global === 1 ? (
                    EMPTY_FIELD
                  ) : (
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
                        link={`${pagePath}/add-file/${row.id}`}
                      />
                    </Stack>
                  )}
                </TableCell>
              )}
            </TableRow>
          ))
        )}
      </CustomTable>
    </PageContainer>
  );
};

export default File;
