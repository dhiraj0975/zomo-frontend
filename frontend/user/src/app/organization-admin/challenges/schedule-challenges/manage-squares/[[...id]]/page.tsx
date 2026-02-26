'use client';

import Stack from '@mui/material/Stack';
import TableCell from '@mui/material/TableCell';
import TableRow from '@mui/material/TableRow';
import { Fragment, useEffect, useState } from 'react';
import _map from 'lodash/map';
import _size from 'lodash/size';
import { EMPTY_FIELD, LIMIT, NULL } from '@common/constants/defaults';
import PageContainer from '@/components/Container/pageContainer';
import useLangTranslation from '@/contexts/useLangTranslation';
import { ORG_ROUTE } from '@/utils/routeConstant';
import { useParams, useRouter, useSearchParams } from 'next/navigation';
import {
  bingoSquaresPaginate,
  createBingoSquares,
  deleteBingoSquares,
} from '@/redux/actions/oragnizationActions/Challenges';
import { useErrorToast, useServerToast } from '@/utils/serverError';
import useAuth from '@/contexts/useAuth';
import { BackSvg, DeleteSvg, EditSvg } from '@/images/module';
import EmptyTable from '@/components/Table/EmptyTable';
import TableRowsLoader from '@/components/Table/tableRowsLoader';
import CustomTable from '@/components/Table';
import { setPageRoute } from '@common/helpers/defaults';
import ActionButton from '@/components/Table/actionButton';
import DeleteConfirmationModal from '@/components/Modal/DeleteConfirmation';
import CustomizedSwitch from '@/components/Switch/Switch';
import Filter from '@/components/Filter';
import ConfirmationModal from '@/components/Modal/ConfirmtionModal';
import Button from '@/components/Button';
import { manageSquaresColumns } from '@/utils/tableColumns';
import FallbackImage from '@/components/FallBackImage';
import WithRole from '@/utils/withRole';
import { useApiQueries } from '@/api';
import IconButtonStyled from '@/components/IconButton';
import { modulesAccess } from '@/utils/allowRoles';

