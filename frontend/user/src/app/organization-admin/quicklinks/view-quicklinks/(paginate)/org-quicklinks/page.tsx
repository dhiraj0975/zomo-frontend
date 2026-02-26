'use client';

import DeleteConfirmationModal from '@/components/Modal/DeleteConfirmation';
import EmptyTable from '@/components/Table/EmptyTable';
import TableRowsLoader from '@/components/Table/tableRowsLoader';
import useAuth from '@/contexts/useAuth';
import { DeleteSvg, EditSvg } from '@/images/module';
import { parseTitleContent, setPageRoute } from '@common/helpers/defaults';
import {
  LIMIT,
  NULL,
  SCREEN_SOLUTION,
  UNDEFINED,
} from '@common/constants/defaults';
import ROLE from '@common/constants/roles';
import { ORG_ROUTE } from '@/utils/routeConstant';
import { useErrorToast, useServerToast } from '@/utils/serverError';
import HTMLText from '@/components/HTMLText/RenderHtml';
import Grid from '@mui/material/Grid';
import Stack from '@mui/material/Stack';
import TableCell from '@mui/material/TableCell';
import TableRow from '@mui/material/TableRow';
import { useRouter, useSearchParams } from 'next/navigation';
import React, { Fragment, useEffect, useState } from 'react';
import _map from 'lodash/map';
import _size from 'lodash/size';
import ActionButton from '@/components/Table/actionButton';
import {
  deleteQuickLink,
  getQuickLinksList,
  quickLinksPaginate,
  reorderQuickLinks,
} from '@/redux/actions/oragnizationActions/quicklink';
import _filter from 'lodash/filter';
import { useTranslation } from '@/contexts/LangContext';
import Filter from '@/components/Filter';
import useMediaQuery from '@mui/material/useMediaQuery';
import Button from '@/components/Button';
import CustomTable from '@/components/Table';
import {
  quickLinkColumns,
  quickLinkReorderColumns,
} from '@/utils/tableColumns';
import WithRole from '@/utils/withRole';
import ReOrderListModal from '@/components/ReOrderListModal';
import { useApiQueries } from '@/api';
import { modulesAccess } from '@/utils/allowRoles';
import FallbackImage from '@/components/FallBackImage';

const OrgQuickLinks = () => {
  const { addUpdateQuery, deleteQuery, getListQuery, getPaginationQuery } =
    useApiQueries();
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
  const [openReorderModal, setOpenReorderModal] = useState(false);
  const serverErrorToast = useServerToast();
  const successToast = useErrorToast('success');

  useEffect(() => {
    refreshData(currentPage, searchStr, currentLimit);
  }, [searchStr, currentPage, currentLimit]);

  const handlePageChange = (page: number, limit: any) => {
    let route: any = setPageRoute(
      ORG_ROUTE.ORG_QUICKLINKS,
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
      order_by: 'ql.sort_order',
      order: 'ASC',
    };
    setLoading(true);
    const res = await quickLinksPaginate(getPaginationQuery, payload);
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
      `${ORG_ROUTE.ORG_QUICKLINKS}${`?search=${
        encodeURIComponent(values.searchValue) || ''
      }`}`
    );
  };

  const handleFilterReset = () => {
    router.replace(ORG_ROUTE.ORG_QUICKLINKS);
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
              c_companies_id: user.org_id,
              order_by: 'ql.sort_order',
              order: 'ASC',
            })
          }
          reOrderApi={(data: any) =>
            reorderQuickLinks(addUpdateQuery, {
              order: _map(data, 'id'),
              c_companies_id: user.org_id,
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
                router.push(ORG_ROUTE.ADD_QUICKLINKS);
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
          _map(paginateData, (row, index: number) => {
            const parts = parseTitleContent(row?.title);

            return (
              <TableRow key={index}>
                <TableCell>{row.sort_order}</TableCell>
                {/* //https://linear.app/zomo-health/issue/ZOMO-233/quicklink-images*/}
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
                <TableCell>{row.is_video ? t('Yes') : t('No')}</TableCell>
                <TableCell>
                  <Stack direction={'row'}>
                    {(user.role_id !== ROLE.CHAMPION ||
                      row.created_by === user.id) && (
                      <ActionButton
                        icon={<DeleteSvg />}
                        title='Delete'
                        onClick={() => {
                          setEditId(row.id);
                          setOpenDeleteModal(!openDeleteModal);
                        }}
                      />
                    )}
                    <ActionButton
                      icon={<EditSvg />}
                      title='Edit'
                      link={`${ORG_ROUTE.ADD_QUICKLINKS}/${row.id}`}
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

export default WithRole(OrgQuickLinks, modulesAccess.quickLinks);
