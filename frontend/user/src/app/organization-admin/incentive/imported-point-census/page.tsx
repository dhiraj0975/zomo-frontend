'use client';

import { Fragment, useEffect, useState } from 'react';
import Filter from './components/Filter';
import { useRouter, useSearchParams } from 'next/navigation';
import { ORG_ROUTE } from '@/utils/routeConstant';
import { checkIsFilterEmpty, setPageRoute } from '@common/helpers/defaults';
import { getDateFormat } from '@common/helpers/date';
import { downloadDocumentLink } from '@common/helpers/document';
import { useErrorToast, useServerToast } from '@/utils/serverError';
import {
  EMPTY_ARRAY,
  EMPTY_FIELD,
  LIMIT,
  NULL,
  PRIVATE_BUCKET_IMAGE_TYPE,
  UNDEFINED,
} from '@common/constants/defaults';
import useAuth from '@/contexts/useAuth';
import CustomTable from '@/components/Table';
import { importedPointColumns } from '@/utils/tableColumns';
import TableRowsLoader from '@/components/Table/tableRowsLoader';
import EmptyTable from '@/components/Table/EmptyTable';
import Box from '@mui/material/Box';
import TableCell from '@mui/material/TableCell';
import Stack from '@mui/material/Stack';
import TableRow from '@mui/material/TableRow';
import _map from 'lodash/map';
import _size from 'lodash/size';
import { DeleteSvg, DownloadSvg, ViewSvg } from '@/images/module';
import DeleteConfirmationModal from '@/components/Modal/DeleteConfirmation';
import ActionButton from '@/components/Table/actionButton';
import WithRole from '@/utils/withRole';
import {
  importedPointsListUndo,
  requestedPointsDelete,
  requestedPointsPaginate,
} from '@/redux/actions/oragnizationActions/incentive';
import { RootState, useDispatch, useSelector } from '@/redux/store';
import { setImportedPointPaginate } from '@/redux/slices/organizationSlices/incentiveSlice';
import { useApiQueries } from '@/api';
import { useTranslation } from '@/contexts/LangContext';
import Button from '@/components/Button';
import { modulesAccess } from '@/utils/allowRoles';

