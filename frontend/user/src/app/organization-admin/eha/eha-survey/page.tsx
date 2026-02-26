'use client';

import Stack from '@mui/material/Stack';
import TableCell from '@mui/material/TableCell';
import TableRow from '@mui/material/TableRow';
import React, { Fragment, useEffect } from 'react';
import Button from '@/components/Button';
import { ORG_ROUTE } from '@/utils/routeConstant';
import useMediaQuery from '@mui/material/useMediaQuery';
import { useRouter, useSearchParams } from 'next/navigation';
import {
  EMPTY_FIELD,
  LIMIT,
  NULL,
  SCREEN_SOLUTION,
} from '@common/constants/defaults';
import { useState } from 'react';
import useLangTranslation from '@/contexts/useLangTranslation';
import useAuth from '@/contexts/useAuth';
import { useErrorToast, useServerToast } from '@/utils/serverError';
import DeleteConfirmationModal from '@/components/Modal/DeleteConfirmation';
import ConfirmationModal from '@/components/Modal/ConfirmtionModal';
import TableRowsLoader from '@/components/Table/tableRowsLoader';
import EmptyTable from '@/components/Table/EmptyTable';
import CustomizedSwitch from '@/components/Switch/Switch';
import {
  DeleteSvg,
  EditSvg,
  QuestionListSVG,
  QuestionMarkSVG,
} from '@/images/module';
import { setPageRoute } from '@common/helpers/defaults';
import _size from 'lodash/size';
import _map from 'lodash/map';
import ActionButton from '@/components/Table/actionButton';
import Filter from '@/components/Filter';
import {
  ehaSurveyResultsOrderColumns,
  ehaSurveyTabColumns,
} from '@/utils/tableColumns';
import PageContainer from '@/components/Container/pageContainer';
import AddSurveyTabModal from './components/AddSurveyTabModal';
import {
  addUpdateEhaSurveyTab,
  deleteEhaSurveyTab,
  ehaSurveyTabPaginate,
  ehaSurveyTabReorder,
} from '@/redux/actions/oragnizationActions/eha';
import WithRole from '@/utils/withRole';
import ReOrderListModal from '@/components/ReOrderListModal';
import CustomTable from '@/components/Table';
import { useApiQueries } from '@/api';
import { modulesAccess } from '@/utils/allowRoles';

