'use client';

// Libraries
import React, { Fragment, useEffect, useState } from 'react';
import { useRouter, useSearchParams } from 'next/navigation';
import ButtonStyled from '@/components/Button';
import Stack from '@mui/material/Stack';
import TableCell from '@mui/material/TableCell';
import TableRow from '@mui/material/TableRow';
import _map from 'lodash/map';
import _size from 'lodash/size';
import _isEmpty from 'lodash/isEmpty';

// Common Components
import CustomTable from '@/components/Table';
import TableRowsLoader from '@/components/Table/tableRowsLoader';
import CustomizedSwitch from '@/components/Switch/Switch';
import ConfirmationModal from '@/components/Modal/ConfirmtionModal';
import PageContainer from '@/components/Container/pageContainer';
import EmptyTable from '@/components/Table/EmptyTable';
import Filter from '@/components/Filter';
import ActionButton from '@/components/Table/actionButton';

// Contexts
import useLangTranslation from '@/contexts/useLangTranslation';

// Utils
import { regionalAdministratorsAndBrokersColumns } from '@/utils/tableColumns';
import { useErrorToast, useServerToast } from '@/utils/serverError';
import { brokerAdminModulesAccess } from '@/utils/allowRoles';
import { BROKER_ADMIN_ROUTE } from '@/utils/routeConstant';
import { checkIsFilterEmpty, setPageRoute } from '@common/helpers/defaults';
import WithRole from '@/utils/withRole';
import {
  EMPTY_ARRAY,
  EMPTY_STRING,
  POSSIBLE_TYPE,
  UNDEFINED,
  LIMIT,
  NULL,
} from '@common/constants/defaults';

// Redux
import { RootState, useDispatch, useSelector } from '@/redux/store';
import { setTableFilter } from '@/redux/slices/commonSlice';
import {
  setRegionalAdministratorsList,
  setRegionalAdministratorsListActions,
} from '@/redux/slices/brokerSlices/firmManagementSlice';
import {
  getRoleWiseUsers,
  addUpdateRoleWiseUser,
} from '@/redux/actions/brokerActions/firmManagement';

// API
import { useApiQueries } from '@/api';

// Icons
import { EditSvg } from '@/images/module';
import useAuth from '@/contexts/useAuth';

