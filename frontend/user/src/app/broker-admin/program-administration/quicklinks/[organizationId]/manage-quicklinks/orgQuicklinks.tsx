// Libraries
import useMediaQuery from '@mui/material/useMediaQuery';
import Grid from '@mui/material/Grid';
import Stack from '@mui/material/Stack';
import TableCell from '@mui/material/TableCell';
import TableRow from '@mui/material/TableRow';
import { useRouter, useSearchParams } from 'next/navigation';
import React, { Fragment, useEffect, useState } from 'react';
import _map from 'lodash/map';
import _size from 'lodash/size';
import _filter from 'lodash/filter';

// Common Components
import DeleteConfirmationModal from '@/components/Modal/DeleteConfirmation';
import EmptyTable from '@/components/Table/EmptyTable';
import TableRowsLoader from '@/components/Table/tableRowsLoader';
import ActionButton from '@/components/Table/actionButton';
import Button from '@/components/Button';
import Filter from '@/components/Filter';
import CustomTable from '@/components/Table';
import ReOrderListModal from '@/components/ReOrderListModal';

// Contexts
import { useTranslation } from '@/contexts/LangContext';

// Utils
import { setPageRoute } from '@common/helpers/defaults';
import { useErrorToast, useServerToast } from '@/utils/serverError';
import {
  LIMIT,
  NULL,
  SCREEN_SOLUTION,
  UNDEFINED,
  EMPTY_STRING,
} from '@common/constants/defaults';
import {
  quickLinkColumns,
  quickLinkReorderColumns,
} from '@/utils/tableColumns';

// Redux
import {
  deleteQuickLink,
  getQuickLinksList,
  quickLinksPaginate,
  reorderQuickLinks,
} from '@/redux/actions/oragnizationActions/quicklink';

// API
import { useApiQueries } from '@/api';

// Icons
import { ViewSvg } from '@/images/module';

const OrgQuickLinks = ({
  organizationId,
  pagePath,
  setCompanyName,
}: {
  organizationId: any;
  pagePath: string;
  setCompanyName: (name: string) => void;
}) => {
  const { addUpdateQuery, deleteQuery, getListQuery, getPaginationQuery } =
    useApiQueries();
  const { t } = useTranslation();
  const router = useRouter();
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
  const [openReorderModal, setOpenReorderModal] = useState(false);
  const serverErrorToast = useServerToast();
  const successToast = useErrorToast('success');

  useEffect(() => {
    refreshData(currentPage, searchStr, currentLimit);
  }, [searchStr, currentPage, currentLimit]);

  const handlePageChange = (page: number, limit: any) => {
    let route: any = setPageRoute(
      `${pagePath}`,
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

  const handleDelete = async () => {
    setUpdateLoading(true);

    const payload = {
      id: editId,
      c_companies_id: organizationId,
    };

    const res = await deleteQuickLink(deleteQuery, payload);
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
  };

  const handleFilterSubmit = (values: any) => {
    router.replace(
      `${pagePath}${`?search=${encodeURIComponent(values.searchValue) || ''}`}`
    );
  };

  const handleFilterReset = () => {
    router.replace(`${pagePath}`);
  };

  return (
    <Fragment>
      {openDeleteModal && (
        <DeleteConfirmationModal
          openModal={openDeleteModal}
          content={'Are you sure that you want to delete this quicklink?'}
          loading={updateLoading}
          toggle={handleClose}
          deleteRecord={handleDelete}
        />
      )}
      {openReorderModal && (
        <ReOrderListModal
          open={openReorderModal}
          modalTitle={'Change Quicklink Order'}
          close={() => {
            setOpenReorderModal(false);
            refreshData(currentPage, searchStr, currentLimit);
          }}
          listApiType='list'
          listApi={() =>
            getQuickLinksList(getListQuery, {
              c_companies_id: organizationId,
              order_by: 'ql.sort_order',
              order: 'ASC',
            })
          }
          reOrderApi={(data: any) =>
            reorderQuickLinks(addUpdateQuery, {
              order: _map(data, 'id'),
              c_companies_id: organizationId,
            })
          }
          tableColumns={quickLinkReorderColumns}
          tableBody={(row: any) => (
            <Fragment>
              <TableCell>{row?.sort_order}</TableCell>
              <TableCell>{row?.title}</TableCell>
              <TableCell>{row?.is_video ? t('Yes') : t('No')}</TableCell>
            </Fragment>
          )}
        />
      )}
      <Grid container spacing={2}>
        <Grid size={{ xs: 12, md: 6 }}>
          <Filter
            handleSubmit={handleFilterSubmit}
            handleReset={handleFilterReset}
          />
        </Grid>

        <Grid size={{ xs: 12, md: 6 }}>
          <Stack
            direction={{ xs: 'column', md: 'row' }}
            gap={2}
            justifyContent={'end'}
          >
            <Button
              onClick={() => {
                setOpenReorderModal(true);
              }}
              minwidth={isMobile ? '100%' : 'fit-content'}
              text='Change Quicklink Order'
            />
            <Button
              onClick={() => {
                router.push(`${pagePath}/add-quicklinks`);
              }}
              minwidth={isMobile ? '100%' : 'fit-content'}
              text='Add Quicklink'
            />
          </Stack>
        </Grid>
      </Grid>

      <CustomTable
        col={quickLinkColumns}
        handlePageChange={handlePageChange}
        limit={paginate.limit}
        page={paginate?.page}
        totalRecords={paginate?.total}
        totalPages={paginate?.pages}
        pagination={true}
      >
        {loading ? (
          <TableRowsLoader
            columnNum={_size(quickLinkColumns)}
            rowsNum={LIMIT}
          />
        ) : _size(paginateData) === 0 ? (
          <EmptyTable colNum={_size(quickLinkColumns)} />
        ) : (
          _map(paginateData, (row, index: number) => (
            <TableRow key={index}>
              <TableCell>{row.sort_order}</TableCell>
              <TableCell>{row.title}</TableCell>
              <TableCell>{row.is_video ? t('Yes') : t('No')}</TableCell>
              <TableCell>
                <Stack direction={'row'}>
                  <ActionButton
                    icon={<ViewSvg />}
                    title='Edit'
                    link={`${pagePath}/add-quicklinks/${row.id}`}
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

export default OrgQuickLinks;
