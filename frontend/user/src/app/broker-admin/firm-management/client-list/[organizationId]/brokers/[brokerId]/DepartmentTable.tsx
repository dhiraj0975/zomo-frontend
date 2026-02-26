'use client';

// Libraries
import React, { Fragment, useEffect, useState } from 'react';
import { useSearchParams } from 'next/navigation';
import Stack from '@mui/material/Stack';
import TableCell from '@mui/material/TableCell';
import TableRow from '@mui/material/TableRow';
import _map from 'lodash/map';
import _size from 'lodash/size';
import _isEmpty from 'lodash/isEmpty';

import { useErrorToast, useServerToast } from '@/utils/serverError';
import Filter from '@/components/Filter';
import DeleteConfirmationModal from '@/components/Modal/DeleteConfirmation';

// Common Components
import CustomTable from '@/components/Table';
import TableRowsLoader from '@/components/Table/tableRowsLoader';
import ActionButton from '@/components/Table/actionButton';
import EmptyTable from '@/components/Table/EmptyTable';

// Utils
import {
  EMPTY_ARRAY,
  EMPTY_FIELD,
  LIMIT,
  NULL,
  UNDEFINED,
} from '@common/constants/defaults';
import {
  updatePageAndRefresh,
  checkIsFilterEmpty,
} from '@common/helpers/defaults';
import { assignDepartmentsColumns } from '@/utils/tableColumns';

// Redux
import { RootState, useDispatch, useSelector } from '@/redux/store';
import { deleteAssignBrokerType } from '@/redux/actions/brokerActions/firmManagement';
import { getAssignedDepartmentPaginate } from '@/redux/actions/brokerActions/firmManagement';
import { setAssignedDepartments } from '@/redux/slices/brokerSlices/firmManagementSlice';

// API
import { useApiQueries } from '@/api';

// Icons
import { DeleteSvg } from '@/images/module';
import useAuth from '@/contexts/useAuth';

function DepartmentTable({ brokerId }: { brokerId: number | null }) {
  const { getPaginationQuery, deleteQuery } = useApiQueries();
  const { user } = useAuth();

  const serverErrorToast = useServerToast();
  const successToast = useErrorToast('success');

  const dispatch = useDispatch();
  const {
    assignedDepartments: { list, paginate, filters, sorting, refetch, bkrId },
  } = useSelector((state: RootState) => state.firmManagement);

  const searchParams = useSearchParams();
  const paramsPage: any = searchParams.get('page');
  const currentPage = paramsPage === NULL ? 1 : parseInt(paramsPage);
  const paramsLimit: any = searchParams.get('limit');
  const currentLimit = paramsLimit === NULL ? LIMIT : parseInt(paramsLimit);

  const [deleteRecordId, setDeleteRecordId] = useState<any>(NULL);
  const [deleteConfirmationModal, setDeleteConfirmationModal] = useState(false);
  const [sortingData] = useState({
    order: 'ASC',
    order_by: 'Department.id',
  });
  const [filtersData, setFiltersData] = useState<any>(UNDEFINED);
  const [loading, setLoading] = useState(false);

  const refresh = async (
    page: number,
    filters?: any,
    sorting: any = sortingData,
    limit: number = LIMIT
  ) => {
    const payload = {
      page,
      limit,
      user_id: brokerId,
      ...filters,
      ...sorting,
      assign_org: user.assign_org,
    };
    setLoading(true);
    const res = await getAssignedDepartmentPaginate(
      getPaginationQuery,
      payload
    );
    if (res?.success === 1) {
      dispatch(
        setAssignedDepartments({
          list: res?.data?.list,
          paginate: {
            page: res?.data?.page,
            pages: res?.data?.pages,
            limit: res?.data?.limit,
            total: res?.data?.total,
          },
          filters: filters ? true : false,
          sorting: sorting,
          refetch: false,
          bkrId: brokerId,
        })
      );
    } else {
      dispatch(
        setAssignedDepartments({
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
          bkrId: brokerId,
        })
      );
      serverErrorToast(res);
    }
    setLoading(false);
  };

  const setDefaultFilters = () => {
    const filters: any = {
      search_str: searchParams.get('search') || UNDEFINED,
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
    if (_size(list) !== 0 && !checkFilters && !refetch && bkrId === brokerId)
      return;
    refresh(currentPage, defaultFilters, sortingData, currentLimit);
  }, []);

  const handlePageChange = (page: number, limit: any) => {
    refresh(page, filtersData, sortingData, limit);
  };

  const handleFilterSubmit = (values: any) => {
    const data = {
      search_str: values.searchValue || UNDEFINED,
    };
    setFiltersData(data);
    refresh(1, data);
  };

  const handleFilterReset = () => {
    if (!filters) {
      return;
    }
    setFiltersData(UNDEFINED);
    refresh(1);
  };

  const deleteRecord = async () => {
    setLoading(true);
    setDeleteConfirmationModal(!deleteConfirmationModal);
    const response = await deleteAssignBrokerType(deleteQuery, {
      id: deleteRecordId,
      type: 'department',
      assign_org: user.assign_org,
    });
    if (response?.success === 1) {
      successToast(response?.message);
      setDeleteRecordId(NULL);
      return updatePageAndRefresh(
        currentPage,
        list,
        currentLimit,
        sortingData,
        handlePageChange,
        refresh
      );
    } else {
      serverErrorToast(response);
    }
    setLoading(false);
  };

  return (
    <Fragment>
      <DeleteConfirmationModal
        openModal={deleteConfirmationModal}
        content={'Are you sure that you want to delete this assign department?'}
        toggle={() => setDeleteConfirmationModal(!deleteConfirmationModal)}
        deleteRecord={deleteRecord}
      />
      <Filter
        handleSubmit={handleFilterSubmit}
        handleReset={handleFilterReset}
        validation={false}
      />
      <CustomTable
        col={assignDepartmentsColumns}
        limit={paginate.limit}
        page={paginate?.page}
        handlePageChange={handlePageChange}
        totalRecords={paginate?.total}
        totalPages={paginate?.pages}
        pagination={true}
      >
        {loading ? (
          <TableRowsLoader
            columnNum={_size(assignDepartmentsColumns)}
            rowsNum={_size(list) || LIMIT}
          />
        ) : _isEmpty(list) ? (
          <EmptyTable colNum={_size(assignDepartmentsColumns)} />
        ) : (
          _map(list, (row: any, index: number) => (
            <TableRow key={index}>
              <TableCell>{row?.company?.code || EMPTY_FIELD}</TableCell>
              <TableCell>{row?.Department?.id || EMPTY_FIELD}</TableCell>
              <TableCell>{row?.Department?.dept_name || EMPTY_FIELD}</TableCell>
              <TableCell>
                <Stack direction={'row'}>
                  <ActionButton
                    icon={<DeleteSvg />}
                    title='Delete'
                    onClick={() => {
                      setDeleteRecordId(row.id);
                      setDeleteConfirmationModal(!deleteConfirmationModal);
                    }}
                  />
                </Stack>
              </TableCell>
            </TableRow>
          ))
        )}
      </CustomTable>
    </Fragment>
  );
}

export default DepartmentTable;
