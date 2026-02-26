// Libraries
import React, { Fragment, useEffect, useState } from 'react';
import TableCell from '@mui/material/TableCell';
import TableRow from '@mui/material/TableRow';
import { useRouter, useSearchParams } from 'next/navigation';
import _map from 'lodash/map';
import _size from 'lodash/size';
import _filter from 'lodash/filter';

// Common Components
import CustomTable from '@/components/Table';
import EmptyTable from '@/components/Table/EmptyTable';
import TableRowsLoader from '@/components/Table/tableRowsLoader';
import Filter from '@/components/Filter';

// Contexts
import { useTranslation } from '@/contexts/LangContext';

// Utils
import { setPageRoute } from '@common/helpers/defaults';
import { useErrorToast, useServerToast } from '@/utils/serverError';
import {
  LIMIT,
  NULL,
  UNDEFINED,
  EMPTY_STRING,
} from '@common/constants/defaults';
import { globalQuickLinkColumns } from '@/utils/tableColumns';

// Redux
import { quickLinksPaginate } from '@/redux/actions/oragnizationActions/quicklink';

// API
import { useApiQueries } from '@/api';

// Icons

const GlobalQuicklinks = ({
  organizationId,
  pagePath,
  setCompanyName,
}: {
  organizationId: any;
  pagePath: string;
  setCompanyName: (name: string) => void;
}) => {
  const { getPaginationQuery } = useApiQueries();
  const { t } = useTranslation();
  const router = useRouter();

  const searchParams = useSearchParams();
  const paramsPage: any = searchParams.get('page');
  const currentPage = paramsPage === NULL ? 1 : parseInt(paramsPage);
  const paramsLimit: any = searchParams.get('limit');
  const currentLimit = paramsLimit === NULL ? LIMIT : parseInt(paramsLimit);
  const searchStr: any = searchParams.get('search');
  const searchBy: any = searchParams.get('search_by');
  const [paginate, setPaginate] = useState<any>({
    total: 0,
    pages: 0,
    page: 1,
    limit: LIMIT,
  });
  const [loading, setLoading] = useState(false);
  const [paginateData, setPaginateData] = useState<any>([]);
  const serverErrorToast = useServerToast();
  const successToast = useErrorToast('success');

  useEffect(() => {
    refreshData(currentPage, searchStr, currentLimit);
  }, [searchStr, searchBy, currentPage, currentLimit]);

  const handlePageChange = (page: number, limit: any) => {
    let route: any = setPageRoute(
      `${pagePath}?tab=1`,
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
      order_by: 'ql.id',
      order: 'DESC',
      c_companies_id: organizationId,
      page,
      limit,
      search_str: searchStr || UNDEFINED,
      global_folder: 1,
    };
    setLoading(true);
    const res = await quickLinksPaginate(getPaginationQuery, payload);
    if (res?.success === 1) {
      setCompanyName(res?.data?.company?.company_name || EMPTY_STRING);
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
      `${pagePath}?tab=1${`&search=${
        encodeURIComponent(values.searchValue) || ''
      }`}`
    );
  };

  const handleFilterReset = () => {
    router.replace(`${pagePath}?tab=1`);
  };

  return (
    <Fragment>
      <Filter
        handleSubmit={handleFilterSubmit}
        handleReset={handleFilterReset}
      />
      <CustomTable
        col={globalQuickLinkColumns}
        handlePageChange={handlePageChange}
        limit={paginate.limit}
        page={paginate?.page}
        totalRecords={paginate?.total}
        totalPages={paginate?.pages}
        pagination={true}
      >
        {loading ? (
          <TableRowsLoader
            columnNum={_size(globalQuickLinkColumns)}
            rowsNum={LIMIT}
          />
        ) : _size(paginateData) === 0 ? (
          <EmptyTable colNum={_size(globalQuickLinkColumns)} />
        ) : (
          _map(paginateData, (row, index) => (
            <TableRow key={row.id}>
              <TableCell>{row.sr_no}</TableCell>
              <TableCell>{row.title}</TableCell>
              <TableCell>{row.is_video ? t('Yes') : t('No')}</TableCell>
            </TableRow>
          ))
        )}
      </CustomTable>
    </Fragment>
  );
};

export default GlobalQuicklinks;