const EhaSurveyTab = () => {
  const { addUpdateQuery, deleteQuery, getPaginationQuery } = useApiQueries();
  useLangTranslation({
    menu: ['OrgAdmin'],
    sub_menu: {
      OrgAdmin: ['Menu', 'Eha'],
    },
  });
  const router = useRouter();
  const { user } = useAuth();
  const isMobile = useMediaQuery(SCREEN_SOLUTION.MOBILE);
  const searchParams = useSearchParams();
  const paramsPage: any = searchParams.get('page');
  const currentPage = paramsPage === NULL ? 1 : parseInt(paramsPage);
  const paramsLimit: any = searchParams.get('limit');
  const currentLimit = paramsLimit === NULL ? LIMIT : parseInt(paramsLimit);
  const searchStr: any = searchParams.get('search');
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
  const [addModal, setAddModal] = useState(false);
  const [openReorderModal, setOpenReorderModal] = useState(false);

  const [paginateData, setPaginateData] = useState<any>();
  const serverErrorToast = useServerToast();
  const successToast = useErrorToast('success');

  useEffect(() => {
    refreshData(currentPage, searchStr, currentLimit);
  }, [searchStr, currentPage, currentLimit]);

  const handlePageChange = (page: number, limit: any) => {
    let route: any = setPageRoute(
      ORG_ROUTE.EHA_SURVEY,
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
    search: any,
    limit: any = paginate.limit
  ) => {
    const payload = {
      organization_id: user.org_id,
      page,
      limit,
      search_str: search || '',
      order_by: 'healthassessment.sort_order',
      order: 'ASC',
    };
    setLoading(true);
    const res = await ehaSurveyTabPaginate(getPaginationQuery, payload);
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

  const handleFilterSubmit = (values: any) => {
    router.replace(
      `${ORG_ROUTE.EHA_SURVEY}?search=${
        encodeURIComponent(values.searchValue) || ''
      }`
    );
  };

  const handleFilterReset = () => {
    router.replace(ORG_ROUTE.EHA_SURVEY);
  };

  const handleDelete = async () => {
    setUpdateLoading(true);

    const payload = {
      id: editId,
    };

    const res = await deleteEhaSurveyTab(deleteQuery, payload);
    if (res?.success === 1) {
      successToast(res?.message);
      handleClose();
      refreshData(currentPage, searchStr, currentLimit);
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

    const res = await addUpdateEhaSurveyTab(addUpdateQuery, payload, editId);
    if (res?.success === 1) {
      successToast(res?.message);
      handleClose();
      refreshData(currentPage, searchStr, currentLimit);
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
    <PageContainer
      moduleTitle='EHA'
      pageTitle='Emotional Well-Being Survey Tabs'
      plugin='Hra'
    >
      {addModal && (
        <AddSurveyTabModal
          title={editId ? 'Edit Tab' : 'Add Tab'}
          open={addModal}
          editId={editId}
          close={handleClose}
          refreshData={refreshData}
        />
      )}
      {openDeleteModal && (
        <DeleteConfirmationModal
          openModal={openDeleteModal}
          content='Are you sure that you want to delete this Tab?'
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
      {openReorderModal && (
        <ReOrderListModal
          open={openReorderModal}
          modalTitle={'Change Emotional Well-Being Survey Tabs Order'}
          close={() => {
            setOpenReorderModal(false);
            refreshData(currentPage, searchStr, currentLimit);
          }}
          listApi={() =>
            ehaSurveyTabPaginate(getPaginationQuery, {
              organization_id: user.org_id,
              page: 1,
              limit: 100,
              order_by: 'healthassessment.sort_order',
              order: 'ASC',
            })
          }
          reOrderApi={(data: any) =>
            ehaSurveyTabReorder(addUpdateQuery, {
              order: _map(data, 'id'),
            })
          }
          tableColumns={ehaSurveyResultsOrderColumns}
          tableBody={(row: any) => (
            <Fragment>
              <TableCell>{row?.sort_order || EMPTY_FIELD}</TableCell>
              <TableCell>{row?.title || EMPTY_FIELD}</TableCell>
            </Fragment>
          )}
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
        <Stack
          direction={{ xs: 'column', md: 'row' }}
          gap={2}
          justifyContent={'end'}
        >
          <Button
            onClick={() => {
              setOpenReorderModal(true);
            }}
            minwidth={isMobile ? '100%' : 'fit-content'}
            text='Change Order'
          />
          <Button
            onClick={() => {
              setAddModal(true);
            }}
            minwidth={isMobile ? '100%' : 'fit-content'}
            text='Add Tab'
          />
        </Stack>
      </Stack>
      <CustomTable
        col={ehaSurveyTabColumns}
        handlePageChange={handlePageChange}
        limit={paginate.limit}
        page={paginate?.page}
        totalRecords={paginate?.total}
        totalPages={paginate?.pages}
        pagination={true}
      >
        {loading ? (
          <TableRowsLoader
            columnNum={_size(ehaSurveyTabColumns)}
            rowsNum={LIMIT}
          />
        ) : _size(paginateData) === 0 ? (
          <EmptyTable colNum={_size(ehaSurveyTabColumns)} />
        ) : (
          _map(paginateData, (row, index: number) => (
            <TableRow key={index}>
              <TableCell>{row.sort_order}</TableCell>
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
                    title='Delete tab'
                    onClick={() => {
                      setEditId(row.id);
                      setOpenDeleteModal(!openDeleteModal);
                    }}
                  />
                  <ActionButton
                    icon={<EditSvg />}
                    title='Edit tab'
                    onClick={() => {
                      setEditId(row.id);
                      setAddModal(true);
                    }}
                  />
                  <ActionButton
                    icon={<QuestionListSVG />}
                    title='Questions List'
                    onClick={() => {
                      router.push(
                        `${ORG_ROUTE.EHA_SURVEY}/${row.id}/questions`
                      );
                    }}
                  />
                  <ActionButton
                    icon={<QuestionMarkSVG />}
                    title='Add Question'
                    onClick={() => {
                      router.push(
                        `${ORG_ROUTE.EHA_SURVEY}/${row.id}/add-question`
                      );
                    }}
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

export default WithRole(EhaSurveyTab, modulesAccess.eha, 'Hra');
