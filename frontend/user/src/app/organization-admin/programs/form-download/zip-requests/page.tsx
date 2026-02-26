'use client';

import CustomTable from '@/components/Table';
import { Fragment, useEffect } from 'react';
import { useState } from 'react';
import TableRow from '@mui/material/TableRow';
import TableCell from '@mui/material/TableCell';
import TableRowsLoader from '@/components/Table/tableRowsLoader';
import _map from 'lodash/map';
import _size from 'lodash/size';
import ActionButton from '@/components/Table/actionButton';
import {
  ApprovedstatusSvg,
  DownloadSvg,
  PendingstatusSvg,
} from '@/images/module';
import EmptyTable from '@/components/Table/EmptyTable';
import { EMPTY_FIELD, LIMIT, NULL } from '@common/constants/defaults';
import { ORG_ROUTE } from '@/utils/routeConstant';
import {
  FormDownloadPaginate,
  getDownloadFormFile,
} from '@/redux/actions/oragnizationActions/programs';
import { setPageRoute } from '@common/helpers/defaults';
import { downloadFileFromBase64 } from '@common/helpers/document';
import { useRouter, useSearchParams } from 'next/navigation';
import useAuth from '@/contexts/useAuth';
import { useServerToast } from '@/utils/serverError';
import { zipRequestColumns } from '@/utils/tableColumns';
import WithRole from '@/utils/withRole';
import { useApiQueries } from '@/api';
import { modulesAccess } from '@/utils/allowRoles';

const ZipRequest = () => {
  const { getOneQuery, getPaginationQuery } = useApiQueries();
  const router = useRouter();
  const { user } = useAuth();

  const searchParams = useSearchParams();
  const paramsPage: any = searchParams.get('page');
  const currentPage = paramsPage === NULL ? 1 : parseInt(paramsPage);
  const paramsLimit: any = searchParams.get('limit');
  const currentLimit = paramsLimit === NULL ? LIMIT : parseInt(paramsLimit);
  const [paginate, setPaginate] = useState<any>({
    total: 0,
    pages: 0,
    page: 1,
    limit: LIMIT,
  });
  const [loading, setLoading] = useState(false);
  const [downloadLoading, setDownloadLoading] = useState<any>(NULL);
  const [paginateData, setPaginateData] = useState<any>([]);
  const serverErrorToast = useServerToast();

  useEffect(() => {
    refreshData(currentPage, currentLimit);
  }, [currentPage, currentLimit]);

  const handlePageChange = (page: number, limit: any) => {
    let route: any = setPageRoute(
      ORG_ROUTE.ZIP_REQUESTS,
      paginate.page,
      paginate.limit,
      page,
      limit
    );
    router.push(route);
    setPaginate({ ...paginate, page, limit });
  };

  const refreshData = async (page: any, limit: any = paginate.limit) => {
    const payload = {
      page: page,
      limit: limit,
      order_by: 'downloadforms.created_date',
      order: 'DESC',
      org_id: user.org_id,
    };
    setLoading(true);
    const res = await FormDownloadPaginate(getPaginationQuery, payload);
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

  const getDownloadFile = async (id: any) => {
    setDownloadLoading(id);
    const payload = {
      id: id,
      org_id: user.org_id,
      download_type: 1,
    };
    const res = await getDownloadFormFile(getOneQuery, payload);
    if (res?.success === 1) {
      const base64 = res?.data?.encrypted;
      const fileName = res?.data?.file;
      const mimeType = res?.data?.ContentType;
      downloadFileFromBase64(base64, fileName, mimeType);
    } else {
      serverErrorToast(res);
    }
    setDownloadLoading(NULL);
  };

  return (
    <CustomTable
      col={zipRequestColumns}
      handlePageChange={handlePageChange}
      limit={paginate.limit}
      page={paginate?.page}
      totalRecords={paginate?.total}
      totalPages={paginate?.pages}
      pagination={true}
    >
      {loading ? (
        <TableRowsLoader columnNum={_size(zipRequestColumns)} rowsNum={LIMIT} />
      ) : _size(paginateData) === 0 ? (
        <EmptyTable colNum={_size(zipRequestColumns)} />
      ) : (
        _map(paginateData, (row, index) => (
          <TableRow key={index}>
            <TableCell>{row.request_date}</TableCell>
            <TableCell>{row.form_type_title}</TableCell>
            <TableCell>{row.email}</TableCell>
            <TableCell align='center'>
              {row.status === 0 ? <PendingstatusSvg /> : <ApprovedstatusSvg />}
            </TableCell>
            <TableCell align='center'>
              {row.file_name && row.file_name !== '' ? (
                row.status === 2 ? (
                  <Fragment>{row.file_name}</Fragment>
                ) : !row.download ? (
                  EMPTY_FIELD
                ) : (
                  <ActionButton
                    icon={<DownloadSvg />}
                    title='Download'
                    loading={downloadLoading === row.id ? true : false}
                    onClick={() => getDownloadFile(row.id)}
                    mr='0'
                  />
                )
              ) : (
                EMPTY_FIELD
              )}
            </TableCell>
          </TableRow>
        ))
      )}
    </CustomTable>
  );
};

export default WithRole(ZipRequest, modulesAccess.programs);