const ManageSquares = () => {
  const {
    addUpdateQuery,
    deleteQuery,
    getListQuery,
    getOneQuery,
    getPaginationQuery,
  } = useApiQueries();
  useLangTranslation({
    menu: ['OrgAdmin'],
    sub_menu: {
      OrgAdmin: ['Menu', 'Challenges'],
    },
  });
  const { id } = useParams<any>();
  const { user } = useAuth();
  const scheduleId = _size(id) > 0 ? parseInt(id[0]) : NULL;
  const router = useRouter();
  const [paginateLoading, setPaginateLoading] = useState(false);
  const successToast = useErrorToast('success');
  const serverErrorToast = useServerToast();
  const [paginate, setPaginate] = useState({
    total: 0,
    pages: 0,
    page: 1,
    limit: LIMIT,
  });
  const [squaresList, setSquaresList] = useState<any>([]);
  const searchParams = useSearchParams();
  const searchStr: any = searchParams.get('search');
  const paramsPage: any = searchParams.get('page');
  const currentPage = paramsPage === NULL ? 1 : parseInt(paramsPage);
  const paramsLimit: any = searchParams.get('limit');
  const currentLimit = paramsLimit === NULL ? LIMIT : parseInt(paramsLimit);
  const [openDeleteModal, setOpenDeleteModal] = useState(false);
  const [deleteRecord, setDeleteRecord] = useState(NULL);
  const [deleteLoading, setDeleteLoading] = useState(false);
  const [updateLoading, setUpdateLoading] = useState(false);
  const [updateStatusModal, setUpdateStatusModal] = useState(false);
  const [statusId, setStatusId] = useState(NULL);
  const [status, setStatus] = useState<any>(NULL);

  // table
  useEffect(() => {
    refreshData(currentPage, searchStr, currentLimit);
  }, [currentPage, searchStr, currentLimit]);

  const handlePageChange = (page: number, limit: any) => {
    let route: any = setPageRoute(
      `${ORG_ROUTE.MANAGE_SQUARES}/${scheduleId}`,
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
    searchStr: any,
    limit: any = paginate.limit
  ) => {
    const payload = {
      org_id: user.org_id,
      schedule_id: scheduleId,
      page,
      limit,
      search_str: searchStr || '',
      order: 'ASC',
    };
    setPaginateLoading(true);
    const res = await bingoSquaresPaginate(getPaginationQuery, payload);
    if (res?.success === 1) {
      setSquaresList(res?.data?.list);
      setPaginate({
        ...paginate,
        total: res?.data?.total,
        pages: res?.data?.pages,
        page: res?.data?.page,
        limit: res?.data?.limit,
      });
    } else {
      setSquaresList(NULL);
      serverErrorToast(res);
    }
    setPaginateLoading(false);
  };

  const handleDelete = async () => {
    setDeleteLoading(true);
    const payload = {
      id: deleteRecord?.['id'],
      schedule_id: scheduleId,
    };
    const res = await deleteBingoSquares(deleteQuery, payload);
    if (res?.success === 1) {
      successToast(res?.message);
      handleClose();
      refreshData(currentPage, searchStr, currentLimit);
    } else {
      serverErrorToast(res);
    }
    setDeleteLoading(false);
    setOpenDeleteModal(false);
  };

  const handleStatusUpdate = async () => {
    setUpdateLoading(true);

    const payload = {
      id: statusId,
      schedule_id: scheduleId,
      org_id: user.org_id,
      status,
    };

    const res = await createBingoSquares(addUpdateQuery, payload, statusId);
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
    setUpdateStatusModal(false);
    setDeleteRecord(NULL);
    setStatusId(NULL);
  };

  const handleFilterSubmit = (values: any) => {
    router.replace(
      `${ORG_ROUTE.MANAGE_SQUARES}/${scheduleId}${`?search=${encodeURIComponent(
        values.searchValue
      )}`}`
    );
    // }
  };

  const handleFilterReset = () => {
    router.replace(`${ORG_ROUTE.MANAGE_SQUARES}/${scheduleId}`);
  };

  return (
    <Fragment>
      {/* listing */}
      <PageContainer
        moduleTitle='Challenges'
        pageTitle='All Scheduled Squares'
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
        {openDeleteModal && (
          <DeleteConfirmationModal
            openModal={openDeleteModal}
            content={'Are you sure that you want to delete this square?'}
            loading={deleteLoading}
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
              router.push(`${ORG_ROUTE.ADD_SQUARES}/${scheduleId}`);
            }}
            width={'auto'}
            minwidth={'fit-content'}
            text='Add More'
          />
        </Stack>

        <CustomTable
          col={manageSquaresColumns}
          handlePageChange={handlePageChange}
          page={paginate?.page}
          totalRecords={paginate?.total}
          totalPages={paginate?.pages}
          limit={paginate?.limit}
          pagination={true}
        >
          {paginateLoading ? (
            <TableRowsLoader
              columnNum={_size(manageSquaresColumns)}
              rowsNum={LIMIT}
            />
          ) : _size(squaresList) === 0 ? (
            <EmptyTable colNum={_size(manageSquaresColumns)} />
          ) : (
            _map(squaresList, (row, index) => (
              <TableRow key={row.id}>
                <TableCell>
                  {row?.logo?.trim() ? (
                    <FallbackImage
                      src={row?.logo}
                      alt={row?.name}
                      width={50}
                      height={50}
                    />
                  ) : (
                    EMPTY_FIELD
                  )}
                </TableCell>
                <TableCell>{row?.name}</TableCell>
                <TableCell>{row?.order_no}</TableCell>
                <TableCell>{row?.card?.name || EMPTY_FIELD}</TableCell>
                <TableCell>
                  <CustomizedSwitch
                    defaultChecked={row?.status === 1 ? true : false}
                    onChange={() => {
                      setStatusId(row.id);
                      setStatus(row.status === 1 ? 0 : 1);
                      setUpdateStatusModal(!updateStatusModal);
                    }}
                  />
                </TableCell>
                <TableCell>
                  <Stack direction={'row'}>
                    <ActionButton
                      icon={<DeleteSvg />}
                      title='Delete'
                      onClick={() => {
                        setOpenDeleteModal(true);
                        setDeleteRecord(row);
                      }}
                    />
                    <ActionButton
                      icon={<EditSvg />}
                      title='Edit'
                      link={`${ORG_ROUTE.ADD_SQUARES}/${scheduleId}/${row.id}`}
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

export default WithRole(ManageSquares, modulesAccess.challenges);
