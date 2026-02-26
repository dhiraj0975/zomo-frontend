'use client';

import CustomTable from '@/components/Table';
import EmptyTable from '@/components/Table/EmptyTable';
import TableRowsLoader from '@/components/Table/tableRowsLoader';
import { setPageRoute, windowOpen, copyLink } from '@common/helpers/defaults';

import { EMPTY_FIELD, LIMIT, NULL } from '@common/constants/defaults';
import { ORG_ROUTE } from '@/utils/routeConstant';
import { useErrorToast, useServerToast } from '@/utils/serverError';
import TableCell from '@mui/material/TableCell';
import TableRow from '@mui/material/TableRow';
import { useRouter, useSearchParams } from 'next/navigation';
import { Fragment, useEffect, useState } from 'react';
import _map from 'lodash/map';
import _size from 'lodash/size';
import _filter from 'lodash/filter';
import { documentsPaginate } from '@/redux/actions/oragnizationActions/documents';

import { useTranslation } from '@/contexts/LangContext';
import Filter from '@/components/Filter';
import WithRole from '@/utils/withRole';
import { gobalDocumentColumns } from '@/utils/tableColumns';
import { CopySvg, DownloadSvg } from '@/images/module';
import ActionButton from '@/components/Table/actionButton';
import ViewMore from '@/components/ViewMore';
import { useApiQueries } from '@/api';
import { modulesAccess } from '@/utils/allowRoles';

const OrgDocuments = () => {
  const { getPaginationQuery } = useApiQueries();
  const { t } = useTranslation();
  const router = useRouter();
  const successToast = useErrorToast('success');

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
  const [paginateData, setPaginateData] = useState<any>([]);
  const serverErrorToast = useServerToast();

  useEffect(() => {
    refreshData(currentPage, searchStr, currentLimit);
  }, [searchStr, currentPage, currentLimit]);

  const handlePageChange = (page: number, limit: any) => {
    let route: any = setPageRoute(
      ORG_ROUTE.GLOBAL_DOCUMENTS,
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
      is_global: 1,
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

  const handleFilterSubmit = (values: any) => {
    router.replace(
      `${ORG_ROUTE.GLOBAL_DOCUMENTS}${`?search=${
        encodeURIComponent(values.searchValue) || ''
      }`}`
    );
  };

  const handleFilterReset = () => {
    router.replace(ORG_ROUTE.GLOBAL_DOCUMENTS);
  };

  return (
    <Fragment>
      <Filter
        handleSubmit={handleFilterSubmit}
        handleReset={handleFilterReset}
      />
      <CustomTable
        col={gobalDocumentColumns}
        handlePageChange={handlePageChange}
        limit={paginate.limit}
        page={paginate?.page}
        totalRecords={paginate?.total}
        totalPages={paginate?.pages}
        pagination={true}
      >
        {loading ? (
          <TableRowsLoader
            columnNum={_size(gobalDocumentColumns)}
            rowsNum={LIMIT}
          />
        ) : _size(paginateData) === 0 ? (
          <EmptyTable colNum={_size(gobalDocumentColumns)} />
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
            </TableRow>
          ))
        )}
      </CustomTable>
    </Fragment>
  );
};

export default WithRole(OrgDocuments, modulesAccess.documents.document);
