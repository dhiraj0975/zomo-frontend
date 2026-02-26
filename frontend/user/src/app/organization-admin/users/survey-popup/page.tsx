'use client';

import React, { useEffect, useState } from 'react';
import { useRouter, useSearchParams } from 'next/navigation';
import Button from '@/components/Button';
import PageContainer from '@/components/Container/pageContainer';
import { ORG_ROUTE } from '@/utils/routeConstant';
import SurveyFilters from './components/SurveyFilters';
import { LIMIT, NULL } from '@common/constants/defaults';
import useLangTranslation from '@/contexts/useLangTranslation';
import useAuth from '@/contexts/useAuth';
import _find from 'lodash/find';
import {
  addUpdateSurveyPopup,
  deleteSurveyPopup,
  surveyPopupPaginate,
} from '@/redux/actions/oragnizationActions/users';
import CustomTable from '@/components/Table';
import ActionButton from '@/components/Table/actionButton';
import TableRowsLoader from '@/components/Table/tableRowsLoader';
import _size from 'lodash/size';
import _map from 'lodash/map';
import Stack from '@mui/material/Stack';
import TableCell from '@mui/material/TableCell';
import TableRow from '@mui/material/TableRow';
import CustomizedSwitch from '@/components/Switch/Switch';
import { DeleteSvg, EditSvg, ManageQuestionSVG } from '@/images/module';
import DeleteConfirmationModal from '@/components/Modal/DeleteConfirmation';
import { useErrorToast, useServerToast } from '@/utils/serverError';
import { setPageRoute } from '@common/helpers/defaults';
import EmptyTable from '@/components/Table/EmptyTable';
import ConfirmationModal from '@/components/Modal/ConfirmtionModal';
import WithRole from '@/utils/withRole';
import { useApiQueries } from '@/api';
import { modulesAccess } from '@/utils/allowRoles';
import { useDispatch } from '@/redux/store';
import { setTableFilter } from '@/redux/slices/commonSlice';

const Survey_Popup = () => {
  const { addUpdateQuery, deleteQuery, getPaginationQuery } = useApiQueries();
  const dispatch = useDispatch();
  useLangTranslation({
    menu: ['OrgAdmin'],
    sub_menu: {
      OrgAdmin: ['Menu', 'User'],
    },
  });
  const router = useRouter();
  const { user } = useAuth();
  const searchParams = useSearchParams();
  const paramsPage: any = searchParams.get('page');
  const currentPage = paramsPage === NULL ? 1 : parseInt(paramsPage);
  const paramsLimit: any = searchParams.get('limit');
  const currentLimit = paramsLimit === NULL ? LIMIT : parseInt(paramsLimit);
  const searchStr: any = searchParams.get('search');
  const searchBy: any = searchParams.get('search_by');
  const [paginate, setPaginate] = useState<any>({
    total: 0,
    pages: 0,
    page: 1,
    limit: LIMIT,
  });
  const [loading, setLoading] = useState(false);
  const [updateLoading, setUpdateLoading] = useState(false);
  const [openDeleteModal, setOpenDeleteModal] = useState(false);
  const [updateStatusModal, setOpenUpdateStatusModal] = useState(false);
  const [status, setStatus] = useState<any>(null);
  const [editId, setEditId] = useState<any>(null);
  const surveyListCol = ['Popup Title', 'Status', 'Actions'];
  const [surveyData, setSurveyData] = useState<any>([]);
  const serverErrorToast = useServerToast();
  const successToast = useErrorToast('success');

  useEffect(() => {
    refreshData(
      currentPage,
      {
        searchBy,
        searchStr,
      },
      currentLimit
    );
  }, [searchStr, searchBy, currentPage, currentLimit]);

  useEffect(() => {
    dispatch(setTableFilter({ surveyPopup: `?${searchParams.toString()}` }));
  }, [searchParams]);

  const handlePageChange = (page: number, limit: any) => {
    let route: any = setPageRoute(
      ORG_ROUTE.SURVEY_POPUP,
      paginate.page,
      paginate.limit,
      page,
      limit
    );
    router.push(route);
    setPaginate({ ...paginate, page, limit });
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
      search_str: filter.searchStr || '',
      status: filter.searchBy ? parseInt(filter.searchBy) : '',
      order_by: 'created',
    };
    setLoading(true);
    const res = await surveyPopupPaginate(getPaginationQuery, payload);
    if (res?.success === 1) {
      setSurveyData(res?.data?.list);
      setPaginate({
        ...paginate,
        total: res?.data?.total,
        pages: res?.data?.pages,
        page: res?.data?.page,
        limit: res?.data?.limit,
      });
    } else {
      setSurveyData(NULL);
      serverErrorToast(res);
    }
    setLoading(false);
  };

  const handleFilterSubmit = (values: any) => {
    router.replace(
      `${ORG_ROUTE.SURVEY_POPUP}${`?search_by=${
        values.searchBy ? values.searchBy?.['id'] : ''
      }&search=${encodeURIComponent(values.searchValue) || ''}`}`
    );
  };

  const handleFilterReset = () => {
    router.replace(ORG_ROUTE.SURVEY_POPUP);
  };

  const handleDelete = async () => {
    setUpdateLoading(true);

    const payload = {
      id: editId,
    };

    const res = await deleteSurveyPopup(deleteQuery, payload);
    if (res?.success === 1) {
      successToast(res?.message);
      handleClose();
      refreshData(currentPage, { searchStr, searchBy }, currentLimit);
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
      status,
    };

    const res = await addUpdateSurveyPopup(addUpdateQuery, payload, editId);
    if (res?.success === 1) {
      successToast(res?.message);
      handleClose();
      refreshData(currentPage, { searchStr, searchBy }, currentLimit);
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
  };

  return (
    <PageContainer moduleTitle='Users' pageTitle='Survey Popup'>
      <Stack
        direction={{ xs: 'column', md: 'row' }}
        justifyContent={'space-between'}
        gap={'16px'}
      >
        <SurveyFilters
          handleSubmit={handleFilterSubmit}
          handleReset={handleFilterReset}
        />
        <Button
          onClick={() => {
            router.push(ORG_ROUTE.ADD_SURVEY_POPUP);
          }}
          minwidth={'fit-content'}
          text='Add Popup'
        />
      </Stack>
      {openDeleteModal && (
        <DeleteConfirmationModal
          openModal={openDeleteModal}
          content={'Are you sure that you want to delete this survey popup?'}
          loading={updateLoading}
          toggle={handleClose}
          deleteRecord={handleDelete}
        />
      )}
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
      <CustomTable
        col={surveyListCol}
        handlePageChange={handlePageChange}
        limit={paginate.limit}
        page={paginate?.page}
        totalRecords={paginate?.total}
        totalPages={paginate?.pages}
        pagination={true}
      >
        {loading ? (
          <TableRowsLoader columnNum={_size(surveyListCol)} rowsNum={LIMIT} />
        ) : _size(surveyData) === 0 ? (
          <EmptyTable colNum={_size(surveyListCol)} />
        ) : (
          _map(surveyData, (row, index) => (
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
                    link={`${ORG_ROUTE.ADD_SURVEY_POPUP}/${row.id}`}
                  />
                  <ActionButton
                    icon={<ManageQuestionSVG />}
                    title='Manage Questions'
                    link={`${ORG_ROUTE.SURVEY_POPUP}/${row.id}/manage-questions`}
                  />
                </Stack>
              </TableCell>
            </TableRow>
          ))
        )}
      </CustomTable>
    </PageContainer>
  );
};

export default WithRole(Survey_Popup, modulesAccess.users.surveyPopup);
