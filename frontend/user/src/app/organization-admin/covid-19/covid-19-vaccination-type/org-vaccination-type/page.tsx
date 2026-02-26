'use client';

import CustomTable from '@/components/Table';
import EmptyTable from '@/components/Table/EmptyTable';
import TableRowsLoader from '@/components/Table/tableRowsLoader';
import useAuth from '@/contexts/useAuth';
import { setPageRoute } from '@common/helpers/defaults';
import { LIMIT, NULL, SCREEN_SOLUTION } from '@common/constants/defaults';
import { ORG_ROUTE } from '@/utils/routeConstant';
import { useErrorToast, useServerToast } from '@/utils/serverError';
import Stack from '@mui/material/Stack';
import TableCell from '@mui/material/TableCell';
import TableRow from '@mui/material/TableRow';
import { useRouter, useSearchParams } from 'next/navigation';
import { Fragment, useEffect, useState } from 'react';
import _map from 'lodash/map';
import _size from 'lodash/size';
import _filter from 'lodash/filter';
import { covidOrgVaccinationTypeColumns } from '@/utils/tableColumns';
import ConfirmationModal from '@/components/Modal/ConfirmtionModal';
import DeleteConfirmationModal from '@/components/Modal/DeleteConfirmation';
import AddVaccinationType from './components/AddVaccinationType';
import { DeleteSvg, EditSvg } from '@/images/module';
import ActionButton from '@/components/Table/actionButton';
import CustomizedSwitch from '@/components/Switch/Switch';
import useMediaQuery from '@mui/material/useMediaQuery';
import Button from '@/components/Button';
import {
  addUpdateCovidVaccination,
  covidVaccinationDelete,
  covidVaccinationPaginate,
} from '@/redux/actions/oragnizationActions/covid';
import WithRole from '@/utils/withRole';
import { useApiQueries } from '@/api';
import { modulesAccess } from '@/utils/allowRoles';

