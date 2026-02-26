'use client';

import Stack from '@mui/material/Stack';
import TableCell from '@mui/material/TableCell';
import TableRow from '@mui/material/TableRow';
import { Fragment, useEffect } from 'react';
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
import { DeleteSvg, EditSvg } from '@/images/module';
import { setPageRoute, getRowNumber } from '@common/helpers/defaults';
import _size from 'lodash/size';
import _map from 'lodash/map';
import ActionButton from '@/components/Table/actionButton';
import PageContainer from '@/components/Container/pageContainer';
import {
  ehaSurveyResultsColumns,
  ehaSurveyResultsOrderColumns,
} from '@/utils/tableColumns';
import {
  addUpdateEhaSurveyResult,
  deleteEhaSurveyResult,
  ehaSurveyResultPaginate,
  ehaSurveyResultReorder,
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
  const isMobile = useMediaQuery(SCREEN_SOLUTION.MOBILE);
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
  const [updateLoading, setUpdateLoading] = useState(false);
  const [openDeleteModal, setOpenDeleteModal] = useState(false);
  const [updateStatusModal, setOpenUpdateStatusModal] = useState(false);
  const [status, setStatus] = useState<any>(null);
  const [editId, setEditId] = useState<any>(null);
  const [openReorderModal, setOpenReorderModal] = useState(false);

  const [paginateData, setPaginateData] = useState<any>();
  const serverErrorToast = useServerToast();
  const successToast = useErrorToast('success');

  useEffect(() => {
    refreshData(currentPage, currentLimit);
  }, [currentPage, currentLimit]);

  const handlePageChange = (page: number, limit: any) => {
    let route: any = setPageRoute(
      ORG_ROUTE.EHA_RESULT,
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
      organization_id: user.org_id,
      page,
      limit,
      order_by: 'healthassessment.order_id',
      order: 'ASC',
    };
    setLoading(true);
    const res = await ehaSurveyResultPaginate(getPaginationQuery, payload);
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

    const res = await deleteEhaSurveyResult(deleteQuery, payload);
    if (res?.success === 1) {
      successToast(res?.message);
      handleClose();
      refreshData(currentPage, currentLimit);
    } else {
      serverErrorToast(res);
    }
    setUpdateLoading(false);
  };

  const handleStatusUpdate = async () => {
    setUpdateLoading(true);

    const payload = {
      id: editId,
      status,
    };

    const res = await addUpdateEhaSurveyResult(addUpdateQuery, payload, editId);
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
  };

  return (
    <PageContainer
      moduleTitle='EHA'
      pageTitle='Emotional Well-Being Survey Results'
      plugin='Hra'
      action={
        <Stack
          direction={{ xs: 'column', sm: 'row' }}
          gap={2}
          justifyContent={{ xs: 'start', sm: 'end' }}
          width={'100%'}
        >
          <Button
            onClick={() => {
              setOpenReorderModal(true);
            }}
            width={isMobile ? '100%' : 'fit-content'}
            text='Change Order'
          />
          <Button
            onClick={() => {
              router.push(`${ORG_ROUTE.EHA_RESULT}/add-result`);
            }}
            width={isMobile ? '100%' : 'fit-content'}
            text='Add Result'
          />
        </Stack>
      }
    >
      {openDeleteModal && (
        <DeleteConfirmationModal
          openModal={openDeleteModal}
          content='Are you sure that you want to delete this result?'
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
          modalTitle={'Change Emotional Well-Being Survey Results Order'}
          close={() => {
            setOpenReorderModal(false);
            refreshData(currentPage, currentLimit);
          }}
          listApi={() =>
            ehaSurveyResultPaginate(getPaginationQuery, {
              organization_id: user.org_id,
              page: 1,
              limit: 100,
              order_by: 'healthassessment.order_id',
              order: 'ASC',
            })
          }
          reOrderApi={(data: any) =>
            ehaSurveyResultReorder(addUpdateQuery, {
              order: _map(data, 'id'),
            })
          }
          tableColumns={ehaSurveyResultsOrderColumns}
          tableBody={(row: any) => (
            <Fragment>
              <TableCell>{row?.order_id || EMPTY_FIELD}</TableCell>
              <TableCell>{row?.title || EMPTY_FIELD}</TableCell>
            </Fragment>
          )}
        />
      )}
      <CustomTable
        col={ehaSurveyResultsColumns}
        handlePageChange={handlePageChange}
        limit={paginate.limit}
        page={paginate?.page}
        totalRecords={paginate?.total}
        totalPages={paginate?.pages}
        pagination={true}
      >
        {loading ? (
          <TableRowsLoader
            columnNum={_size(ehaSurveyResultsColumns)}
            rowsNum={LIMIT}
          />
        ) : _size(paginateData) === 0 ? (
          <EmptyTable colNum={_size(ehaSurveyResultsColumns)} />
        ) : (
          _map(paginateData, (row, index: number) => (
            <TableRow key={index}>
              <TableCell>
                {getRowNumber(index, paginate.page, paginate.limit)}
              </TableCell>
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
                    link={`${ORG_ROUTE.EHA_RESULT}/add-result/${row.id}`}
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
