'use client';

// library
import { Fragment, useEffect, useState } from 'react';
import Stack from '@mui/material/Stack';
import TableCell from '@mui/material/TableCell';
import TableRow from '@mui/material/TableRow';
import _map from 'lodash/map';
import _size from 'lodash/size';
import { useRouter, useSearchParams } from 'next/navigation';
import _find from 'lodash/find';

// utils
import {
  EMPTY_FIELD,
  LIMIT,
  NULL,
  SCREEN_SOLUTION,
  UNDEFINED,
} from '@common/constants/defaults';
import ROLE from '@common/constants/roles';
import { ORG_ROUTE } from '@/utils/routeConstant';
import { setPageRoute } from '@common/helpers/defaults';
import { useErrorToast, useServerToast } from '@/utils/serverError';

// contexts
import useMediaQuery from '@mui/material/useMediaQuery';
import useAuth from '@/contexts/useAuth';

// components
import Button from '@/components/Button';
import CustomTable from '@/components/Table';
import TableRowsLoader from '@/components/Table/tableRowsLoader';
import ActionButton from '@/components/Table/actionButton';
import {
  DeleteSvg,
  EditSvg,
  ApprovedstatusSvg,
  NotApprovedstatusSvg,
} from '@/images/module';
import DeleteConfirmationModal from '@/components/Modal/DeleteConfirmation';
import EmptyTable from '@/components/Table/EmptyTable';

// api
import {
  deleteActivityForm,
  getActivityFormData,
} from '@/redux/actions/oragnizationActions/forms';
import FormFilter from '../../components/FormFilter';
import { activityFormColumns } from '@/utils/tableColumns';
import WithRole from '@/utils/withRole';
import GlobalCell from '@/components/Table/globalCell';
import { useApiQueries } from '@/api';
import { modulesAccess } from '@/utils/allowRoles';

