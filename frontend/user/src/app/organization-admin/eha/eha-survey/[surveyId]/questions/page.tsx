'use client';

import Stack from '@mui/material/Stack';
import TableCell from '@mui/material/TableCell';
import TableRow from '@mui/material/TableRow';
import { Fragment, useEffect } from 'react';
import Button from '@/components/Button';
import { ORG_ROUTE } from '@/utils/routeConstant';
import useMediaQuery from '@mui/material/useMediaQuery';
import { useParams, useRouter, useSearchParams } from 'next/navigation';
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
  AddSVG,
  BackSvg,
  DeleteSvg,
  EditSvg,
  ManageQuestionSVG,
} from '@/images/module';
import { setPageRoute } from '@common/helpers/defaults';
import _size from 'lodash/size';
import _map from 'lodash/map';
import _find from 'lodash/find';
import ActionButton from '@/components/Table/actionButton';
import Filter from '@/components/Filter';
import {
  ehaSurveyQuestionsColumns,
  ehaSurveyResultsOrderColumns,
} from '@/utils/tableColumns';
import PageContainer from '@/components/Container/pageContainer';
import { ehaCheckList } from '@common/mocks/hraAndEha';
import {
  addUpdateEhaSurveyQue,
  deleteEhaSurveyQue,
  ehaSurveyQuePaginate,
  ehaSurveyQueReorder,
} from '@/redux/actions/oragnizationActions/eha';
import WithRole from '@/utils/withRole';
import IconButtonStyled from '@/components/IconButton';
import CustomTable from '@/components/Table';
import ReOrderListModal from '@/components/ReOrderListModal';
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
  const { surveyId } = useParams<any>();
  const baseRoute = `${ORG_ROUTE.EHA_SURVEY}/${surveyId}/questions`;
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
  const [openReorderModal, setOpenReorderModal] = useState(false);

  const [paginateData, setPaginateData] = useState<any>();
  const serverErrorToast = useServerToast();
  const successToast = useErrorToast('success');

  useEffect(() => {
    refreshData(currentPage, searchStr, currentLimit);
  }, [searchStr, currentPage, currentLimit]);

  const handlePageChange = (page: number, limit: any) => {
    let route: any = setPageRoute(
      baseRoute,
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
      org_id: user.org_id,
      page,
      limit,
      search_str: search || '',
      order_by: 'aq.sort_order',
      order: 'ASC',
      tab_id: surveyId,
    };
    setLoading(true);
    const res = await ehaSurveyQuePaginate(getPaginationQuery, payload);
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
      `${baseRoute}?search=${encodeURIComponent(values.searchValue) || ''}`
    );
  };

  const handleFilterReset = () => {
    router.replace(baseRoute);
  };

  const handleDelete = async () => {
    setUpdateLoading(true);

    const payload = {
      id: editId,
    };

    const res = await deleteEhaSurveyQue(deleteQuery, payload);
    if (res?.success === 1) {
      successToast(res?.message);
      router.replace(baseRoute);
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
      status,
    };

    const res = await addUpdateEhaSurveyQue(addUpdateQuery, payload, editId);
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

  return (
    <PageContainer
      moduleTitle='EHA'
      pageTitle='Emotional Well-Being Survey Questions'
      plugin='Hra'
      startIcon={
        <IconButtonStyled
          onClick={() => {
            // router.push(ORG_ROUTE.EHA_SURVEY);
            router.back();
          }}
          sx={{ mr: 1 }}
        >
          <BackSvg fillColor='var(--icon-opacity)' />
        </IconButtonStyled>
      }
    >
      {openDeleteModal && (
        <DeleteConfirmationModal
          openModal={openDeleteModal}
          content='Are you sure that you want to delete this Question?'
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
          modalTitle={'Change Emotional Well-Being Survey Questions Order'}
          close={() => {
            setOpenReorderModal(false);
            refreshData(currentPage, searchStr, currentLimit);
          }}
          listApi={() =>
            ehaSurveyQuePaginate(getPaginationQuery, {
              org_id: user.org_id,
              page: 1,
              limit: 100,
              order_by: 'aq.sort_order',
              order: 'ASC',
              tab_id: surveyId,
            })
          }
          reOrderApi={(data: any) =>
            ehaSurveyQueReorder(addUpdateQuery, {
              order: _map(data, 'id'),
            })
          }
          tableColumns={ehaSurveyResultsOrderColumns}
          tableBody={(row: any) => (
            <Fragment>
              <TableCell>{row?.sort_order || EMPTY_FIELD}</TableCell>
              <TableCell>{row?.aqd?.question_title || EMPTY_FIELD}</TableCell>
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
              router.push(`${ORG_ROUTE.EHA_SURVEY}/${surveyId}/add-question`);
            }}
            minwidth={isMobile ? '100%' : 'fit-content'}
            text='Add Question'
          />
        </Stack>
      </Stack>
      <CustomTable
        col={ehaSurveyQuestionsColumns}
        handlePageChange={handlePageChange}
        limit={paginate.limit}
        page={paginate?.page}
        totalRecords={paginate?.total}
        totalPages={paginate?.pages}
        pagination={true}
      >
        {loading ? (
          <TableRowsLoader
            columnNum={_size(ehaSurveyQuestionsColumns)}
            rowsNum={LIMIT}
          />
        ) : _size(paginateData) === 0 ? (
          <EmptyTable colNum={_size(ehaSurveyQuestionsColumns)} />
        ) : (
          _map(paginateData, (row, index: number) => (
            <TableRow key={index}>
              <TableCell>{row?.sort_order}</TableCell>
              <TableCell>{row?.aqd?.question_title}</TableCell>
              <TableCell>
                {
                  _find(ehaCheckList.assessmentQuestionsType, {
                    id: row.type,
                  })?.name
                }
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
                    title='Delete Question'
                    onClick={() => {
                      setEditId(row.id);
                      setOpenDeleteModal(!openDeleteModal);
                    }}
                  />
                  <ActionButton
                    icon={<EditSvg />}
                    title='Edit Question'
                    link={`${ORG_ROUTE.EHA_SURVEY}/${surveyId}/add-question/${row.id}`}
                  />
                  {row.type === 1 && (
                    <Fragment>
                      <ActionButton
                        icon={<ManageQuestionSVG />}
                        title='Options List'
                        link={`${baseRoute}/${row.id}/options`}
                      />
                      <ActionButton
                        icon={<AddSVG />}
                        title='Add Option'
                        link={`${baseRoute}/${row.id}/add-option`}
                      />
                    </Fragment>
                  )}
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
