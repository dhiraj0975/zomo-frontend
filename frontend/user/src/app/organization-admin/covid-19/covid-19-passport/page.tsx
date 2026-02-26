'use client';

import CustomTable from '@/components/Table';
import EmptyTable from '@/components/Table/EmptyTable';
import TableRowsLoader from '@/components/Table/tableRowsLoader';
import useAuth from '@/contexts/useAuth';
import { setPageRoute } from '@common/helpers/defaults';
import {
  UNDEFINED,
  EMPTY_STRING,
  LIMIT,
  NULL,
  SCREEN_SOLUTION,
  PRIVATE_BUCKET_IMAGE_TYPE,
  EMPTY_FIELD,
} from '@common/constants/defaults';
import { ORG_ROUTE } from '@/utils/routeConstant';
import { useErrorToast, useServerToast } from '@/utils/serverError';
import ViewPrivateFile from '@/components/Modal/viewPrivateFile';
import { getDateFormat } from '@common/helpers/date';
import Stack from '@mui/material/Stack';
import TableCell from '@mui/material/TableCell';
import TableRow from '@mui/material/TableRow';
import { useRouter, useSearchParams } from 'next/navigation';
import React, { Fragment, useEffect, useState } from 'react';
import _map from 'lodash/map';
import _size from 'lodash/size';
import _filter from 'lodash/filter';
import { useTranslation } from '@/contexts/LangContext';
import { covidPassportColumns } from '@/utils/tableColumns';
import DeleteConfirmationModal from '@/components/Modal/DeleteConfirmation';
import {
  ApproveOutlineSVG,
  AttachmentSvg,
  DeclineOutlineSVG,
  DeleteSvg,
  ViewSvg,
} from '@/images/module';
import ActionButton from '@/components/Table/actionButton';
import Filter from './components/Filter';
import useMediaQuery from '@mui/material/useMediaQuery';
import Button from '@/components/Button';
import ChipStyled from '@/components/Chip';
import ConfirmationModal from '@/components/Modal/ConfirmtionModal';
import AddSettingsModal from './components/AddSettingsModal';
import {
  covidPassportDelete,
  updateCovidPassportStatus,
  userCovidPassportPaginate,
} from '@/redux/actions/oragnizationActions/covid';
import WithRole from '@/utils/withRole';
import { useApiQueries } from '@/api';
import { modulesAccess } from '@/utils/allowRoles';

