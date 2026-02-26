'use client';

import { Fragment, useEffect, useState } from 'react';
import { useRouter, useSearchParams } from 'next/navigation';
import { checkIsFilterEmpty, setPageRoute } from '@common/helpers/defaults';
import { getDateFormat } from '@common/helpers/date';
import { useErrorToast, useServerToast } from '@/utils/serverError';
import {
  EMPTY_ARRAY,
  EMPTY_FIELD,
  EMPTY_STRING,
  LIMIT,
  NULL,
  UNDEFINED,
} from '@common/constants/defaults';
import useAuth from '@/contexts/useAuth';
import CustomTable from '@/components/Table';
import { customPointColumns } from '@/utils/tableColumns';
import TableRowsLoader from '@/components/Table/tableRowsLoader';
import EmptyTable from '@/components/Table/EmptyTable';
import Stack from '@mui/material/Stack';
import TableCell from '@mui/material/TableCell';
import TableRow from '@mui/material/TableRow';
import _map from 'lodash/map';
import _size from 'lodash/size';
import { BackSvg, DeleteSvg } from '@/images/module';
import DeleteConfirmationModal from '@/components/Modal/DeleteConfirmation';
import ActionButton from '@/components/Table/actionButton';
import {
  customPointDelete,
  customPointPaginate,
} from '@/redux/actions/oragnizationActions/incentive';
import { RootState, useDispatch, useSelector } from '@/redux/store';
import {
  setCustomPointPaginate,
  setImportedCustomPointPaginate,
} from '@/redux/slices/organizationSlices/incentiveSlice';
import Filter from './CustomPointListFilter';
import IconButtonStyled from '@/components/IconButton';
import { useApiQueries } from '@/api';

const CustomPointListTable = ({
  organizationId,
  requestId,
  navigateRoute,
}: {
  organizationId?: number;
  requestId?: any;
  navigateRoute: string;
}) => {
  const { deleteQuery, getPaginationQuery } = useApiQueries();
  const router = useRouter();
  const { user } = useAuth();
  const [updateLoading, setUpdateLoading] = useState(false);
  const [openDeleteModal, setOpenDeleteModal] = useState(false);
  const [editId, setEditId] = useState<any>(null);
  const dispatch = useDispatch();
  const { customPointList, importedCustomPointList } = useSelector(
    (state: RootState) => state.incentive
  );
  const { list, paginate, filters, sorting, refetch } = requestId
    ? importedCustomPointList
    : customPointList;

  const searchParams = useSearchParams();
  const paramsPage: any = searchParams.get('page');
  const currentPage = paramsPage === NULL ? 1 : parseInt(paramsPage);
  const paramsLimit: any = searchParams.get('limit');
  const currentLimit = paramsLimit === NULL ? LIMIT : parseInt(paramsLimit);

  const [sortingData] = useState({
    order: 'DESC',
    order_by: 'custompoint.created_date',
  });
  const [filtersData, setFiltersData] = useState<any>(UNDEFINED);
  const [loading, setLoading] = useState(false);
  const serverErrorToast = useServerToast();
  const successToast = useErrorToast('success');

  const setDefaultFilters = () => {
    const filters: any = {
      search_type: searchParams.get('search_by') || UNDEFINED,
      search_str: searchParams.get('search') || UNDEFINED,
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

    if (requestId) {
      refresh(currentPage, defaultFilters, sortingData, currentLimit);
      return;
    }

    if (_size(list) !== 0 && !checkFilters && !refetch) return;
    refresh(currentPage, defaultFilters, sortingData, currentLimit);
  }, []);

  const handlePageChange = (page: number, limit: any) => {
    refresh(page, filtersData, sortingData, limit);
    let route: any = setPageRoute(
      navigateRoute,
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
      request_id: requestId || UNDEFINED,
      org_id: organizationId || user.org_id,
      page,
      limit,
      ...sorting,
      ...filters,
    };
    setLoading(true);
    const res = await customPointPaginate(getPaginationQuery, payload);

    if (res?.success === 1) {
      const { list, page, pages, total } = res?.data;
      const data = {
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
      };
      if (requestId) {
        dispatch(setImportedCustomPointPaginate(data));
      } else {
        dispatch(setCustomPointPaginate(data));
      }
    } else {
      const data = {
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
      };
      if (requestId) {
        dispatch(setImportedCustomPointPaginate(data));
      } else {
        dispatch(setCustomPointPaginate(data));
      }
      serverErrorToast(res);
    }
    setLoading(false);
  };

  const handleFilterSubmit = (values: any) => {
    const data = {
      search_type: values.searchBy?.id || UNDEFINED,
      search_str: values.searchValue || UNDEFINED,
      date: values.date ? getDateFormat(values.date) : UNDEFINED,
    };
    setFiltersData(data);
    refresh(1, data);
    router.replace(
      `${navigateRoute}?search=${
        encodeURIComponent(values.searchValue) || EMPTY_STRING
      }&search_by=${values.searchBy?.id ? values.searchBy?.id : ''}&date=${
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
    router.replace(navigateRoute);
  };

  const handleDelete = async () => {
    setUpdateLoading(true);

    const payload = {
      ...editId,
    };

    const res = await customPointDelete(deleteQuery, payload);
    if (res?.success === 1) {
      successToast(res.message);
      handleClose();
      router.replace(navigateRoute);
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
      <Stack direction={'row'} width={'100%'} alignItems={'center'}>
        {requestId && (
          <IconButtonStyled
            onClick={() => {
              // router.push(ORG_ROUTE.IMPORTED_POINT_CENSUS);
              router.back();
            }}
            sx={{ mr: 1 }}
          >
            <BackSvg fillColor='var(--icon-opacity)' />
          </IconButtonStyled>
        )}
        <Filter
          handleSubmit={handleFilterSubmit}
          handleReset={handleFilterReset}
        />
      </Stack>
      <CustomTable
        col={customPointColumns}
        handlePageChange={handlePageChange}
        limit={paginate.limit}
        page={paginate?.page}
        totalRecords={paginate?.total}
        totalPages={paginate?.pages}
        pagination={true}
      >
        {loading ? (
          <TableRowsLoader
            columnNum={_size(customPointColumns)}
            rowsNum={LIMIT}
          />
        ) : _size(list) === 0 ? (
          <EmptyTable colNum={_size(customPointColumns)} />
        ) : (
          _map(list, (row) => (
            <TableRow key={row.id}>
              <TableCell>{row.code}</TableCell>
              <TableCell>{row.username || EMPTY_FIELD}</TableCell>
              <TableCell>{row.user_name || EMPTY_FIELD}</TableCell>
              <TableCell>{row.reward_name || EMPTY_FIELD}</TableCell>
              <TableCell>{row.activity_name || EMPTY_FIELD}</TableCell>
              <TableCell>{row.point || EMPTY_FIELD}</TableCell>
              <TableCell>{row.date || EMPTY_FIELD}</TableCell>
              <TableCell>
                <ActionButton
                  icon={<DeleteSvg />}
                  title='Delete'
                  onClick={() => {
                    setEditId({ id: row.id, user_id: row.user_id });
                    setOpenDeleteModal(!openDeleteModal);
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

export default CustomPointListTable;
