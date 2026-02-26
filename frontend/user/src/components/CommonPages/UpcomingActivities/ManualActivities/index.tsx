// Libraries
import React, { Fragment, useEffect, useState } from 'react';
import Stack from '@mui/material/Stack';
import TableRow from '@mui/material/TableRow';
import TableCell from '@mui/material/TableCell';
import useMediaQuery from '@mui/material/useMediaQuery';
import { useRouter, useSearchParams } from 'next/navigation';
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

// Contexts
import useAuth from '@/contexts/useAuth';

// Utils
import { setPageRoute } from '@common/helpers/defaults';
import {
  EMPTY_FIELD,
  EMPTY_ARRAY,
  LIMIT,
  NULL,
  SCREEN_SOLUTION,
  EMPTY_STRING,
} from '@common/constants/defaults';
import { manualActivitiesColumns } from '@/utils/tableColumns';
import { useErrorToast, useServerToast } from '@/utils/serverError';
import { Paginate, ApiCrudResponse } from '@common/types/defaults';
import {
  ManualActivitiesProps,
  DocumentsData,
  ManualActivitiesPaginateResponse,
} from '../types';

// Redux
import {
  deleteManualActivity,
  manaualActivitiesPaginate,
} from '@/redux/actions/oragnizationActions/upcomingActivities';

// API
import { useApiQueries } from '@/api';

// Icons
import { DeleteSvg, EditSvg } from '@/images/module';

const ManualActivities = ({
  organizationId,
  pagePath,
  isReadOnly = false,
}: ManualActivitiesProps) => {
  const { deleteQuery, getPaginationQuery } = useApiQueries();
  const router = useRouter();
  const { user } = useAuth();
  const isMobile = useMediaQuery(SCREEN_SOLUTION.MOBILE);

  const serverErrorToast = useServerToast();
  const successToast = useErrorToast('success');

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
  const [paginate, setPaginate] = useState<Paginate>({
    total: 0,
    pages: 0,
    page: 1,
    limit: LIMIT,
  });
  const [paginateData, setPaginateData] =
    useState<DocumentsData[]>(EMPTY_ARRAY);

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

  const refreshData = async (
    page: any,
    searchStr: any,
    limit: any = paginate.limit
  ) => {
    const payload = {
      page: page,
      limit: limit || LIMIT,
      search_str: searchStr || EMPTY_STRING,
      org_id: organizationId || user.org_id,
    };
    setLoading(true);
    const response: ManualActivitiesPaginateResponse =
      await manaualActivitiesPaginate(getPaginationQuery, payload);
    if (response?.success === 1) {
      setPaginateData(response?.data?.list);
      setPaginate({
        ...paginate,
        total: response?.data?.total,
        pages: response?.data?.pages,
        page: response?.data?.page,
        limit: response?.data?.limit,
      });
    } else {
      setPaginateData(EMPTY_ARRAY);
      serverErrorToast(response);
    }
    setLoading(false);
  };

  const handleDelete = async () => {
    setUpdateLoading(true);

    const payload = {
      id: editId,
      org_id: organizationId || user.org_id,
    };

    const response: ApiCrudResponse = await deleteManualActivity(
      deleteQuery,
      payload
    );
    if (response?.success === 1) {
      successToast(response.message);
      handleClose();
      refreshData(currentPage, searchStr, currentLimit);
    } else {
      serverErrorToast(response);
    }
    setUpdateLoading(false);
  };

  const handleClose = () => {
    setOpenDeleteModal(false);
    setEditId(NULL);
  };

  const handleFilterSubmit = (values: { searchValue: string }) => {
    router.replace(
      `${pagePath}${`?tab=1&search=${
        encodeURIComponent(values.searchValue) || EMPTY_STRING
      }`}`
    );
  };

  const handleFilterReset = () => {
    router.replace(`${pagePath}?tab=1`);
  };

  const columns = isReadOnly
    ? _filter(manualActivitiesColumns, (col) => col.title !== 'Actions')
    : manualActivitiesColumns;

  return (
    <Fragment>
      {openDeleteModal && (
        <DeleteConfirmationModal
          openModal={openDeleteModal}
          content={'Are you sure that you want to delete this activity?'}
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
            router.push(`${pagePath}/add-activities`);
          }}
          minwidth={isMobile ? '100%' : 'fit-content'}
          text='Add More'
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
        ) : _size(paginateData) === 0 ? (
          <EmptyTable colNum={_size(columns)} />
        ) : (
          _map(paginateData, (row: DocumentsData) => (
            <TableRow key={row.id}>
              <TableCell>{row.title || EMPTY_FIELD}</TableCell>
              <TableCell>{row?.link || EMPTY_FIELD}</TableCell>
              <TableCell>{row?.auto_remove_date || EMPTY_FIELD}</TableCell>
              {!isReadOnly && (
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
                      link={`${pagePath}/add-activities/${row.id}`}
                    />
                  </Stack>
                </TableCell>
              )}
            </TableRow>
          ))
        )}
      </CustomTable>
    </Fragment>
  );
};

export default ManualActivities;
