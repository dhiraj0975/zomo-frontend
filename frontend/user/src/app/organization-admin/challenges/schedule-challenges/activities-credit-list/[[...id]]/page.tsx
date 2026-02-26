'use client';

import PageContainer from '@/components/Container/pageContainer';
import CustomTable from '@/components/Table';
import TableRowsLoader from '@/components/Table/tableRowsLoader';
import {
  EMPTY_ARRAY,
  LIMIT,
  NULL,
  UNDEFINED,
} from '@common/constants/defaults';
import { ORG_ROUTE } from '@/utils/routeConstant';
import TableCell from '@mui/material/TableCell';
import TableRow from '@mui/material/TableRow';
import { useParams, useRouter, useSearchParams } from 'next/navigation';
import { Fragment, useEffect, useState } from 'react';
import _map from 'lodash/map';
import _size from 'lodash/size';
import { BackSvg, DeleteSvg } from '@/images/module';
import ActionButton from '@/components/Table/actionButton';
import { useErrorToast, useServerToast } from '@/utils/serverError';
import EmptyTable from '@/components/Table/EmptyTable';
import {
  activitiesCreditPaginate,
  deleteActivitiesCredit,
} from '@/redux/actions/oragnizationActions/Challenges';
import useAuth from '@/contexts/useAuth';
import { setPageRoute } from '@common/helpers/defaults';
import DeleteConfirmationModal from '@/components/Modal/DeleteConfirmation';
import { activityCreditColumns } from '@/utils/tableColumns';
import WithRole from '@/utils/withRole';
import { useApiQueries } from '@/api';
import IconButtonStyled from '@/components/IconButton';
import { modulesAccess } from '@/utils/allowRoles';
import Filter from './components/Filter';
import { getDateFormat } from '@common/helpers/date';

const UploadActivitiesCredit = () => {
  const { deleteQuery, getPaginationQuery } = useApiQueries();
  const { id } = useParams<any>();
  const scheduleId = _size(id) > 0 ? parseInt(id[0]) : NULL;
  const router = useRouter();
  const [loading, setLoading] = useState(false);
  const serverErrorToast = useServerToast();
  const successToast = useErrorToast('success');
  const { user } = useAuth();
  const [paginate, setPaginate] = useState({
    total: 0,
    pages: 0,
    page: 1,
    limit: LIMIT,
  });
  const [editId, setEditId] = useState<any>(NULL);
  const [openDeleteModal, setOpenDeleteModal] = useState(false);
  const [updateLoading, setUpdateLoading] = useState(false);

  const searchParams = useSearchParams();
  const searchStr: any = searchParams.get('search');
  const paramsPage: any = searchParams.get('page');
  const currentPage = paramsPage === NULL ? 1 : parseInt(paramsPage);
  const paramsLimit: any = searchParams.get('limit');
  const currentLimit = paramsLimit === NULL ? LIMIT : parseInt(paramsLimit);
  const [filtersData, setFiltersData] = useState<any>({
    search_str: searchParams.get('search') || UNDEFINED,
    act_date: searchParams.get('date') || UNDEFINED,
  });

  const [uploadedActivities, setUploadedActivities] =
    useState<any>(EMPTY_ARRAY);

  useEffect(() => {
    if (!scheduleId) {
      router.push(ORG_ROUTE.SCHEDULE_CHALLENGES);
    }
  }, [scheduleId]);

  useEffect(() => {
    refreshData(currentPage, filtersData, currentLimit);
  }, [currentPage, filtersData, currentLimit]);

  const refreshData = async (
    page: any,
    filters: any,
    limit: any = paginate.limit
  ) => {
    const payload = {
      org_id: user.org_id,
      schedule_id: scheduleId,
      page,
      limit,
      ...filters,
    };
    setLoading(true);
    const res = await activitiesCreditPaginate(getPaginationQuery, payload);
    if (res?.success === 1) {
      setUploadedActivities(res?.data?.list);
      setPaginate({
        ...paginate,
        total: res?.data?.total,
        pages: res?.data?.pages,
        page: res?.data?.page,
        limit: res?.data?.limit,
      });
    } else {
      setUploadedActivities(NULL);
      serverErrorToast(res);
    }
    setLoading(false);
  };

  const handlePageChange = (page: number, limit: any) => {
    let route: any = setPageRoute(
      `${ORG_ROUTE.ACTIVITIES_CREDIT_LIST}/${scheduleId}`,
      paginate.page,
      paginate.limit,
      page,
      limit
    );
    router.push(route);
    setPaginate({ ...paginate, page, limit });
  };

  const handleFilterSubmit = (values: any) => {
    const data = {
      search_str: values.searchValue || UNDEFINED,
      act_date: values.date ? getDateFormat(values.date) : UNDEFINED,
    };
    setFiltersData(data);
    router.replace(
      `${
        ORG_ROUTE.ACTIVITIES_CREDIT_LIST
      }/${scheduleId}${`?search=${encodeURIComponent(
        values.searchValue
      )}&date=${values.date ? getDateFormat(values.date) : ''}`}`
    );
  };

  const handleFilterReset = () => {
    setFiltersData(NULL);
    router.replace(`${ORG_ROUTE.ACTIVITIES_CREDIT_LIST}/${scheduleId}`);
  };

  const handleClose = () => {
    setEditId(NULL);
    setOpenDeleteModal(false);
  };

  const handleDelete = async () => {
    setUpdateLoading(true);

    const payload = {
      id: editId.id,
      user_id: editId.user_id,
      schedule_id: scheduleId,
    };

    const res = await deleteActivitiesCredit(deleteQuery, payload);
    if (res?.success === 1) {
      successToast(res?.message);
      handleClose();
      refreshData(currentPage, searchStr, currentLimit);
    } else {
      serverErrorToast(res);
    }
    setUpdateLoading(false);
  };

  return (
    <Fragment>
      {openDeleteModal && (
        <DeleteConfirmationModal
          openModal={openDeleteModal}
          content={'Are you sure that you want to delete this activity credit?'}
          loading={updateLoading}
          toggle={handleClose}
          deleteRecord={() => handleDelete()}
        />
      )}
      <PageContainer
        moduleTitle='Challenge'
        pageTitle='Activities Credit'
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
          col={activityCreditColumns}
          handlePageChange={handlePageChange}
          page={paginate?.page}
          totalRecords={paginate?.total}
          totalPages={paginate?.pages}
          limit={paginate?.limit}
          pagination={true}
        >
          {loading ? (
            <TableRowsLoader
              columnNum={_size(activityCreditColumns)}
              rowsNum={LIMIT}
            />
          ) : _size(uploadedActivities) === 0 ? (
            <EmptyTable colNum={_size(activityCreditColumns)} />
          ) : (
            _map(uploadedActivities, (row, index) => (
              <TableRow key={row.id}>
                <TableCell>{row.user?.user_name}</TableCell>
                <TableCell>{row.user?.full_name}</TableCell>
                <TableCell>{row.health_activity?.name}</TableCell>
                <TableCell>{row.miles}</TableCell>
                <TableCell>{row.act_date}</TableCell>
                <TableCell>
                  <ActionButton
                    icon={<DeleteSvg />}
                    title='Delete'
                    onClick={() => {
                      setOpenDeleteModal(true);
                      setEditId({ id: row.id, user_id: row.user_id });
                    }}
                  />
                </TableCell>
              </TableRow>
            ))
          )}
        </CustomTable>
      </PageContainer>
    </Fragment>
  );
};

export default WithRole(UploadActivitiesCredit, modulesAccess.challenges);