const OrgQuickLinks = () => {
  const { addUpdateQuery, deleteQuery, getPaginationQuery } = useApiQueries();
  const router = useRouter();
  const { user } = useAuth();

  const searchParams = useSearchParams();
  const paramsPage: any = searchParams.get('page');
  const currentPage = paramsPage === NULL ? 1 : parseInt(paramsPage);
  const paramsLimit: any = searchParams.get('limit');
  const currentLimit = paramsLimit === NULL ? LIMIT : parseInt(paramsLimit);

  const [paginate, setPaginate] = useState<any>({
    total: 0,
    pages: 0,
    page: 1,
    limit: LIMIT,
  });
  const [loading, setLoading] = useState(false);
  const [paginateData, setPaginateData] = useState<any>([]);

  const [openDeleteModal, setOpenDeleteModal] = useState(false);
  const [updateLoading, setUpdateLoading] = useState(false);
  const [updateStatusModal, setOpenUpdateStatusModal] = useState(false);
  const [status, setStatus] = useState<any>(null);
  const [editId, setEditId] = useState<any>(null);
  const [addModal, setAddModal] = useState(false);

  const serverErrorToast = useServerToast();
  const successToast = useErrorToast('success');

  useEffect(() => {
    refreshData(currentPage, currentLimit);
  }, [currentPage, currentLimit]);

  const handlePageChange = (page: number, limit: any) => {
    let route: any = setPageRoute(
      ORG_ROUTE.COVID_19_VT_ORG,
      paginate.page,
      paginate.limit,
      page,
      limit
    );
    router.push(route);
    setPaginate({ ...paginate, page, limit });
  };

  const refreshData = async (page: any, limit: any = paginate.limit) => {
    const payload = {
      org_id: user.org_id,
      page,
      limit,
    };
    setLoading(true);
    const res = await covidVaccinationPaginate(getPaginationQuery, payload);
    if (res?.success === 1) {
      setPaginateData(res?.data?.list);
      setPaginate({
        ...paginate,
        total: res?.data?.total,
        pages: res?.data?.pages,
        page: res?.data?.page,
        limit: res?.data?.limit,
      });
    } else {
      setPaginateData(NULL);
      serverErrorToast(res);
    }
    setLoading(false);
  };

  const handleStatusUpdate = async () => {
    setUpdateLoading(true);

    const payload = {
      id: editId,
      org_id: user.org_id,
      status,
    };

    const res = await addUpdateCovidVaccination(
      addUpdateQuery,
      payload,
      editId
    );
    if (res?.success === 1) {
      successToast(res?.message);
      handleClose();
      refreshData(currentPage, currentLimit);
    } else {
      serverErrorToast(res);
    }
    setUpdateLoading(false);
  };

  const handleDelete = async () => {
    setUpdateLoading(true);

    const payload = {
      id: editId,
    };

    const res = await covidVaccinationDelete(deleteQuery, payload);
    if (res?.success === 1) {
      successToast(res?.message);
      handleClose();
      refreshData(currentPage, currentLimit);
    } else {
      serverErrorToast(res);
    }
    setUpdateLoading(false);
  };

  const handleClose = () => {
    setOpenDeleteModal(false);
    setOpenUpdateStatusModal(false);
    setEditId(NULL);
    setStatus(NULL);
    setAddModal(false);
  };

  return (
    <Fragment>
      {updateStatusModal && (
        <ConfirmationModal
          openModal={updateStatusModal}
          title='Change Status Confirmation'
          loading={updateLoading}
          toggle={handleClose}
          description='Are you sure that you want to change status?'
          action={handleStatusUpdate}
        />
      )}
      {openDeleteModal && (
        <DeleteConfirmationModal
          openModal={openDeleteModal}
          content='Are you sure that you want to delete this vaccination type'
          loading={updateLoading}
          toggle={handleClose}
          deleteRecord={handleDelete}
        />
      )}
      {addModal && (
        <AddVaccinationType
          title={
            editId
              ? 'Edit COVID-19 Vaccination Type'
              : 'Add COVID-19 Vaccination Type'
          }
          open={addModal}
          editId={editId}
          close={handleClose}
          refreshData={refreshData}
        />
      )}
      <Stack
        direction={{ xs: 'column', md: 'row' }}
        justifyContent={'end'}
        gap={'16px'}
      >
        <Button
          onClick={() => {
            setAddModal(true);
          }}
          minwidth={
            useMediaQuery(SCREEN_SOLUTION.MOBILE) ? '100%' : 'fit-content'
          }
          text='Add Vaccination Type'
        />
      </Stack>
      <CustomTable
        col={covidOrgVaccinationTypeColumns}
        handlePageChange={handlePageChange}
        limit={paginate.limit}
        page={paginate?.page}
        totalRecords={paginate?.total}
        totalPages={paginate?.pages}
        pagination={true}
      >
        {loading ? (
          <TableRowsLoader
            columnNum={_size(covidOrgVaccinationTypeColumns)}
            rowsNum={LIMIT}
          />
        ) : _size(paginateData) === 0 ? (
          <EmptyTable colNum={_size(covidOrgVaccinationTypeColumns)} />
        ) : (
          _map(paginateData, (row, index) => (
            <TableRow key={row.id}>
              <TableCell>{row.title}</TableCell>
              <TableCell>
                <CustomizedSwitch
                  defaultChecked={row?.status === 1 ? true : false}
                  onChange={() => {
                    setEditId(row.id);
                    setStatus(row.status === 1 ? 0 : 1);
                    setOpenUpdateStatusModal(!updateStatusModal);
                  }}
                />
              </TableCell>
              <TableCell width={'200px'}>
                <Stack direction={'row'}>
                  <ActionButton
                    icon={<EditSvg />}
                    title='Edit'
                    onClick={() => {
                      setEditId(row.id);
                      setAddModal(true);
                    }}
                  />
                  <ActionButton
                    icon={<DeleteSvg />}
                    title='Delete'
                    onClick={() => {
                      setEditId(row.id);
                      setOpenDeleteModal(!openDeleteModal);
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

export default WithRole(OrgQuickLinks, modulesAccess.covid);
