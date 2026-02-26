'use client';

import CustomTable from '@/components/Table';
import ActionButton from '@/components/Table/actionButton';
import TableRowsLoader from '@/components/Table/tableRowsLoader';
import { useRouter, useSearchParams } from 'next/navigation';
import { Fragment, useEffect, useState } from 'react';
import _size from 'lodash/size';
import _map from 'lodash/map';
import Stack from '@mui/material/Stack';
import TableCell from '@mui/material/TableCell';
import TableRow from '@mui/material/TableRow';
import { DeleteSvg, EditSvg } from '@/images/module';
import DeleteConfirmationModal from '@/components/Modal/DeleteConfirmation';
import CustomizedSwitch from '@/components/Switch/Switch';
import ConfirmationModal from '@/components/Modal/ConfirmtionModal';
import useMediaQuery from '@mui/material/useMediaQuery';
import Button from '@/components/Button';
import AddCensusCustomFields from './components/AddCensusCustomFields';
import {
  EMPTY_ARRAY,
  LIMIT,
  NULL,
  SCREEN_SOLUTION,
  UNDEFINED,
} from '@common/constants/defaults';
import useAuth from '@/contexts/useAuth';
import EmptyTable from '@/components/Table/EmptyTable';
import WithRole from '@/utils/withRole';
import useLangTranslation from '@/contexts/useLangTranslation';
import { useErrorToast, useServerToast } from '@/utils/serverError';
import { RootState, useDispatch, useSelector } from '@/redux/store';
import {
  setCustomCensusFieldList,
  setCustomCensusFieldListRefetch,
} from '@/redux/slices/organizationSlices/usersSlice';
import { checkIsFilterEmpty, setPageRoute } from '@common/helpers/defaults';
import { ORG_ROUTE } from '@/utils/routeConstant';
import {
  createUpdateCensusField,
  customCensusFieldPaginate,
  deleteCensusField,
} from '@/redux/actions/oragnizationActions/users';
import { customFieldCol } from '@/utils/tableColumns';
import Filter from '@/components/Filter';
import { useApiQueries } from '@/api';
import { modulesAccess } from '@/utils/allowRoles';

