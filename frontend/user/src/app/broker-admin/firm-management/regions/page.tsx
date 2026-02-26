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
import DeleteConfirmationModal from '@/components/Modal/DeleteConfirmation';
import ActionButton from '@/components/Table/actionButton';
import PageContainer from '@/components/Container/pageContainer';
import EmptyTable from '@/components/Table/EmptyTable';
import Filter from '@/components/Filter';
import AssignOrganizations from './AssignOrganizations';

// Contexts
import useLangTranslation from '@/contexts/useLangTranslation';

// Utils
import { regionsColumns } from '@/utils/tableColumns';
import { useErrorToast, useServerToast } from '@/utils/serverError';
import { brokerAdminModulesAccess } from '@/utils/allowRoles';
import { BROKER_ADMIN_ROUTE } from '@/utils/routeConstant';
import {
  checkIsFilterEmpty,
  setPageRoute,
  updatePageAndRefresh,
} from '@common/helpers/defaults';
import WithRole from '@/utils/withRole';
import {
  EMPTY_ARRAY,
  EMPTY_STRING,
  UNDEFINED,
  LIMIT,
  NULL,
} from '@common/constants/defaults';

// Redux
import { RootState, useDispatch, useSelector } from '@/redux/store';
import { setTableFilter } from '@/redux/slices/commonSlice';
import { setRegionsList } from '@/redux/slices/brokerSlices/firmManagementSlice';
import {
  getRegions,
  deleteRegions,
} from '@/redux/actions/brokerActions/firmManagement';

// API
import { useApiQueries } from '@/api';

// Icons
import { DeleteSvg, EditSvg } from '@/images/module';
import useAuth from '@/contexts/useAuth';

const Regions = () => {
  useLangTranslation({
    menu: ['OrgAdmin'],
    sub_menu: {
      OrgAdmin: ['Menu', 'Regions'],
    },
  });

  const { deleteQuery, getPaginationQuery } = useApiQueries();
  const { user } = useAuth();

  const router = useRouter();
  const serverErrorToast = useServerToast();
  const successToast = useErrorToast('success');

  const searchParams = useSearchParams();
  const paramsPage: any = searchParams.get('page');
  const currentPage = paramsPage === NULL ? 1 : parseInt(paramsPage);
  const paramsLimit: any = searchParams.get('limit');
  const currentLimit = paramsLimit === NULL ? LIMIT : parseInt(paramsLimit);

  const dispatch = useDispatch();
  const {
    regionsList: { list, paginate, filters, sorting, refetch },
  } = useSelector((state: RootState) => state.firmManagement);

  const [recordId, setRecordId] = useState<object | null | any>(NULL);
  const [deleteConfirmationModal, setDeleteConfirmationModal] = useState(false);

  const [selectedRegion, setSelectedUser] = useState<object | null>(NULL);
  const [assignOrganizationModal, setAssignOrganizationModal] = useState(false);
  const [filtersData, setFiltersData] = useState<any>(UNDEFINED);
  const [loading, setLoading] = useState(false);
  const [sortingData] = useState({
    order: 'DESC',
    order_by: 'region.id',
  });

  const refresh = async (
    page: number,
    filters?: any,
    sorting: any = sortingData,
    limit: number = LIMIT
  ) => {
    const payload = {
      page,
      limit,
      type: 'broker',
      ...filters,
      ...sorting,
      assign_org: user.assign_org,
    };
    setLoading(true);
    const response: any = await getRegions(getPaginationQuery, payload);
    if (response?.success === 1) {
      const {
        data: { list, page, pages, limit, total },
      } = response;
      dispatch(
        setRegionsList({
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
        setRegionsList({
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
    dispatch(setTableFilter({ regions: `?${searchParams.toString()}` }));
  }, [searchParams]);

  const handlePageChange = (page: number, limit: any) => {
    refresh(page, filtersData, sortingData, limit);
    let route: any = setPageRoute(
      BROKER_ADMIN_ROUTE.REGIONS,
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
      `${BROKER_ADMIN_ROUTE.REGIONS}${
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
    router.replace(BROKER_ADMIN_ROUTE.REGIONS);
  };

  const deleteRecord = async () => {
    setLoading(true);
    setAssignOrganizationModal(!assignOrganizationModal);
    const response = await deleteRegions(deleteQuery, recordId);
    if (response?.success === 1) {
      successToast(response?.message);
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
      <AssignOrganizations
        openModal={assignOrganizationModal}
        toggle={() => setAssignOrganizationModal(!assignOrganizationModal)}
        selectedRegion={selectedRegion}
        setSelectedUser={setSelectedUser}
        refresh={() =>
          refresh(currentPage, filtersData, sortingData, currentLimit)
        }
      />
      <DeleteConfirmationModal
        openModal={deleteConfirmationModal}
        content='Are you sure that you want to delete this region?'
        toggle={() => setDeleteConfirmationModal(!deleteConfirmationModal)}
        deleteRecord={deleteRecord}
      />
      <PageContainer moduleTitle='Firm Management' pageTitle='All Regions'>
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
            onClick={() => router.push(BROKER_ADMIN_ROUTE.ADD_REGION)}
            text='Add Region'
            width='auto'
          />
        </Stack>
        <CustomTable
          col={regionsColumns}
          limit={paginate.limit}
          page={paginate?.page}
          handlePageChange={handlePageChange}
          totalRecords={paginate?.total}
          totalPages={paginate?.pages}
          pagination={true}
        >
          {loading ? (
            <TableRowsLoader
              columnNum={_size(regionsColumns)}
              rowsNum={_size(list) || 5}
            />
          ) : _isEmpty(list) ? (
            <EmptyTable colNum={_size(regionsColumns)} />
          ) : (
            _map(list, (row: any, index: number) => (
              <TableRow key={index}>
                <TableCell scope='row'>{row?.region_name}</TableCell>
                <TableCell>{row?.user?.full_name}</TableCell>
                <TableCell>{row?.total_client}</TableCell>
                <TableCell>
                  <ButtonStyled
                    onClick={() => {
                      setSelectedUser({
                        id: row?.id,
                        regionalAdmin: row?.regional_admin,
                        regionName: row?.region_name,
                      });
                      setAssignOrganizationModal(!assignOrganizationModal);
                    }}
                    text='Assign Organizations'
                    width='auto'
                  />
                </TableCell>
                <TableCell>
                  <Stack direction='row'>
                    <ActionButton
                      icon={<EditSvg />}
                      title='Edit'
                      onClick={() =>
                        router.push(
                          `${BROKER_ADMIN_ROUTE.ADD_REGION}/${row.id}`
                        )
                      }
                    />
                    <ActionButton
                      icon={<DeleteSvg />}
                      title='Delete'
                      onClick={() => {
                        setRecordId({
                          id: row.id,
                          assign_org: user.assign_org,
                        });
                        setAssignOrganizationModal(!assignOrganizationModal);
                      }}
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
  Regions,
  brokerAdminModulesAccess.firmManagement.regions.list
);
