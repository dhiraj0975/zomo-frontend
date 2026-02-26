'use client';

import ButtonStyled from '@/components/Button';
import Stack from '@mui/material/Stack';
import TableCell from '@mui/material/TableCell';
import TableRow from '@mui/material/TableRow';
import { Fragment, useEffect, useState } from 'react';
import CustomTable from '@/components/Table';
import TableRowsLoader from '@/components/Table/tableRowsLoader';
import AddDepartment from './components/AddDepartment';
import useAuth from '@/contexts/useAuth';
import {
  deleteOrganizationDepartment,
  getOrgnizationDepartments,
} from '@/redux/actions/oragnizationActions/organization';
import _map from 'lodash/map';
import _size from 'lodash/size';
import {
  EMPTY_ARRAY,
  LIMIT,
  NULL,
  POSSIBLE_TYPE,
  UNDEFINED,
} from '@common/constants/defaults';
import { checkIsFilterEmpty, setPageRoute } from '@common/helpers/defaults';
import { ORG_ROUTE } from '@/utils/routeConstant';
import { useRouter, useSearchParams } from 'next/navigation';
import DeleteConfirmationModal from '@/components/Modal/DeleteConfirmation';
import ActionButton from '@/components/Table/actionButton';
import { useErrorToast, useServerToast } from '@/utils/serverError';
import PageContainer from '@/components/Container/pageContainer';
import EmptyTable from '@/components/Table/EmptyTable';
import { DeleteSvg, EditSvg } from '@/images/module';
import useLangTranslation from '@/contexts/useLangTranslation';
import { departmentColumns } from '@/utils/tableColumns';
import Filter from '@/components/Filter';
import _isEmpty from 'lodash/isEmpty';
import WithRole from '@/utils/withRole';
import { RootState, useDispatch, useSelector } from '@/redux/store';
import { setOrgDepartmentsList } from '@/redux/slices/organizationSlices/organizationSlice';
import { useApiQueries } from '@/api';
import { modulesAccess } from '@/utils/allowRoles';

function Department() {
  const { deleteQuery, getPaginationQuery } = useApiQueries();
  useLangTranslation({
    menu: ['OrgAdmin'],
    sub_menu: {
      OrgAdmin: ['Menu', 'Department'],
    },
  });
  const { user } = useAuth();
  const router = useRouter();
  const [openAddDepartment, setOpenAppDepartment] = useState(false);
  const [editId, setEditId] = useState<number | null>(null);
  const [openDeleteModal, setDeleteModal] = useState(false);
  const [deleteLoading, setDeleteLoading] = useState(false);
  const [recordId, setRecordId] = useState<any>(null);
  const serverErrorToast = useServerToast();
  const successToast = useErrorToast('success');

  const [sortingData] = useState({
    order: 'ASC',
    order_by: 'department.id',
  });
  const [filtersData, setFiltersData] = useState<any>(UNDEFINED);
  const [loading, setLoading] = useState(false);
  const dispatch = useDispatch();
  const {
    orgDepartments: { list, paginate, filters, sorting, refetch },
  } = useSelector((state: RootState) => state.organization);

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

  // when department is added or updated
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
      company_id: user?.org_id,
      ...filters,
      ...sorting,
    };
    setLoading(true);
    const res = await getOrgnizationDepartments(getPaginationQuery, payload);
    if (res?.success === 1) {
      dispatch(
        setOrgDepartmentsList({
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
        setOrgDepartmentsList({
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
      ORG_ROUTE.DEPARTMENT,
      paginate.page,
      paginate.limit,
      page,
      limit
    );
    router.push(route);
  };

  const deleteRecord = async () => {
    setDeleteLoading(true);
    const res = await deleteOrganizationDepartment(deleteQuery, {
      id: recordId,
      company_id: user?.org_id,
    });

    if (res?.success === 1) {
      refresh(1);
      setDeleteLoading(false);
      successToast(res?.message);
      router.replace(ORG_ROUTE.DEPARTMENT);
    } else {
      setDeleteLoading(false);
      serverErrorToast(res);
    }
    setDeleteModal(!openDeleteModal);
  };

  const handleFilterSubmit = (values: any) => {
    const data = {
      search_str: values.searchValue || UNDEFINED,
    };
    setFiltersData(data);
    refresh(1, data);
    router.replace(
      `${ORG_ROUTE.DEPARTMENT}${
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
    router.replace(ORG_ROUTE.DEPARTMENT);
  };

  return (
    <Fragment>
      <DeleteConfirmationModal
        openModal={openDeleteModal}
        content={'Are you sure that you want to delete this department?'}
        loading={deleteLoading}
        toggle={() => setDeleteModal(!openDeleteModal)}
        deleteRecord={deleteRecord}
      />
      <PageContainer moduleTitle={'Organization'} pageTitle='Departments'>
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
          <ButtonStyled
            onClick={() => {
              setOpenAppDepartment(!openAddDepartment);
              setEditId(null);
            }}
            width={'auto'}
            text={'Add Department'}
          />
        </Stack>
        <CustomTable
          col={departmentColumns}
          limit={paginate.limit}
          page={paginate?.page}
          handlePageChange={handlePageChange}
          totalRecords={paginate?.total}
          totalPages={paginate?.pages}
          pagination={true}
        >
          {loading ? (
            <TableRowsLoader
              columnNum={_size(departmentColumns)}
              rowsNum={LIMIT}
            />
          ) : _isEmpty(list) ? (
            <EmptyTable colNum={_size(departmentColumns)} />
          ) : (
            _map(list, (row: any, index: number) => (
              <TableRow key={index}>
                <TableCell scope='row'>{row.id}</TableCell>
                <TableCell
                  sx={{
                    wordBreak: 'break-word',
                  }}
                >
                  {row.dept_name || '-'}
                </TableCell>
                <TableCell>{row.code || '-'}</TableCell>
                <TableCell>
                  <Stack direction={'row'}>
                    {row.default_dept === POSSIBLE_TYPE.NO && (
                      <ActionButton
                        icon={<DeleteSvg />}
                        title='Delete'
                        onClick={() => {
                          setRecordId(row.id);
                          setDeleteModal(!openDeleteModal);
                        }}
                      />
                    )}

                    <ActionButton
                      icon={<EditSvg />}
                      title='Edit'
                      onClick={() => {
                        setEditId(row.id);
                        setOpenAppDepartment(true);
                      }}
                    />
                  </Stack>
                </TableCell>
              </TableRow>
            ))
          )}
        </CustomTable>
      </PageContainer>

      {openAddDepartment && (
        <AddDepartment
          title={'New Department Information'}
          open={openAddDepartment}
          editId={editId}
          close={() => {
            setOpenAppDepartment(false);
            setEditId(null);
          }}
        />
      )}
    </Fragment>
  );
}

export default WithRole(Department, modulesAccess.organization);