const ImportedCustomPointList = () => {
  const { t } = useTranslation();
  const { addUpdateQuery, deleteQuery, getPaginationQuery } = useApiQueries();
  const router = useRouter();
  const { user } = useAuth();

  const [updateLoading, setUpdateLoading] = useState(false);
  const [openDeleteModal, setOpenDeleteModal] = useState(false);
  const [editId, setEditId] = useState<any>(null);
  const dispatch = useDispatch();
  const {
    importedPointList: { list, paginate, filters, sorting, refetch },
  } = useSelector((state: RootState) => state.incentive);

  const searchParams = useSearchParams();
  const paramsPage: any = searchParams.get('page');
  const currentPage = paramsPage === NULL ? 1 : parseInt(paramsPage);
  const paramsLimit: any = searchParams.get('limit');
  const currentLimit = paramsLimit === NULL ? LIMIT : parseInt(paramsLimit);

  const [sortingData] = useState({
    order: 'DESC',
    order_by: 'custompointrequest.id',
  });
  const [filtersData, setFiltersData] = useState<any>(UNDEFINED);
  const [loading, setLoading] = useState(false);
  const serverErrorToast = useServerToast();
  const successToast = useErrorToast('success');

  const setDefaultFilters = () => {
    const filters: any = {
      date: searchParams.get('date') || UNDEFINED,
    };
    const isEmpty = checkIsFilterEmpty(filters);
    if (!isEmpty) {
      setFiltersData(filters);
      return filters;
    }
    return UNDEFINED;
  };

  useEffect(() => {
    const defaultFilters = setDefaultFilters();
    const checkFilters =
      (!defaultFilters && filters) || paginate?.page !== currentPage;
    if (_size(list) !== 0 && !checkFilters && !refetch) return;
    refresh(currentPage, defaultFilters, sortingData, currentLimit);
  }, []);

  const handlePageChange = (page: number, limit: any) => {
    refresh(page, filtersData, sortingData, limit);
    let route: any = setPageRoute(
      ORG_ROUTE.IMPORTED_POINT_CENSUS,
      paginate.page,
      paginate.limit,
      page,
      limit
    );
    router.push(route);
  };

  const refresh = async (
    page: number,
    filters?: any,
    sorting: any = sortingData,
    limit: number = LIMIT
  ) => {
    const payload = {
      org_id: user.org_id,
      page,
      limit,
      ...sorting,
      ...filters,
    };
    setLoading(true);
    const res = await requestedPointsPaginate(getPaginationQuery, payload);

    if (res?.success === 1) {
      const { list, page, pages, total } = res?.data;
      dispatch(
        setImportedPointPaginate({
          list,
          paginate: {
            page,
            pages,
            limit,
            total,
          },
          filters: filters ? true : false,
          sorting: sorting,
          refetch: false,
        })
      );
    } else {
      dispatch(
        setImportedPointPaginate({
          list: EMPTY_ARRAY,
          paginate: {
            page: 1,
            pages: 0,
            limit: LIMIT,
            total: 0,
          },
          filters: filters ? true : false,
          sorting: sortingData,
          refresh: false,
        })
      );
      serverErrorToast(res);
    }
    setLoading(false);
  };

  const handleFilterSubmit = (values: any) => {
    const data = {
      date: values.date ? getDateFormat(values.date) : UNDEFINED,
    };
    setFiltersData(data);
    refresh(1, data);
    router.replace(
      `${ORG_ROUTE.IMPORTED_POINT_CENSUS}?date=${
        values.date ? getDateFormat(values.date) : ''
      }`
    );
  };

  const handleFilterReset = () => {
    if (!filters) {
      return;
    }
    setFiltersData(UNDEFINED);
    refresh(1);
    router.replace(ORG_ROUTE.IMPORTED_POINT_CENSUS);
  };

  const handleDelete = async () => {
    setUpdateLoading(true);

    const payload = {
      id: editId,
      org_id: user.org_id,
    };

    const res = await requestedPointsDelete(deleteQuery, payload);
    if (res?.success === 1) {
      successToast(res.message);
      handleClose();
      router.replace(ORG_ROUTE.IMPORTED_POINT_CENSUS);
      refresh(1);
    } else {
      serverErrorToast(res);
    }
    setUpdateLoading(false);
  };

  const handleClose = () => {
    setOpenDeleteModal(false);
    setEditId(NULL);
  };

  const handleUndo = async (id: any) => {
    const payload = {
      org_id: user?.org_id,
      id: id,
    };
    setLoading(true);
    const res = await importedPointsListUndo(addUpdateQuery, payload);
    if (res?.success === 1) {
      successToast(res?.message);
      refresh(1);
    } else {
      serverErrorToast(res);
    }
    setLoading(false);
  };

  return (
    <Fragment>
      {openDeleteModal && (
        <DeleteConfirmationModal
          openModal={openDeleteModal}
          content='Are you sure that you want to delete this point?'
          loading={updateLoading}
          toggle={handleClose}
          deleteRecord={handleDelete}
        />
      )}
      <Filter
        handleSubmit={handleFilterSubmit}
        handleReset={handleFilterReset}
      />
      <CustomTable
        col={importedPointColumns}
        handlePageChange={handlePageChange}
        limit={paginate.limit}
        page={paginate?.page}
        totalRecords={paginate?.total}
        totalPages={paginate?.pages}
        pagination={true}
      >
        {loading ? (
          <TableRowsLoader
            columnNum={_size(importedPointColumns)}
            rowsNum={LIMIT}
          />
        ) : _size(list) === 0 ? (
          <EmptyTable colNum={_size(importedPointColumns)} />
        ) : (
          _map(list, (row) => {
            const status =
              row?.status == 0
                ? 'Required Mapping'
                : row?.status == 4
                ? 'Request Canceled'
                : row?.status == 3
                ? 'Complete Import'
                : row?.status == 5
                ? 'Import is in progress'
                : 'Completed';
            return (
              <TableRow key={row.id}>
                <TableCell scope='row'>{row.id}</TableCell>
                <TableCell>{row.request_date}</TableCell>
                {/* original file */}
                <TableCell align='center'>
                  {row?.original_file ? (
                    <Box
                      className='cursor-pointer'
                      color={'var(--primary-button-background-color)'}
                      onClick={() =>
                        downloadDocumentLink(
                          row?.original_file,
                          PRIVATE_BUCKET_IMAGE_TYPE.INCENTIVE_POINT_UPLOAD
                        )
                      }
                    >
                      <DownloadSvg />
                    </Box>
                  ) : (
                    EMPTY_FIELD
                  )}
                </TableCell>
                {/* created file */}
                <TableCell align='center'>
                  {row?.success_file ? (
                    <Box
                      className='cursor-pointer'
                      color={'var(--primary-button-background-color)'}
                      onClick={() =>
                        downloadDocumentLink(
                          row?.success_file,
                          PRIVATE_BUCKET_IMAGE_TYPE.INCENTIVE_POINT_UPLOAD
                        )
                      }
                    >
                      <DownloadSvg />
                    </Box>
                  ) : (
                    EMPTY_FIELD
                  )}
                </TableCell>
                {/* rejected file */}
                <TableCell align='center'>
                  {row?.rejected_file ? (
                    <Box
                      className='cursor-pointer'
                      color={'var(--primary-button-background-color)'}
                      onClick={() =>
                        downloadDocumentLink(
                          row?.rejected_file,
                          PRIVATE_BUCKET_IMAGE_TYPE.INCENTIVE_POINT_UPLOAD
                        )
                      }
                    >
                      <DownloadSvg />
                    </Box>
                  ) : (
                    EMPTY_FIELD
                  )}
                </TableCell>
                <TableCell>
                  {row?.file_error ? (
                    row?.file_error
                  ) : (
                    <Fragment>{t(status)}</Fragment>
                  )}
                </TableCell>
                <TableCell>
                  <Stack
                    direction={'row'}
                    gap={1.75}
                    justifyContent={'space-between'}
                    alignItems={'center'}
                  >
                    <Stack direction={'row'}>
                      {row?.status == 1 && (
                        <ActionButton
                          icon={<ViewSvg />}
                          title='View Imported Points'
                          link={`${ORG_ROUTE.IMPORTED_POINT_CENSUS}/${row.id}`}
                        />
                      )}
                      <ActionButton
                        icon={<DeleteSvg />}
                        title='Delete'
                        onClick={() => {
                          setEditId(row.id);
                          setOpenDeleteModal(!openDeleteModal);
                        }}
                        mr='0'
                      />
                    </Stack>
                    {row?.hash && (
                      <Stack direction={'row'} gap={1.75}>
                        {row?.success_file && row?.status === 1 && (
                          <Button
                            text='Undo'
                            width={'fit-content'}
                            onClick={() => handleUndo(row?.hash)}
                          />
                        )}
                        {row?.status == 0 ? (
                          <Button
                            text='Do Mapping'
                            minwidth={'125px'}
                            onClick={() => {
                              router.push(
                                `${ORG_ROUTE.UPLOAD_POINT_CENSUS}/${row?.hash}?type=mapping_data`
                              );
                            }}
                          />
                        ) : row?.status == 3 ? (
                          <Button
                            text='Complete Mapping'
                            minwidth={'fit-content'}
                            onClick={() => {
                              router.push(
                                `${ORG_ROUTE.UPLOAD_POINT_CENSUS}/${row?.hash}?type=show_mapping_data`
                              );
                            }}
                          />
                        ) : row?.status != 4 ? (
                          <Button
                            text='View Mapping'
                            minwidth={'125px'}
                            onClick={() => {
                              router.push(
                                `${ORG_ROUTE.UPLOAD_POINT_CENSUS}/${row?.hash}?type=view_mapping_data`
                              );
                            }}
                          />
                        ) : (
                          NULL
                        )}
                      </Stack>
                    )}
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

export default WithRole(
  ImportedCustomPointList,
  modulesAccess.incentive.uploadCustomPoints
);