const CensusCustomField = () => {
  const { addUpdateQuery, deleteQuery, getPaginationQuery } = useApiQueries();
  useLangTranslation({
    menu: ['OrgAdmin'],
    sub_menu: {
      OrgAdmin: ['Menu', 'User'],
    },
  });
  const { user } = useAuth();
  const isMobile = useMediaQuery(SCREEN_SOLUTION.MOBILE);
  const router = useRouter();
  const [addModal, setAddModal] = useState(false);
  const [editId, setEditId] = useState<number | null>(NULL);
  const [openDeleteModal, setOpenDeleteModal] = useState(false);
  const [deleteLoading, setDeleteLoading] = useState(false);
  const [updateStatusModal, setOpenUpdateStatusModal] = useState(false);
  const [updateLoading, setUpdateLoading] = useState(false);
  const [status, setStatus] = useState<any>(NULL);
  const [filtersData, setFiltersData] = useState<any>(UNDEFINED);

  const serverErrorToast = useServerToast();
  const successToast = useErrorToast('success');

  const [sortingData] = useState({
    order: 'DESC',
    order_by: 'id',
  });
  const [loading, setLoading] = useState(false);
  const dispatch = useDispatch();
  const {
    customCensusFieldsList: { list, paginate, filters, sorting, refetch },
  } = useSelector((state: RootState) => state.users);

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

    if (_size(list) !== 0 && !checkFilters && !refetch) return;
    refresh(currentPage, defaultFilters, sortingData, currentLimit);
  }, []);

  // when data is added or updated
  // when add or update part is in the modal
  useEffect(() => {
    if (refetch) {
      refresh(1);
    }
  }, [refetch]);

  const refresh = async (
    page: number,
    filters?: any,
    sorting: any = sortingData,
    limit: number = LIMIT
  ) => {
    const payload = {
      page,
      limit,
      organization_id: user?.org_id,
      ...filters,
      ...sorting,
    };
    setLoading(true);
    const res = await customCensusFieldPaginate(getPaginationQuery, payload);
    if (res?.success === 1) {
      dispatch(
        setCustomCensusFieldList({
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
        setCustomCensusFieldList({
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
    let route: any = setPageRoute(
      ORG_ROUTE.CENSUS_CUSTOM_FIELDS,
      paginate.page,
      paginate.limit,
      page,
      limit
    );
    router.push(route);
  };

  const handleClose = () => {
    setOpenUpdateStatusModal(false);
    setOpenDeleteModal(false);
    setEditId(NULL);
    setStatus(NULL);
  };

  const handleActivationStatus = async () => {
    const payload = {
      id: editId,
      organization_id: user?.org_id,
      status: status,
    };
    setUpdateLoading(true);
    const res = await createUpdateCensusField(addUpdateQuery, payload, editId);
    if (res?.success === 1) {
      dispatch(setCustomCensusFieldListRefetch(true));
      handleClose();
      successToast(res?.message);
    } else {
      serverErrorToast(res);
    }
    setUpdateLoading(false);
  };

  const deleteRecord = async () => {
    setDeleteLoading(true);
    const res = await deleteCensusField(deleteQuery, {
      id: editId,
      organization_id: user?.org_id,
    });
    if (res?.success === 1) {
      refresh(1);
      successToast(res?.message);
      handleClose();
      router.replace(ORG_ROUTE.CENSUS_CUSTOM_FIELDS);
    } else {
      serverErrorToast(res);
    }
    setDeleteLoading(false);
  };

  const handleFilterSubmit = (values: any) => {
    const data = {
      search_str: values.searchValue || UNDEFINED,
    };
    setFiltersData(data);
    refresh(1, data);
    router.replace(
      `${ORG_ROUTE.CENSUS_CUSTOM_FIELDS}${
        values.searchValue
          ? `?search=${encodeURIComponent(values.searchValue) || ''}`
          : ''
      }`
    );
  };

  const handleFilterReset = () => {
    if (!filters) {
      return;
    }
    setFiltersData(UNDEFINED);
    refresh(1);
    router.replace(ORG_ROUTE.CENSUS_CUSTOM_FIELDS);
  };

  return (
    <Fragment>
      <ConfirmationModal
        openModal={updateStatusModal}
        title='Change Status Confirmation'
        loading={updateLoading}
        toggle={() => setOpenUpdateStatusModal(!updateStatusModal)}
        description='Are you sure that you want to change status?'
        action={handleActivationStatus}
      />
      <DeleteConfirmationModal
        openModal={openDeleteModal}
        content={'Are you sure that you want to delete this field?'}
        loading={deleteLoading}
        toggle={() => setOpenDeleteModal(!openDeleteModal)}
        deleteRecord={deleteRecord}
      />
      {addModal && (
        <AddCensusCustomFields
          title={
            editId ? 'Edit Census Custom Fields' : 'Add Census Custom Fields'
          }
          open={addModal}
          editId={editId}
          close={() => {
            setAddModal(false);
            setEditId(NULL);
          }}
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
          validation={false}
        />
        <Button
          onClick={() => {
            setAddModal(!addModal);
          }}
          width={isMobile ? '100%' : 'auto'}
          text='Add Custom Fields'
        />
      </Stack>
      <CustomTable
        col={customFieldCol}
        limit={paginate.limit}
        page={paginate?.page}
        handlePageChange={handlePageChange}
        totalRecords={paginate?.total}
        totalPages={paginate?.pages}
        pagination={true}
      >
        {loading ? (
          <TableRowsLoader columnNum={_size(customFieldCol)} rowsNum={LIMIT} />
        ) : _size(list) === 0 ? (
          <EmptyTable colNum={_size(customFieldCol)} />
        ) : (
          _map(list, (row: any, index) => (
            <TableRow key={row.id}>
              <TableCell>{row.title}</TableCell>
              <TableCell>
                <CustomizedSwitch
                  defaultChecked={row?.status === 1 ? true : false}
                  onChange={() => {
                    setStatus(row?.status === 1 ? 0 : 1);
                    setEditId(row.id);
                    setOpenUpdateStatusModal(!updateStatusModal);
                  }}
                />
              </TableCell>
              <TableCell width={'200px'}>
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
                    onClick={() => {
                      setEditId(row.id);
                      setAddModal(true);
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
};

export default WithRole(
  CensusCustomField,
  modulesAccess.users.census,
  'Census'
);