const OrgQuickLinks = () => {
  const { addUpdateQuery, deleteQuery, getPaginationQuery } = useApiQueries();
  const { t } = useTranslation();
  const router = useRouter();
  const { user } = useAuth();

  const searchParams = useSearchParams();
  const paramsPage: any = searchParams.get('page');
  const currentPage = paramsPage === NULL ? 1 : parseInt(paramsPage);
  const paramsLimit: any = searchParams.get('limit');
  const currentLimit = paramsLimit === NULL ? LIMIT : parseInt(paramsLimit);
  const searchStr: any = searchParams.get('search');
  const submitted_date: any = searchParams.get('submitted_date');
  const statusStr: any = searchParams.get('status');

  const [paginate, setPaginate] = useState<any>({
    total: 0,
    pages: 0,
    page: 1,
    limit: LIMIT,
  });
  const [loading, setLoading] = useState(false);
  const [paginateData, setPaginateData] = useState<any>([]);
  const [updateLoading, setUpdateLoading] = useState(false);
  const [openDeleteModal, setOpenDeleteModal] = useState(false);
  const [updateStatusModal, setOpenUpdateStatusModal] = useState(false);
  const [status, setStatus] = useState<any>(null);
  const [editId, setEditId] = useState<any>(null);
  const [addModal, setAddModal] = useState(false);

  const [viewPrivateFile, setViewPrivateFile] = useState<boolean>(false);
  const [fileDetails, setFileDetails] = useState<object | null>(NULL);

  const serverErrorToast = useServerToast();
  const successToast = useErrorToast('success');

  useEffect(() => {
    refreshData(
      currentPage,
      { searchStr, submitted_date, statusStr },
      currentLimit
    );
  }, [currentPage, currentLimit, searchStr, submitted_date, statusStr]);

  const handlePageChange = (page: any, limit: any) => {
    let route: any = setPageRoute(
      ORG_ROUTE.COVID_19_PASSPORT,
      paginate.page,
      paginate.limit,
      page,
      limit
    );
    router.push(route);
  };

  const refreshData = async (
    page: any,
    filter: any,
    limit: any = paginate.limit
  ) => {
    const payload = {
      org_id: user.org_id,
      page,
      limit,
      search_str: filter.searchStr || UNDEFINED,
      submitted_date: filter.submitted_date || UNDEFINED,
      approval_status: filter.statusStr
        ? parseInt(filter.statusStr)
        : UNDEFINED,
    };
    setLoading(true);
    const res = await userCovidPassportPaginate(getPaginationQuery, payload);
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

  const handleDelete = async () => {
    setUpdateLoading(true);

    const payload = {
      id: editId,
    };

    const res = await covidPassportDelete(deleteQuery, payload);
    if (res?.success === 1) {
      successToast(res.message);
      handleClose();
      refreshData(
        currentPage,
        { searchStr, submitted_date, statusStr },
        currentLimit
      );
    } else {
      serverErrorToast(res);
    }
    setUpdateLoading(false);
  };

  const handleStatusUpdate = async () => {
    setUpdateLoading(true);

    const payload = {
      id: editId,
      org_id: user.org_id,
      approval_status: status,
    };

    const res = await updateCovidPassportStatus(addUpdateQuery, payload);
    if (res?.success === 1) {
      successToast(res?.message);
      handleClose();
      refreshData(
        currentPage,
        { searchStr, submitted_date, statusStr },
        currentLimit
      );
    } else {
      serverErrorToast(res);
    }
    setUpdateLoading(false);
  };

  const handleClose = () => {
    setOpenDeleteModal(false);
    setEditId(NULL);
    setAddModal(false);
    setOpenUpdateStatusModal(false);
    setStatus(NULL);
  };

  const handleFilterSubmit = (values: any) => {
    if (
      values?.searchValue ||
      values?.submitted_date ||
      values?.searchStatus?.id ||
      values?.searchStatus?.id === 0
    ) {
      router.replace(
        `${ORG_ROUTE.COVID_19_PASSPORT}${`?search=${encodeURIComponent(
          values.searchValue
        )}&submitted_date=${getDateFormat(
          values.submitted_date,
          'YYYY-MM-DD'
        )}&status=${
          values.searchStatus ? values.searchStatus?.['id'] : EMPTY_STRING
        }`}`
      );
    } else {
      router.replace(ORG_ROUTE.COVID_19_PASSPORT);
    }
  };

  const handleFilterReset = () => {
    router.replace(ORG_ROUTE.COVID_19_PASSPORT);
  };

  return (
    <Fragment>
      <ViewPrivateFile
        openModal={viewPrivateFile}
        toggle={() => setViewPrivateFile(!viewPrivateFile)}
        fileDetails={fileDetails}
        setFileDetails={setFileDetails}
      />
      {updateStatusModal && (
        <ConfirmationModal
          openModal={updateStatusModal}
          title={
            status === 1 ? 'Approval Confirmation' : 'Decline Confirmation'
          }
          loading={updateLoading}
          toggle={handleClose}
          description={
            status === 1
              ? 'Are you sure that you want to Approve this Form?'
              : 'Are you sure that you want to Decline this Form?'
          }
          action={handleStatusUpdate}
        />
      )}
      {openDeleteModal && (
        <DeleteConfirmationModal
          openModal={openDeleteModal}
          content='Are you sure that you want to delete this Form?'
          loading={updateLoading}
          toggle={handleClose}
          deleteRecord={handleDelete}
        />
      )}
      {addModal && (
        <AddSettingsModal
          title={'Covid Passport Settings'}
          open={addModal}
          close={handleClose}
          refreshData={() =>
            refreshData(
              currentPage,
              { searchStr, submitted_date, statusStr },
              currentLimit
            )
          }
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
        />
        <Button
          onClick={() => {
            setAddModal(true);
          }}
          minwidth={
            useMediaQuery(SCREEN_SOLUTION.MOBILE) ? '100%' : 'fit-content'
          }
          text='Settings'
        />
      </Stack>
      <CustomTable
        col={covidPassportColumns}
        handlePageChange={handlePageChange}
        limit={paginate.limit}
        page={paginate?.page}
        totalRecords={paginate?.total}
        totalPages={paginate?.pages}
        pagination={true}
      >
        {loading ? (
          <TableRowsLoader
            columnNum={_size(covidPassportColumns)}
            rowsNum={LIMIT}
          />
        ) : _size(paginateData) === 0 ? (
          <EmptyTable colNum={_size(covidPassportColumns)} />
        ) : (
          _map(paginateData, (row, index) => (
            <TableRow key={row.id}>
              <TableCell>{row.id}</TableCell>
              <TableCell>{row?.title}</TableCell>
              <TableCell>{row?.user?.name}</TableCell>
              <TableCell>{row?.user?.code}</TableCell>
              <TableCell>{row?.created}</TableCell>
              <TableCell>
                <ChipStyled
                  label={
                    row?.approval_status === 1
                      ? t('Approved')
                      : row?.approval_status === 2
                      ? t('Declined')
                      : t('Pending')
                  }
                  className={
                    row.approval_status === 2 ? 'not-approved' : EMPTY_STRING
                  }
                />
              </TableCell>
              <TableCell align='center' width='8px'>
                {row?.attachment !== 'null' &&
                row?.attachment !== ' ' &&
                row?.attachment !== EMPTY_STRING ? (
                  <ActionButton
                    icon={<AttachmentSvg />}
                    title={row?.createForm?.title}
                    mr='0'
                    onClick={() => {
                      setFileDetails({
                        type: PRIVATE_BUCKET_IMAGE_TYPE.COVID_PASSPORT,
                        fileUrl: row?.attachment,
                        title: row?.user?.name,
                      });
                      setViewPrivateFile(!viewPrivateFile);
                    }}
                  />
                ) : (
                  EMPTY_FIELD
                )}
              </TableCell>
              <TableCell>
                <Stack direction={'row'}>
                  <ActionButton
                    icon={<ApproveOutlineSVG />}
                    title='Approve'
                    onClick={() => {
                      setEditId(row.id);
                      setOpenUpdateStatusModal(!updateStatusModal);
                      setStatus(1);
                    }}
                  />
                  <ActionButton
                    icon={<DeclineOutlineSVG />}
                    title='Decline'
                    onClick={() => {
                      setEditId(row.id);
                      setOpenUpdateStatusModal(!updateStatusModal);
                      setStatus(2);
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
                  <ActionButton
                    icon={<ViewSvg />}
                    title='View'
                    link={`${ORG_ROUTE.COVID_19_PASSPORT}/view/${row.id}`}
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