const RegionalAdministrators = () => {
  useLangTranslation({
    menu: ['OrgAdmin'],
    sub_menu: {
      OrgAdmin: ['Menu', 'Regional Administrators'],
    },
  });

  const { addUpdateQuery, getPaginationQuery } = useApiQueries();
  const router = useRouter();
  const serverErrorToast = useServerToast();
  const successToast = useErrorToast('success');
  const { user } = useAuth();

  const [recordId, setRecordId] = useState<object | null | any>(NULL);
  const [changeStatusModal, setChangeStatusModal] = useState(false);

  const dispatch = useDispatch();
  const {
    regionalAdministratorsList: { list, paginate, filters, sorting, refetch },
  } = useSelector((state: RootState) => state.firmManagement);

  const [filtersData, setFiltersData] = useState<any>(UNDEFINED);
  const [loading, setLoading] = useState(false);
  const [sortingData] = useState({
    order: 'DESC',
    order_by: 'first_name',
  });

  const searchParams = useSearchParams();
  const paramsPage: any = searchParams.get('page');
  const currentPage = paramsPage === NULL ? 1 : parseInt(paramsPage);
  const paramsLimit: any = searchParams.get('limit');
  const currentLimit = paramsLimit === NULL ? LIMIT : parseInt(paramsLimit);

  const refresh = async (
    page: number,
    filters?: any,
    sorting: any = sortingData,
    limit: number = LIMIT
  ) => {
    const payload = {
      page,
      limit,
      call_type: 'regional',
      ...filters,
      ...sorting,
      assign_org: user.assign_org,
    };
    setLoading(true);
    const response: any = await getRoleWiseUsers(getPaginationQuery, payload);
    if (response?.success === 1) {
      const {
        data: { list, page, pages, limit, total },
      } = response;
      dispatch(
        setRegionalAdministratorsList({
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
        setRegionalAdministratorsList({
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
      serverErrorToast(response);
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

    if (_size(list) !== 0 && !checkFilters && !refetch) return;
    refresh(currentPage, defaultFilters, sortingData, currentLimit);
  }, []);

  useEffect(() => {
    dispatch(
      setTableFilter({ regionalAdministrators: `?${searchParams.toString()}` })
    );
  }, [searchParams]);

  const handlePageChange = (page: number, limit: any) => {
    refresh(page, filtersData, sortingData, limit);
    let route: any = setPageRoute(
      BROKER_ADMIN_ROUTE.REGIONAL_ADMINISTRATORS,
      paginate.page,
      paginate.limit,
      page,
      limit
    );
    router.push(route);
  };

  const handleFilterSubmit = (values: any) => {
    const data = {
      search_str: values.searchValue || UNDEFINED,
    };
    setFiltersData(data);
    refresh(1, data);
    router.replace(
      `${BROKER_ADMIN_ROUTE.REGIONAL_ADMINISTRATORS}${
        values.searchValue
          ? `?search=${encodeURIComponent(values.searchValue) || EMPTY_STRING}`
          : EMPTY_STRING
      }`
    );
  };

  const handleFilterReset = () => {
    if (!filters) return;
    setFiltersData(UNDEFINED);
    refresh(1);
    router.replace(BROKER_ADMIN_ROUTE.REGIONAL_ADMINISTRATORS);
  };

  const changeStatus = async () => {
    setChangeStatusModal(!changeStatusModal);
    dispatch(
      setRegionalAdministratorsListActions({
        id: recordId?.id,
        fieldName: 'status',
        newValues: recordId?.status,
        assign_org: user.assign_org,
      })
    );
    const response = await addUpdateRoleWiseUser(addUpdateQuery, recordId);
    if (response?.success === 1) {
      successToast(response?.message);
    } else {
      serverErrorToast(response);
    }
  };

  return (
    <Fragment>
      <ConfirmationModal
        openModal={changeStatusModal}
        title='Change Status Confirmation'
        toggle={() => setChangeStatusModal(!changeStatusModal)}
        description='Are you sure that you want to change status for this user?'
        action={changeStatus}
      />
      <PageContainer
        moduleTitle='Firm Management'
        pageTitle='All Regional Administrators'
      >
        <Stack
          direction={{ xs: 'column', md: 'row' }}
          justifyContent='space-between'
          gap='16px'
        >
          <Filter
            handleSubmit={handleFilterSubmit}
            handleReset={handleFilterReset}
            validation={false}
          />
          <ButtonStyled
            onClick={() =>
              router.push(BROKER_ADMIN_ROUTE.ADD_REGIONAL_ADMINISTRATORS)
            }
            text='Add Regional Administrator'
            width='auto'
          />
        </Stack>
        <CustomTable
          col={regionalAdministratorsAndBrokersColumns}
          limit={paginate.limit}
          page={paginate?.page}
          handlePageChange={handlePageChange}
          totalRecords={paginate?.total}
          totalPages={paginate?.pages}
          pagination={true}
        >
          {loading ? (
            <TableRowsLoader
              columnNum={_size(regionalAdministratorsAndBrokersColumns)}
              rowsNum={_size(list) || 5}
            />
          ) : _isEmpty(list) ? (
            <EmptyTable
              colNum={_size(regionalAdministratorsAndBrokersColumns)}
            />
          ) : (
            _map(list, (row: any, index: number) => (
              <TableRow key={index}>
                <TableCell scope='row'>{row?.full_name}</TableCell>
                <TableCell>{row?.code}</TableCell>
                <TableCell>{row?.role?.title}</TableCell>
                <TableCell>{row?.username}</TableCell>
                <TableCell>
                  {row?.status === 1 ? POSSIBLE_TYPE.YES : POSSIBLE_TYPE.NO}
                </TableCell>
                <TableCell>
                  <CustomizedSwitch
                    defaultChecked={row?.status === 1 ? true : false}
                    onChange={() => {
                      setRecordId({
                        id: row?.id,
                        status: row?.status === 1 ? 0 : 1,
                      });
                      setChangeStatusModal(!changeStatusModal);
                    }}
                  />
                </TableCell>
                <TableCell>
                  <Stack direction='row'>
                    <ActionButton
                      icon={<EditSvg />}
                      title='Edit'
                      onClick={() =>
                        router.push(
                          `${BROKER_ADMIN_ROUTE.ADD_REGIONAL_ADMINISTRATORS}/${row.id}`
                        )
                      }
                    />
                  </Stack>
                </TableCell>
              </TableRow>
            ))
          )}
        </CustomTable>
      </PageContainer>
    </Fragment>
  );
};

export default WithRole(
  RegionalAdministrators,
  brokerAdminModulesAccess.firmManagement.regionalAdministrators.list
);
