'use client';

import { Fragment, useEffect, useState } from 'react';
import CustomTable from '@/components/Table';
import TableRow from '@mui/material/TableRow';
import TableCell from '@mui/material/TableCell';
import TableRowsLoader from '@/components/Table/tableRowsLoader';
import _map from 'lodash/map';
import _size from 'lodash/size';
import ActionButton from '@/components/Table/actionButton';
import ViewModal from './components/ViewModal';
import { ViewSvg } from '@/images/module';
import EmptyTable from '@/components/Table/EmptyTable';
import { LIMIT, NULL } from '@common/constants/defaults';
import ROLE from '@common/constants/roles';
import { useTranslation } from '@/contexts/LangContext';
import { useRouter, useSearchParams } from 'next/navigation';
import useAuth from '@/contexts/useAuth';
import { useServerToast } from '@/utils/serverError';
import { setPageRoute } from '@common/helpers/defaults';
import { ORG_ROUTE } from '@/utils/routeConstant';
import { additionalQuestionnaireUserPaginate } from '@/redux/actions/oragnizationActions/programs';
import { additionalQuestionnaireColumns } from '@/utils/tableColumns';
import Filter from '@/components/Filter';
import WithRole from '@/utils/withRole';
import { useApiQueries } from '@/api';
import { modulesAccess } from '@/utils/allowRoles';

const Additional = () => {
  const { getPaginationQuery } = useApiQueries();
  const { t } = useTranslation();
  const router = useRouter();
  const { user, companySettings } = useAuth();
  const [open, setOpen] = useState(false);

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
  const [viewData, setViewData] = useState(NULL);

  useEffect(() => {
    refreshData(currentPage, searchStr, currentLimit);
  }, [searchStr, searchBy, currentPage, currentLimit]);

  const handlePageChange = (page: number, limit: any) => {
    let route: any = setPageRoute(
      ORG_ROUTE.ADDITIONAL,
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
      order_by: 'a.created',
      order: 'DESC',
      search_str: searchStr || '',
      org_id: user.org_id,
    };
    setLoading(true);
    const res = await additionalQuestionnaireUserPaginate(
      getPaginationQuery,
      payload
    );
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
      `${ORG_ROUTE.ADDITIONAL}${`?search=${
        encodeURIComponent(values.searchValue) || ''
      }`}`
    );
  };

  const handleFilterReset = () => {
    router.replace(ORG_ROUTE.ADDITIONAL);
  };

  return (
    <Fragment>
      {open && (
        <ViewModal
          viewData={viewData}
          open={open}
          close={() => {
            setOpen(false);
          }}
        />
      )}
      <Filter
        handleReset={handleFilterReset}
        handleSubmit={handleFilterSubmit}
      />
      <CustomTable
        col={additionalQuestionnaireColumns}
        handlePageChange={handlePageChange}
        limit={paginate.limit}
        page={paginate?.page}
        totalRecords={paginate?.total}
        totalPages={paginate?.pages}
        pagination={true}
      >
        {loading ? (
          <TableRowsLoader
            columnNum={_size(additionalQuestionnaireColumns)}
            rowsNum={LIMIT}
          />
        ) : _size(paginateData) === 0 ? (
          <EmptyTable colNum={_size(additionalQuestionnaireColumns)} />
        ) : (
          _map(paginateData, (row, index) => (
            <TableRow key={index}>
              <TableCell>{row.user.full_name}</TableCell>
              <TableCell>{row.user.code}</TableCell>
              <TableCell>
                {row.user?.role_id === ROLE.SPOUSE &&
                companySettings?.spouse_option === 1
                  ? t('Spouse / Domestic Partner')
                  : row?.user?.role_name}
              </TableCell>
              <TableCell>{row.user.username}</TableCell>
              <TableCell>{row.status === 1 ? t('Yes') : t('No')}</TableCell>
              <TableCell width={'200px'}>
                <ActionButton
                  icon={<ViewSvg />}
                  title='View'
                  onClick={() => {
                    setOpen(true);
                    setViewData(row);
                  }}
                />
              </TableCell>
            </TableRow>
          ))
        )}
      </CustomTable>
    </Fragment>
  );
};

export default WithRole(Additional, modulesAccess.programs);
