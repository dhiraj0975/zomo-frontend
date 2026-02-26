'use client';

import PageContainer from '@/components/Container/pageContainer';
import useLangTranslation from '@/contexts/useLangTranslation';
import Stack from '@mui/material/Stack';
import TableCell from '@mui/material/TableCell';
import TableRow from '@mui/material/TableRow';
import { useParams, useRouter, useSearchParams } from 'next/navigation';
import { Fragment, useEffect, useState } from 'react';
import { ORG_ROUTE } from '@/utils/routeConstant';
import { LIMIT, NULL } from '@common/constants/defaults';
import CustomTable from '@/components/Table';
import TableRowsLoader from '@/components/Table/tableRowsLoader';
import CustomizedSwitch from '@/components/Switch/Switch';
import { DeleteSvg, EditSvg } from '@/images/module';
import ActionButton from '@/components/Table/actionButton';
import _size from 'lodash/size';
import _map from 'lodash/map';
import ConfirmationModal from '@/components/Modal/ConfirmtionModal';
import DeleteConfirmationModal from '@/components/Modal/DeleteConfirmation';
import CreateAnswers from './components/CreateAnswers';
import { setPageRoute } from '@common/helpers/defaults';
import useAuth from '@/contexts/useAuth';
import { useErrorToast, useServerToast } from '@/utils/serverError';
import EmptyTable from '@/components/Table/EmptyTable';
import {
  addUpdateSurveyAns,
  deleteSurveyAns,
  surveyAnsPaginate,
} from '@/redux/actions/oragnizationActions/users';
import { useTranslation } from '@/contexts/LangContext';
import Filter from '@/components/Filter';
import WithRole from '@/utils/withRole';
import { useApiQueries } from '@/api';
import { modulesAccess } from '@/utils/allowRoles';

const ManageAnswers = () => {
  const { addUpdateQuery, deleteQuery, getPaginationQuery } = useApiQueries();
  useLangTranslation({
    menu: ['OrgAdmin'],
    sub_menu: {
      OrgAdmin: ['Menu', 'User'],
    },
  });
  const { t } = useTranslation();
  const { user } = useAuth();
  const { survey_id, que_id } = useParams<any>();
  const question_id = _size(que_id) > 0 ? parseInt(que_id[0]) : NULL;
  const router = useRouter();
  const [loading, setLoading] = useState(false);
  const [updateLoading, setUpdateLoading] = useState(false);
  const [openDeleteModal, setOpenDeleteModal] = useState(false);
  const [updateStatusModal, setOpenUpdateStatusModal] = useState(false);
  const [surveyAnsData, setSurveyAnsData] = useState<any>([]);
  const tableCol = ['Title', 'Correct Answer', 'Status', 'Actions'];
  const [paginate, setPaginate] = useState<any>({
    total: 0,
    pages: 0,
    page: 1,
    limit: LIMIT,
  });
  const [editId, setEditId] = useState<any>(null);
  const [status, setStatus] = useState<any>(null);
  const serverErrorToast = useServerToast();
  const successToast = useErrorToast('success');

  const searchParams = useSearchParams();
  const paramsPage: any = searchParams.get('page');
  const currentPage = paramsPage === NULL ? 1 : parseInt(paramsPage);
  const paramsLimit: any = searchParams.get('limit');
  const currentLimit = paramsLimit === NULL ? LIMIT : parseInt(paramsLimit);
  const searchStr: any = searchParams.get('search');

  useEffect(() => {
    refreshData(currentPage, searchStr, currentLimit);
  }, [searchStr, currentPage, currentLimit]);

  const handlePageChange = (page: number, limit: any) => {
    let route: any = setPageRoute(
      `${ORG_ROUTE.SURVEY_POPUP}/${survey_id}/manage-answers/${question_id}`,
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
      search_str: filter || '',
      order_by: 'created',
      q_id: question_id,
    };
    setLoading(true);
    const res = await surveyAnsPaginate(getPaginationQuery, payload);
    if (res?.success === 1) {
      setSurveyAnsData(res?.data?.list);
      setPaginate({
        ...paginate,
        total: res?.data?.total,
        pages: res?.data?.pages,
        page: res?.data?.page,
        limit: res?.data?.limit,
      });
    } else {
      setSurveyAnsData(NULL);
      serverErrorToast(res);
    }
    setLoading(false);
  };
  const handleDelete = async () => {
    setUpdateLoading(true);

    const payload = {
      id: editId,
    };

    const res = await deleteSurveyAns(deleteQuery, payload);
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

    const res = await addUpdateSurveyAns(addUpdateQuery, payload, editId);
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
  };

  const handleFilterSubmit = (values: any) => {
    router.replace(
      `${
        ORG_ROUTE.SURVEY_POPUP
      }/${survey_id}/manage-answers/${question_id}?search=${encodeURIComponent(
        values.searchValue
      )}`
    );
  };

  const handleFilterReset = () => {
    router.replace(
      `${ORG_ROUTE.SURVEY_POPUP}/${survey_id}/manage-answers/${question_id}`
    );
  };

  return (
    <Fragment>
      <CreateAnswers refreshData={refreshData} />
      <PageContainer moduleTitle={''} pageTitle={''}>
        <Filter
          handleSubmit={handleFilterSubmit}
          handleReset={handleFilterReset}
        />
        {openDeleteModal && (
          <DeleteConfirmationModal
            openModal={openDeleteModal}
            content={'Are you sure that you want to delete this answer?'}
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
          col={tableCol}
          handlePageChange={handlePageChange}
          limit={paginate.limit}
          page={paginate?.page}
          totalRecords={paginate?.total}
          totalPages={paginate?.pages}
          pagination={true}
        >
          {loading ? (
            <TableRowsLoader columnNum={_size(tableCol)} rowsNum={LIMIT} />
          ) : _size(surveyAnsData) === 0 ? (
            <EmptyTable colNum={_size(tableCol)} />
          ) : (
            _map(surveyAnsData, (row, index) => (
              <TableRow key={row.id}>
                <TableCell>{row.title}</TableCell>
                <TableCell>
                  {row.correct_ans === 1 ? t('Yes') : t('No')}
                </TableCell>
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
                      link={`${ORG_ROUTE.SURVEY_POPUP}/${survey_id}/manage-answers/${question_id}/${row.id}`}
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

export default WithRole(ManageAnswers, modulesAccess.users.surveyPopup);
