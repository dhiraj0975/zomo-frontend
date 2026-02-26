'use client';

import PageContainer from '@/components/Container/pageContainer';
import { ORG_ROUTE } from '@/utils/routeConstant';
import { useParams, useRouter, useSearchParams } from 'next/navigation';
import { Fragment, useEffect, useState } from 'react';
import Filter from '@/components/Filter';
import CustomTable from '@/components/Table';
import useLangTranslation from '@/contexts/useLangTranslation';
import useAuth from '@/contexts/useAuth';
import { EMPTY_ARRAY, LIMIT, NULL } from '@common/constants/defaults';
import { useErrorToast, useServerToast } from '@/utils/serverError';
import { setPageRoute } from '@common/helpers/defaults';
import {
  deleteRecipeSubmission,
  recipeSubmissionPaginate,
} from '@/redux/actions/oragnizationActions/Challenges';
import TableRowsLoader from '@/components/Table/tableRowsLoader';
import EmptyTable from '@/components/Table/EmptyTable';
import Stack from '@mui/material/Stack';
import TableCell from '@mui/material/TableCell';
import TableRow from '@mui/material/TableRow';
import { BackSvg, DeleteSvg, ViewSvg } from '@/images/module';
import ActionButton from '@/components/Table/actionButton';
import _map from 'lodash/map';
import _size from 'lodash/size';
import _find from 'lodash/find';
import DeleteConfirmationModal from '@/components/Modal/DeleteConfirmation';
import { recipeTypeList } from '@common/mocks/challenges';
import { recipeSubmissionColumns } from '@/utils/tableColumns';
import WithRole from '@/utils/withRole';
import { useApiQueries } from '@/api';
import IconButtonStyled from '@/components/IconButton';
import { modulesAccess } from '@/utils/allowRoles';
import { useTranslation } from '@/contexts/LangContext';

const RecipeSubmission = () => {
  const { t } = useTranslation();
  const { deleteQuery, getPaginationQuery } = useApiQueries();
  useLangTranslation({
    menu: ['OrgAdmin'],
    sub_menu: {
      OrgAdmin: ['Menu', 'Challenges'],
    },
  });
  const router = useRouter();
  const { user } = useAuth();
  const { id } = useParams<any>();
  const scheduleId = _size(id) > 0 ? parseInt(id[0]) : NULL;
  const [loading, setLoading] = useState(false);
  const [updateLoading, setUpdateLoading] = useState(false);
  const [openDeleteModal, setOpenDeleteModal] = useState(false);
  const [recipeList, setRecipeList] = useState<any>(EMPTY_ARRAY);
  const [editId, setEditId] = useState<any>(NULL);
  const serverErrorToast = useServerToast();
  const successToast = useErrorToast('success');
  const [paginate, setPaginate] = useState({
    total: 0,
    pages: 0,
    page: 1,
    limit: LIMIT,
  });

  const searchParams = useSearchParams();
  const searchStr: any = searchParams.get('search');
  const paramsPage: any = searchParams.get('page');
  const currentPage = paramsPage === NULL ? 1 : parseInt(paramsPage);
  const paramsLimit: any = searchParams.get('limit');
  const currentLimit = paramsLimit === NULL ? LIMIT : parseInt(paramsLimit);

  const handlePageChange = (page: number, limit: any) => {
    let route: any = setPageRoute(
      `${ORG_ROUTE.RECIPE_SUBMISSION_LIST}/${scheduleId}`,
      paginate.page,
      paginate.limit,
      page,
      limit
    );
    router.push(route);
    setPaginate({ ...paginate, page, limit });
  };

  useEffect(() => {
    if (!scheduleId) {
      router.push(ORG_ROUTE.SCHEDULE_CHALLENGES);
    }
  }, [scheduleId]);

  useEffect(() => {
    refreshData(currentPage, searchStr, currentLimit);
  }, [currentPage, searchStr, currentLimit]);

  const refreshData = async (
    page: any,
    searchStr: any,
    limit: any = paginate.limit
  ) => {
    const payload = {
      org_id: user.org_id,
      schedule_id: scheduleId,
      page,
      limit,
      search_str: searchStr || '',
    };
    setLoading(true);
    const res = await recipeSubmissionPaginate(getPaginationQuery, payload);
    if (res?.success === 1) {
      setRecipeList(res?.data?.list);
      setPaginate({
        ...paginate,
        total: res?.data?.total,
        pages: res?.data?.pages,
        page: res?.data?.page,
        limit: res?.data?.limit,
      });
    } else {
      setRecipeList(NULL);
      serverErrorToast(res);
    }
    setLoading(false);
  };

  const handleDelete = async () => {
    setUpdateLoading(true);

    const payload = {
      id: editId,
      schedule_id: scheduleId,
    };

    const res = await deleteRecipeSubmission(deleteQuery, payload);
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
    setEditId(NULL);
    setOpenDeleteModal(false);
  };

  const handleFilterSubmit = (values: any) => {
    router.replace(
      `${
        ORG_ROUTE.RECIPE_SUBMISSION_LIST
      }/${scheduleId}${`?search=${encodeURIComponent(values.searchValue)}`}`
    );
  };

  const handleFilterReset = () => {
    router.replace(`${ORG_ROUTE.RECIPE_SUBMISSION_LIST}/${scheduleId}`);
  };

  return (
    <Fragment>
      {openDeleteModal && (
        <DeleteConfirmationModal
          openModal={openDeleteModal}
          content={'Are you sure that you want to delete this Recipe?'}
          loading={updateLoading}
          toggle={handleClose}
          deleteRecord={handleDelete}
        />
      )}
      <PageContainer
        moduleTitle='Challenges'
        pageTitle='Manage Recipe'
        plugin='Challenge'
        startIcon={
          <IconButtonStyled
            onClick={() => {
              router.back();
            }}
            sx={{ mr: 1 }}
          >
            <BackSvg fillColor='var(--icon-opacity)' />
          </IconButtonStyled>
        }
      >
        <Filter
          handleSubmit={handleFilterSubmit}
          handleReset={handleFilterReset}
        />
        <CustomTable
          col={recipeSubmissionColumns}
          handlePageChange={handlePageChange}
          page={paginate?.page}
          totalRecords={paginate?.total}
          totalPages={paginate?.pages}
          limit={paginate?.limit}
          pagination={true}
        >
          {loading ? (
            <TableRowsLoader
              columnNum={_size(recipeSubmissionColumns)}
              rowsNum={LIMIT}
            />
          ) : _size(recipeList) === 0 ? (
            <EmptyTable colNum={_size(recipeSubmissionColumns)} />
          ) : (
            _map(recipeList, (row, index) => (
              <TableRow key={row.id}>
                <TableCell>{row.user?.code}</TableCell>
                <TableCell>{row.user?.user_name}</TableCell>
                <TableCell>{row.recipe_name}</TableCell>
                <TableCell>
                  {t(_find(recipeTypeList, { id: row.recipe_type })?.title)}
                </TableCell>
                <TableCell>{row.created}</TableCell>
                <TableCell sx={{ width: '10%' }}>
                  <Stack direction={'row'} alignItems={'center'}>
                    <ActionButton
                      icon={<DeleteSvg />}
                      title='Delete'
                      onClick={() => {
                        setOpenDeleteModal(true);
                        setEditId(row.id);
                      }}
                    />

                    <ActionButton
                      icon={<ViewSvg />}
                      title='View'
                      link={`${ORG_ROUTE.RECIPE_SUBMISSION_LIST}/view/${scheduleId}/${row.id}`}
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

export default WithRole(RecipeSubmission, modulesAccess.challenges);