const Reim_Form = () => {
  const { deleteQuery, getPaginationQuery } = useApiQueries();
  const { user } = useAuth();
  const isMobile = useMediaQuery(SCREEN_SOLUTION.MOBILE);
  const searchParams = useSearchParams();
  const paramsPage: any = searchParams.get('page');
  const currentPage = paramsPage === NULL ? 1 : parseInt(paramsPage);
  const paramsLimit: any = searchParams.get('limit');
  const currentLimit = paramsLimit === NULL ? LIMIT : parseInt(paramsLimit);
  const searchStr: any = searchParams.get('search');
  const searchBy: any = searchParams.get('search_by');
  const status: any = searchParams.get('status');
  const [loading, setLoading] = useState(false);
  const [paginate, setPaginate] = useState({
    page: currentPage,
    limit: LIMIT,
    total: 0,
    pages: 0,
  });
  const [activityFormList, setActivityFormList] = useState<any>([]);
  const [openDeleteModal, setOpenDeleteModal] = useState(false);
  const [recordId, setRecordId] = useState(NULL);
  const [deleteLoading, setDeleteLoading] = useState(false);
  const router = useRouter();
  const serverErrorToast = useServerToast();
  const successToast = useErrorToast('success');

  const handlePageChange = (page: any, limit: any) => {
    let route: any = setPageRoute(
      ORG_ROUTE.REIMBURSEMENTS_ACTIVITY_FORMS,
      paginate.page,
      paginate.limit,
      page,
      limit
    );
    router.push(route);
    refreshData(page, { searchStr, searchBy, status }, limit);
  };

  const refreshData = async (
    page: any,
    filteredData: any,
    limit: any = paginate.limit
  ) => {
    const payload = {
      org_id: user.org_id,
      page,
      limit: limit,
      search_str: filteredData?.searchStr || '',
      filter_by: filteredData?.searchBy || '',
      status:
        filteredData?.status && filteredData?.status != 2
          ? parseInt(filteredData?.status)
          : UNDEFINED,
      order: 'ASC',
      order_by: 'added_date',
    };
    setLoading(true);
    const res = await getActivityFormData(getPaginationQuery, payload, true);
    if (res?.success === 1) {
      setActivityFormList(res?.data?.list);
      setPaginate({
        ...paginate,
        total: res?.data?.total,
        pages: res?.data?.pages,
        page: res?.data?.page,
        limit: res?.data?.limit,
      });
    } else {
      serverErrorToast(res);
    }
    setLoading(false);
  };

  const handleFilterSubmit = (values: any) => {
    router.replace(
      `${ORG_ROUTE.REIMBURSEMENTS_ACTIVITY_FORMS}${`?search_by=${
        values.searchBy ? values.searchBy?.['id'] : ''
      }&search=${encodeURIComponent(values.searchValue) || ''}&status=${
        values.searchStatus ? values.searchStatus?.['id'] : ''
      }`}`
    );
  };

  const handleFilterReset = () => {
    router.replace(`${ORG_ROUTE.REIMBURSEMENTS_ACTIVITY_FORMS}`);
  };

  useEffect(() => {
    refreshData(currentPage, { searchStr, searchBy, status }, currentLimit);
  }, [currentPage, currentLimit, searchBy, searchStr, status]);

  const handleDeleteActivityForms = async () => {
    setDeleteLoading(true);
    setOpenDeleteModal(!openDeleteModal);

    const res = await deleteActivityForm(
      deleteQuery,
      { id: recordId, org_id: user.org_id },
      true
    );
    if (res?.success === 1) {
      successToast(res?.message);
      refreshData(currentPage, { searchStr, searchBy, status }, currentLimit);
    } else {
      serverErrorToast(res);
    }
    setDeleteLoading(false);
  };

  return (
    <Fragment>
      <DeleteConfirmationModal
        openModal={openDeleteModal}
        content={
          'Are you sure that you want to delete this reimbursement form?'
        }
        loading={deleteLoading}
        toggle={() => setOpenDeleteModal(!openDeleteModal)}
        deleteRecord={handleDeleteActivityForms}
      />

      {/* filter section */}
      <Stack
        direction={{ xs: 'column', md: 'row' }}
        justifyContent={'space-between'}
        gap={'16px'}
      >
        <FormFilter
          handleSubmit={handleFilterSubmit}
          handleReset={handleFilterReset}
        />
        <Button
          onClick={() => {
            router.push(`${ORG_ROUTE.REIMBURSEMENTS_ACTIVITY_FORMS}/add`);
          }}
          width={isMobile ? '100%' : 'auto'}
          minwidth={'fit-content'}
          text='Create Form'
        />
      </Stack>

      {/* table */}
      <CustomTable
        col={activityFormColumns}
        handlePageChange={handlePageChange}
        limit={paginate.limit}
        page={paginate?.page}
        totalRecords={paginate?.total}
        totalPages={paginate?.pages}
        pagination={true}
      >
        {loading ? (
          <TableRowsLoader
            columnNum={_size(activityFormColumns)}
            rowsNum={LIMIT}
          />
        ) : _size(activityFormList) === 0 ? (
          <EmptyTable colNum={_size(activityFormColumns)} />
        ) : (
          _map(activityFormList, (row, index) => (
            <TableRow key={row.id}>
              <TableCell>{row.id}</TableCell>
              <TableCell>
                <GlobalCell text={row.title} condition={row.created_by !== 2} />
              </TableCell>
              <TableCell>
                {row.approval_type === 1 ? 'Auto' : 'Manual'}
              </TableCell>
              <TableCell align='center'>
                {row.activity_date === 1 ? (
                  <ApprovedstatusSvg />
                ) : (
                  <NotApprovedstatusSvg />
                )}
              </TableCell>
              <TableCell align='center'>
                {row.attachments === 1 ? (
                  <ApprovedstatusSvg />
                ) : (
                  <NotApprovedstatusSvg />
                )}
              </TableCell>
              <TableCell align='center'>
                {row.status === 1 ? (
                  <ApprovedstatusSvg />
                ) : (
                  <NotApprovedstatusSvg />
                )}
              </TableCell>
              <TableCell>
                {user.role_id !== ROLE.CHAMPION ||
                row.created_by === user.id ? (
                  <Stack direction={'row'}>
                    {row.created_by === 2 && (
                      <ActionButton
                        icon={<DeleteSvg />}
                        title='delete'
                        onClick={() => {
                          setRecordId(row.id);
                          setOpenDeleteModal(!openDeleteModal);
                        }}
                      />
                    )}
                    <ActionButton
                      icon={<EditSvg />}
                      title='Edit'
                      link={`${ORG_ROUTE.REIMBURSEMENTS_ACTIVITY_FORMS}/add/${row.id}`}
                    />
                  </Stack>
                ) : (
                  EMPTY_FIELD
                )}
              </TableCell>
            </TableRow>
          ))
        )}
      </CustomTable>
    </Fragment>
  );
};

export default WithRole(Reim_Form, modulesAccess.forms);
