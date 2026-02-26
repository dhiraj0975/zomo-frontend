'use client';

import {
  EMPTY_STRING,
  LIMIT,
  NULL,
  PRIVATE_BUCKET_IMAGE_TYPE,
  UNDEFINED,
} from '@common/constants/defaults';
import Stack from '@mui/material/Stack';
import TableCell from '@mui/material/TableCell';
import TableRow from '@mui/material/TableRow';
import { useRouter } from 'next/navigation';
import { useEffect, useState } from 'react';

import { useErrorToast, useServerToast } from '@/utils/serverError';
import _size from 'lodash/size';
import _map from 'lodash/map';
import _filter from 'lodash/filter';
import _includes from 'lodash/includes';
import _find from 'lodash/find';
import ModalStyled from '@/components/Modal';
import CustomTable from '@/components/Table';
import TableRowsLoader from '@/components/Table/tableRowsLoader';
import EmptyTable from '@/components/Table/EmptyTable';
import Filter from '@/components/Filter';
import ActionButton from '@/components/Table/actionButton';
import { AddLink } from '@mui/icons-material';
import { documentsPaginate } from '@/redux/actions/oragnizationActions/documents';
import {
  createPrivateLink,
  downloadDocumentWithLink,
} from '@common/helpers/document';
import { useApiQueries } from '@/api';

interface DocumentsProps {
  title: string;
  orgId?: number | null;
  open: boolean;
  close: () => void;
  setImportedDocument: (value: any) => void;
}

const DocumentModal = ({
  title,
  orgId,
  open,
  close,
  setImportedDocument,
}: DocumentsProps) => {
  const { getPaginationQuery } = useApiQueries();
  const router = useRouter();

  const [paginate, setPaginate] = useState<any>({
    total: 0,
    pages: 0,
    page: 1,
    limit: LIMIT,
  });
  const [currentPage, setCurrentPage] = useState(1);
  const [currentLimit, setCurrentLimit] = useState(LIMIT);
  const [searchStr, setSearchStr] = useState('');
  const [loading, setLoading] = useState(false);
  const tabelCol = ['Title', 'Link', 'Action'];
  const [paginateData, setPaginateData] = useState<any>([
    { title: 'Title 1', link: 'Link 1' },
  ]);
  const serverErrorToast = useServerToast();
  const successToast = useErrorToast('success');

  useEffect(() => {
    refreshData(currentPage, searchStr, currentLimit);
  }, [searchStr, currentPage, currentLimit]);

  const handlePageChange = (page: number, limit: any) => {
    setCurrentPage(page);
    setCurrentLimit(limit);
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
      organization_id: orgId || UNDEFINED,
      is_global: !orgId ? 1 : UNDEFINED,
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

  const handleFilterSubmit = (values: any) => {
    setSearchStr(values.searchValue || EMPTY_STRING);
  };

  const handleFilterReset = () => {
    setSearchStr(EMPTY_STRING);
  };

  return (
    <ModalStyled
      open={open}
      width={1200}
      onClose={close}
      title={title}
      closeButton
      stickyHeader
    >
      <Filter
        handleSubmit={handleFilterSubmit}
        handleReset={handleFilterReset}
      />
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
          _map(paginateData, (row, index) => (
            <TableRow key={row.id}>
              <TableCell>{row.title}</TableCell>
              <TableCell>
                {downloadDocumentWithLink(
                  row?.id,
                  PRIVATE_BUCKET_IMAGE_TYPE.DOCUMENT
                )}
              </TableCell>
              <TableCell width={'200px'}>
                <Stack direction={'row'}>
                  <ActionButton
                    icon={<AddLink />}
                    title='Add Link'
                    onClick={() => {
                      setImportedDocument({
                        ...row,
                        link: createPrivateLink(
                          row.id,
                          PRIVATE_BUCKET_IMAGE_TYPE.DOCUMENT
                        ),
                      });
                      close();
                    }}
                  />
                </Stack>
              </TableCell>
            </TableRow>
          ))
        )}
      </CustomTable>
    </ModalStyled>
  );
};

export default DocumentModal;
