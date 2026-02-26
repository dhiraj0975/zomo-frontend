'use client';

import ButtonStyled from '@/components/Button';
import CustomTable from '@/components/Table';
import Stack from '@mui/material/Stack';
import TableCell from '@mui/material/TableCell';
import TableRow from '@mui/material/TableRow';
import { Fragment, useEffect, useState } from 'react';
import TableRowsLoader from '@/components/Table/tableRowsLoader';
import ViewUsers from '@/images/icons/ViewUsers';
import AddLocation from './components/AddLocation';
import { useRouter, useSearchParams } from 'next/navigation';
import { EMPTY_ARRAY, LIMIT, NULL } from '@common/constants/defaults';
import { useErrorToast, useServerToast } from '@/utils/serverError';
import useAuth from '@/contexts/useAuth';
import { RootState, useDispatch, useSelector } from '@/redux/store';
import {
  deleteOrganizationLocation,
  getOrganizationLocations,
} from '@/redux/actions/oragnizationActions/organization';
import _map from 'lodash/map';
import _size from 'lodash/size';
import ActionButton from '@/components/Table/actionButton';
import { setPageRoute } from '@common/helpers/defaults';
import { ORG_ROUTE } from '@/utils/routeConstant';
import DeleteConfirmationModal from '@/components/Modal/DeleteConfirmation';
import PageContainer from '@/components/Container/pageContainer';
import EmptyTable from '@/components/Table/EmptyTable';
import { DeleteSvg, EditSvg } from '@/images/module';
import useLangTranslation from '@/contexts/useLangTranslation';
import { locationColumns } from '@/utils/tableColumns';
import _isEmpty from 'lodash/isEmpty';
import WithRole from '@/utils/withRole';
import { setOrgLocationsList } from '@/redux/slices/organizationSlices/organizationSlice';
import { useApiQueries } from '@/api';
import { modulesAccess } from '@/utils/allowRoles';

const Locations = () => {
  const { deleteQuery, getPaginationQuery } = useApiQueries();
  useLangTranslation({
    menu: ['OrgAdmin'],
    sub_menu: {
      OrgAdmin: ['Menu', 'Location'],
    },
  });
  const { user } = useAuth();
  const router = useRouter();
  const [editId, setEditId] = useState<number | null>(null);
  const [openAddLocation, setOpenAddLocation] = useState(false);
  const [recordId, setRecordId] = useState<any>(null);
  const [openDeleteModal, setOpenDeleteModal] = useState(false);
  const [deleteLoading, setDeleteLoading] = useState(false);
  const serverErrorToast = useServerToast();
  const successToast = useErrorToast('success');
  const [sortingData] = useState({
    order: 'ASC',
    order_by: '',
  });
  const [loading, setLoading] = useState(false);
  const dispatch = useDispatch();
  const {
    orgLocations: { list, paginate, filters, sorting, refetch },
  } = useSelector((state: RootState) => state.organization);

  const searchParams = useSearchParams();
  const paramsPage: any = searchParams.get('page');
  const currentPage = paramsPage === NULL ? 1 : parseInt(paramsPage);
  const paramsLimit: any = searchParams.get('limit');
  const currentLimit = paramsLimit === NULL ? LIMIT : parseInt(paramsLimit);

  useEffect(() => {
    const checkFilters = paginate?.page !== currentPage;

    if (_size(list) !== 0 && !checkFilters && !refetch) return;
    refresh(currentPage, sortingData, currentLimit);
  }, [refetch]);

  const refresh = async (
    page: number,
    sorting: any = sortingData,
    limit: number = LIMIT
  ) => {
    const payload = {
      page,
      limit,
      company_id: user?.org_id,
      ...sorting,
    };
    setLoading(true);
    const res = await getOrganizationLocations(getPaginationQuery, payload);
    if (res?.success === 1) {
      dispatch(
        setOrgLocationsList({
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
        setOrgLocationsList({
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
    refresh(page, sortingData, limit);
    let route: any = setPageRoute(
      ORG_ROUTE.LOCATION,
      paginate.page,
      paginate.limit,
      page,
      limit
    );
    router.push(route);
  };

  const deleteRecord = async () => {
    setDeleteLoading(true);
    const res = await deleteOrganizationLocation(deleteQuery, {
      id: recordId,
      company_id: user?.org_id,
    });

    if (res?.success === 1) {
      refresh(1);
      setDeleteLoading(false);
      successToast(res?.message);
      router.replace(ORG_ROUTE.LOCATION);
    } else {
      setDeleteLoading(false);
      serverErrorToast(res);
    }
    setOpenDeleteModal(!openDeleteModal);
  };

  return (
    <Fragment>
      <DeleteConfirmationModal
        openModal={openDeleteModal}
        content={'Are you sure that you want to delete this location?'}
        loading={deleteLoading}
        toggle={() => setOpenDeleteModal(!openDeleteModal)}
        deleteRecord={deleteRecord}
      />
      <PageContainer
        moduleTitle='Organization'
        pageTitle='Locations'
        action={
          <ButtonStyled
            onClick={() => {
              setOpenAddLocation(!openAddLocation);
              setEditId(null);
            }}
            width={'auto'}
            text='Add Location'
          />
        }
      >
        <CustomTable
          col={locationColumns}
          page={paginate?.page}
          limit={paginate.limit}
          handlePageChange={handlePageChange}
          totalRecords={paginate?.total}
          totalPages={paginate?.pages}
          pagination={true}
        >
          {loading ? (
            <TableRowsLoader
              columnNum={_size(locationColumns)}
              rowsNum={LIMIT}
            />
          ) : _isEmpty(list) ? (
            <EmptyTable colNum={_size(locationColumns)} />
          ) : (
            _map(list, (row: any, index: number) => (
              <TableRow key={index}>
                <TableCell scope='row'>{row.id}</TableCell>
                <TableCell
                  sx={{
                    wordBreak: 'break-word',
                  }}
                >
                  {row?.location_name}
                </TableCell>
                <TableCell>{row?.code}</TableCell>
                <TableCell width={'200px'}>
                  <Stack direction={'row'}>
                    {!row?.is_default && (
                      <ActionButton
                        icon={<DeleteSvg />}
                        title='Delete'
                        onClick={() => {
                          setRecordId(row?.id);
                          setOpenDeleteModal(!openDeleteModal);
                        }}
                      />
                    )}

                    <ActionButton
                      icon={<EditSvg />}
                      title='Edit'
                      onClick={() => {
                        setEditId(row?.id);
                        setOpenAddLocation(true);
                      }}
                    />
                    <ActionButton
                      icon={<ViewUsers />}
                      title='view users'
                      link={`${ORG_ROUTE.USER_LOCATION}/${row?.id}`}
                    />
                  </Stack>
                </TableCell>
              </TableRow>
            ))
          )}
        </CustomTable>
      </PageContainer>

      {openAddLocation && (
        <AddLocation
          title={'New Location Information'}
          editId={editId}
          open={openAddLocation}
          close={() => {
            setOpenAddLocation(!openAddLocation);
            setEditId(null);
          }}
        />
      )}
    </Fragment>
  );
};

export default WithRole(Locations, modulesAccess.organization);
