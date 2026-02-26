'use client';

import Stack from '@mui/material/Stack';
import TableCell from '@mui/material/TableCell';
import TableRow from '@mui/material/TableRow';
import { Fragment, useEffect, useState } from 'react';
import CustomTable from '@/components/Table';
import TableRowsLoader from '@/components/Table/tableRowsLoader';
import useAuth from '@/contexts/useAuth';
import _map from 'lodash/map';
import _size from 'lodash/size';
import {
  EMPTY_ARRAY,
  EMPTY_FIELD,
  LIMIT,
  NULL,
  UNDEFINED,
} from '@common/constants/defaults';
import { checkIsFilterEmpty } from '@common/helpers/defaults';
import { useParams, useRouter, useSearchParams } from 'next/navigation';
import ActionButton from '@/components/Table/actionButton';
import { useErrorToast, useServerToast } from '@/utils/serverError';
import EmptyTable from '@/components/Table/EmptyTable';
import { DeleteSvg, EditSvg } from '@/images/module';
import { assignOrganizationColumns } from '@/utils/tableColumns';
import Filter from '@/components/Filter';
import _isEmpty from 'lodash/isEmpty';
import { RootState, useDispatch, useSelector } from '@/redux/store';
import { useApiQueries } from '@/api';
import { getAssignedOrganizationPaginate } from '@/redux/actions/oragnizationActions/ChampionRole';
import { setAssignedOrganization } from '@/redux/slices/organizationSlices/championRoleSlice';
import { ORG_ROUTE } from '@/utils/routeConstant';
import ResetSettings from './ResetSettings';
import DeleteConfirmationModal from '../Modal/DeleteConfirmation';
import { deleteAssignChampion } from '@/redux/actions/oragnizationActions/users';

function OrganizationTable({ route }: { route: string }) {
  const { getPaginationQuery, deleteQuery } = useApiQueries();
  const { user } = useAuth();
  const router = useRouter();
  const serverErrorToast = useServerToast();
  const { champion_id } = useParams<any>();
  const [deleteRecordId, setDeleteRecordId] = useState<any>(NULL);
  const [deleteLoading, setDeleteLoading] = useState(false);
  const [deleteConfirmationModal, setDeleteConfirmationModal] = useState(false);
  const successToast = useErrorToast('success');

  const [sortingData] = useState({
    order: 'ASC',
    order_by: 'wellnessAssignment.id',
  });
  const [filtersData, setFiltersData] = useState<any>(UNDEFINED);
  const [loading, setLoading] = useState(false);
  const dispatch = useDispatch();
  const {
    assignedOrganizations: { list, paginate, filters, sorting, refetch },
  } = useSelector((state: RootState) => state.championRole);

  const searchParams = useSearchParams();
  const paramsPage: any = searchParams.get('page');
  const currentPage = paramsPage === NULL ? 1 : parseInt(paramsPage);
  const paramsLimit: any = searchParams.get('limit');
  const currentLimit = paramsLimit === NULL ? LIMIT : parseInt(paramsLimit);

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

    if (champion_id) {
      refresh(currentPage, defaultFilters, sortingData, currentLimit);
      return;
    }
    if (_size(list) !== 0 && !checkFilters && !refetch) return;
    refresh(currentPage, defaultFilters, sortingData, currentLimit);
  }, []);

  const refresh = async (
    page: number,
    filters?: any,
    sorting: any = sortingData,
    limit: number = LIMIT
  ) => {
    const payload = {
      page,
      limit,
      user_id: parseInt(champion_id) || user?.id,
      ...filters,
      ...sorting,
    };
    setLoading(true);
    const res = await getAssignedOrganizationPaginate(
      getPaginationQuery,
      payload
    );
    if (res?.success === 1) {
      dispatch(
        setAssignedOrganization({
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
        })
      );
    } else {
      dispatch(
        setAssignedOrganization({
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
    setDeleteLoading(true);
    const response = await deleteAssignChampion(deleteQuery, {
      id: deleteRecordId,
      type: 'organization',
    });
    if (response?.success === 1) {
      successToast(response?.message);
      setDeleteRecordId(NULL);
      router.push(ORG_ROUTE.ASSIGN_CHAMPION);
    } else {
      serverErrorToast(response);
    }
    setDeleteLoading(false);
  };

  return (
    <Fragment>
      <DeleteConfirmationModal
        openModal={deleteConfirmationModal}
        loading={deleteLoading}
        content={
          'Are you sure that you want to delete this assign organization?'
        }
        toggle={() => setDeleteConfirmationModal(!deleteConfirmationModal)}
        deleteRecord={deleteRecord}
      />
      <Filter
        handleSubmit={handleFilterSubmit}
        handleReset={handleFilterReset}
        validation={false}
      />
      <CustomTable
        col={assignOrganizationColumns}
        limit={paginate.limit}
        page={paginate?.page}
        handlePageChange={handlePageChange}
        totalRecords={paginate?.total}
        totalPages={paginate?.pages}
        pagination={true}
      >
        {loading ? (
          <TableRowsLoader
            columnNum={_size(assignOrganizationColumns)}
            rowsNum={LIMIT}
          />
        ) : _isEmpty(list) ? (
          <EmptyTable colNum={_size(assignOrganizationColumns)} />
        ) : (
          _map(list, (row: any, index: number) => (
            <TableRow key={index}>
              <TableCell>{row?.company?.code || EMPTY_FIELD}</TableCell>
              <TableCell>{row?.company?.id}</TableCell>
              <TableCell>{row?.company?.company_name || EMPTY_FIELD}</TableCell>
              <TableCell>
                <Stack direction={'row'}>
                  {champion_id ? (
                    <ActionButton
                      icon={<DeleteSvg />}
                      title='Delete'
                      onClick={() => {
                        setDeleteRecordId(row.id);
                        setDeleteConfirmationModal(!deleteConfirmationModal);
                      }}
                    />
                  ) : (
                    <ActionButton
                      icon={<EditSvg />}
                      title='Manage Company'
                      link={`${route}/${row?.id}`}
                    />
                  )}
                  {route === ORG_ROUTE.DASHBOARD_IMAGE_SETTINGS && (
                    <ResetSettings id={row?.id} />
                  )}
                </Stack>
              </TableCell>
            </TableRow>
          ))
        )}
      </CustomTable>
    </Fragment>
  );
}

export default OrganizationTable;
