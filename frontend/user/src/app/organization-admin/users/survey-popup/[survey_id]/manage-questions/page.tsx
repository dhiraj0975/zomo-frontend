'use client';

import PageContainer from '@/components/Container/pageContainer';
import Stack from '@mui/material/Stack';
import TableCell from '@mui/material/TableCell';
import TableRow from '@mui/material/TableRow';
import { useParams } from 'next/navigation';
import { useEffect } from 'react';
import Button from '@/components/Button';
import { ORG_ROUTE } from '@/utils/routeConstant';
import useMediaQuery from '@mui/material/useMediaQuery';
import { useRouter, useSearchParams } from 'next/navigation';
import SurveyFilters from '../../components/SurveyFilters';
import {
  EMPTY_STRING,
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
import CustomTable from '@/components/Table';
import TableRowsLoader from '@/components/Table/tableRowsLoader';
import EmptyTable from '@/components/Table/EmptyTable';
import CustomizedSwitch from '@/components/Switch/Switch';
import {
  BackSvg,
  DeleteSvg,
  EditSvg,
  ManageQuestionSVG,
} from '@/images/module';
import { setPageRoute } from '@common/helpers/defaults';
import {
  addUpdateSurveyQuestion,
  deleteSurveyQuestion,
  surveyQuestionsPaginate,
} from '@/redux/actions/oragnizationActions/users';
import _size from 'lodash/size';
import _map from 'lodash/map';
import ActionButton from '@/components/Table/actionButton';
import { useTranslation } from '@/contexts/LangContext';
import WithRole from '@/utils/withRole';
import { useApiQueries } from '@/api';
import { modulesAccess } from '@/utils/allowRoles';
import IconButtonStyled from '@/components/IconButton';
import { RootState, useDispatch, useSelector } from '@/redux/store';
import { setTableFilter } from '@/redux/slices/commonSlice';

const ManageQuestions = () => {
  const { addUpdateQuery, deleteQuery, getPaginationQuery } = useApiQueries();
  useLangTranslation({
    menu: ['OrgAdmin'],
    sub_menu: {
      OrgAdmin: ['Menu', 'User'],
    },
  });
  const dispatch = useDispatch();
  const { tableFilter } = useSelector((state: RootState) => state.commonSlice);

  const { t } = useTranslation();
  const { survey_id } = useParams<{ survey_id: string }>();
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
  const tableCol = ['Question', 'Answer Option Type', 'Status', 'Actions'];
  const [surveyQueData, setSurveyQueData] = useState<any>([]);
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
    dispatch(
      setTableFilter({ surveyManageQuestions: `?${searchParams.toString()}` })
    );
  }, [searchParams]);

  const handlePageChange = (page: number, limit: any) => {
    let route: any = setPageRoute(
      `${ORG_ROUTE.SURVEY_POPUP}/${survey_id}/manage-questions`,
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
      popup_id: parseInt(survey_id),
      order_by: 'created',
    };
    setLoading(true);
    const res = await surveyQuestionsPaginate(getPaginationQuery, payload);
    if (res?.success === 1) {
      setSurveyQueData(res?.data?.list);
      setPaginate({
        ...paginate,
        total: res?.data?.total,
        pages: res?.data?.pages,
        page: res?.data?.page,
        limit: res?.data?.limit,
      });
    } else {
      setSurveyQueData(NULL);
      serverErrorToast(res);
    }
    setLoading(false);
  };

  const handleFilterSubmit = (values: any) => {
    router.replace(
      `${ORG_ROUTE.SURVEY_POPUP}/${survey_id}/manage-questions${`?search_by=${
        values.searchBy ? values.searchBy?.['id'] : ''
      }&search=${encodeURIComponent(values.searchValue) || ''}`}`
    );
  };

  const handleFilterReset = () => {
    router.replace(`${ORG_ROUTE.SURVEY_POPUP}/${survey_id}/manage-questions`);
  };

  const handleDelete = async () => {
    setUpdateLoading(true);

    const payload = {
      id: editId,
    };

    const res = await deleteSurveyQuestion(deleteQuery, payload);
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

    const res = await addUpdateSurveyQuestion(addUpdateQuery, payload, editId);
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
    <PageContainer
      moduleTitle='Survey Popup'
      pageTitle='All Survey Popup Question'
      startIcon={
        <IconButtonStyled
          onClick={() => {
            router.push(
              `${ORG_ROUTE.SURVEY_POPUP}/${
                tableFilter.surveyPopup || EMPTY_STRING
              }`
            );
          }}
          sx={{ mr: 1 }}
        >
          <BackSvg fillColor='var(--icon-opacity)' />
        </IconButtonStyled>
      }
    >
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
            router.push(`${ORG_ROUTE.SURVEY_POPUP}/${survey_id}/add-questions`);
          }}
          minwidth={
            useMediaQuery(SCREEN_SOLUTION.MOBILE) ? '100%' : 'fit-content'
          }
          text='Add Question'
        />
      </Stack>
      {openDeleteModal && (
        <DeleteConfirmationModal
          openModal={openDeleteModal}
          content={'Are you sure that you want to delete this question?'}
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
        ) : _size(surveyQueData) === 0 ? (
          <EmptyTable colNum={_size(tableCol)} />
        ) : (
          _map(surveyQueData, (row, index) => (
            <TableRow key={row.id}>
              <TableCell>{row.title}</TableCell>
              <TableCell>
                {row.ans_option_type === 1 ? t('Checkbox') : t('Radio')}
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
                    link={`${ORG_ROUTE.SURVEY_POPUP}/${survey_id}/add-questions/${row.id}`}
                  />
                  <ActionButton
                    icon={<ManageQuestionSVG />}
                    title='Manage Answers'
                    link={`${ORG_ROUTE.SURVEY_POPUP}/${survey_id}/manage-answers/${row.id}`}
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

export default WithRole(ManageQuestions, modulesAccess.users.surveyPopup);
