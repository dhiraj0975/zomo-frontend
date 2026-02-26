'use client';

import Stack from '@mui/material/Stack';
import TableCell from '@mui/material/TableCell';
import TableRow from '@mui/material/TableRow';
import { Fragment, useEffect, useState } from 'react';
import _map from 'lodash/map';
import _size from 'lodash/size';
import { LIMIT, NULL } from '@common/constants/defaults';
import PageContainer from '@/components/Container/pageContainer';
import useLangTranslation from '@/contexts/useLangTranslation';
import { ORG_ROUTE } from '@/utils/routeConstant';
import { useParams, useRouter, useSearchParams } from 'next/navigation';
import {
  bingoCardsPaginate,
  copyBingoCard,
  createBingoCards,
  deleteBingoCard,
} from '@/redux/actions/oragnizationActions/Challenges';
import { useErrorToast, useServerToast } from '@/utils/serverError';
import useAuth from '@/contexts/useAuth';
import { CopySvg, DeleteSvg, EditSvg, ViewSvg } from '@/images/module';
import EmptyTable from '@/components/Table/EmptyTable';
import TableRowsLoader from '@/components/Table/tableRowsLoader';
import CustomTable from '@/components/Table';
import { setPageRoute } from '@common/helpers/defaults';
import ActionButton from '@/components/Table/actionButton';
import DeleteConfirmationModal from '@/components/Modal/DeleteConfirmation';
import CustomizedSwitch from '@/components/Switch/Switch';
import Filter from '@/components/Filter';
import CreateCards from './components/CreateCards';
import ConfirmationModal from '@/components/Modal/ConfirmtionModal';
import ViewSquaresModal from './components/ViewSquaresModal';
import { ManageSquresSVG } from '@/images/module/challenges';
import { manageCardColumns } from '@/utils/tableColumns';
import WithRole from '@/utils/withRole';
import { useApiQueries } from '@/api';
import { modulesAccess } from '@/utils/allowRoles';

const ManageCards = () => {
  const { addUpdateQuery, deleteQuery, getPaginationQuery } = useApiQueries();
  useLangTranslation({
    menu: ['OrgAdmin'],
    sub_menu: {
      OrgAdmin: ['Menu', 'Challenges'],
    },
  });
  const { id } = useParams<any>();
  const { user } = useAuth();
  const scheduleId = _size(id) > 0 ? parseInt(id[0]) : NULL;
  const editId = _size(id) > 1 ? parseInt(id[1]) : NULL;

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
  const [cardsList, setCardsList] = useState<any>([]);
  const searchParams = useSearchParams();
  const searchStr: any = searchParams.get('search');
  const paramsPage: any = searchParams.get('page');
  const currentPage = paramsPage === NULL ? 1 : parseInt(paramsPage);
  const paramsLimit: any = searchParams.get('limit');
  const currentLimit = paramsLimit === NULL ? LIMIT : parseInt(paramsLimit);

  const [copyModal, setCopyModal] = useState(false);
  const [openDeleteModal, setOpenDeleteModal] = useState(false);
  const [deleteLoading, setDeleteLoading] = useState(false);
  const [updateLoading, setUpdateLoading] = useState(false);
  const [updateStatusModal, setUpdateStatusModal] = useState(false);
  const [statusId, setStatusId] = useState(NULL);
  const [status, setStatus] = useState<any>(NULL);
  const [openViewTeamModal, setOpenViewTeamModal] = useState(false);
  const [squareData, setSquaresData] = useState<any>(NULL);

  // table
  useEffect(() => {
    refreshData(currentPage, searchStr, currentLimit);
  }, [currentPage, searchStr, currentLimit]);

  const handlePageChange = (page: number, limit: any) => {
    let route: any = setPageRoute(
      editId
        ? `${ORG_ROUTE.MANAGE_CARDS}/${scheduleId}/${editId}`
        : `${ORG_ROUTE.MANAGE_CARDS}/${scheduleId}`,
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
    };
    setPaginateLoading(true);
    const res = await bingoCardsPaginate(getPaginationQuery, payload);
    if (res?.success === 1) {
      setCardsList(res?.data?.list);
      setPaginate({
        ...paginate,
        total: res?.data?.total,
        pages: res?.data?.pages,
        page: res?.data?.page,
        limit: res?.data?.limit,
      });
    } else {
      setCardsList(NULL);
      serverErrorToast(res);
    }
    setPaginateLoading(false);
  };

  const handleDelete = async () => {
    setDeleteLoading(true);
    const payload = {
      id: statusId,
      schedule_id: scheduleId,
    };
    const res = await deleteBingoCard(deleteQuery, payload);
    if (res?.success === 1) {
      successToast(res?.message);
      handleClose();
      refreshData(currentPage, searchStr, currentLimit);
      router.replace(`${ORG_ROUTE.MANAGE_CARDS}/${scheduleId}`);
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

    const res = await createBingoCards(addUpdateQuery, payload, statusId);
    if (res?.success === 1) {
      successToast(res?.message);
      handleClose();
      router.replace(`${ORG_ROUTE.MANAGE_CARDS}/${scheduleId}`);
      refreshData(currentPage, searchStr, currentLimit);
    } else {
      serverErrorToast(res);
    }
    setUpdateLoading(false);
  };

  const handleFilterSubmit = (values: any) => {
    if (editId) {
      router.replace(
        `${
          ORG_ROUTE.MANAGE_CARDS
        }/${scheduleId}/${editId}${`?search=${encodeURIComponent(
          values.searchValue
        )}`}`
      );
    } else {
      router.replace(
        `${ORG_ROUTE.MANAGE_CARDS}/${scheduleId}${`?search=${encodeURIComponent(
          values.searchValue
        )}`}`
      );
    }
  };

  const handleFilterReset = () => {
    if (editId) {
      router.replace(`${ORG_ROUTE.MANAGE_CARDS}/${scheduleId}/${editId}`);
    } else {
      router.replace(`${ORG_ROUTE.MANAGE_CARDS}/${scheduleId}`);
    }
  };

  const handleCopyCard = async () => {
    setUpdateLoading(true);

    const payload = {
      id: statusId,
    };

    const res = await copyBingoCard(addUpdateQuery, payload);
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
    setOpenViewTeamModal(false);
    setCopyModal(false);
    setSquaresData(NULL);
    setStatusId(NULL);
    setStatus(NULL);
  };

  return (
    <Fragment>
      <CreateCards refreshData={refreshData} />
      {/* listing */}
      <PageContainer moduleTitle='' pageTitle='' plugin='Challenge'>
        {openDeleteModal && (
          <DeleteConfirmationModal
            openModal={openDeleteModal}
            content={'Are you sure that you want to delete this card?'}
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
        {openViewTeamModal && (
          <ViewSquaresModal
            open={openViewTeamModal}
            close={handleClose}
            data={squareData}
          />
        )}

        {copyModal && (
          <ConfirmationModal
            openModal={copyModal}
            title='Copy Confirmation'
            loading={updateLoading}
            toggle={handleClose}
            description='Are you sure that you want to copy this card?'
            action={() => handleCopyCard()}
          />
        )}

        <Filter
          handleSubmit={handleFilterSubmit}
          handleReset={handleFilterReset}
        />
        <CustomTable
          col={manageCardColumns}
          handlePageChange={handlePageChange}
          page={paginate?.page}
          totalRecords={paginate?.total}
          totalPages={paginate?.pages}
          limit={paginate?.limit}
          pagination={true}
        >
          {paginateLoading ? (
            <TableRowsLoader
              columnNum={_size(manageCardColumns)}
              rowsNum={LIMIT}
            />
          ) : _size(cardsList) === 0 ? (
            <EmptyTable colNum={_size(manageCardColumns)} />
          ) : (
            _map(cardsList, (row, index) => (
              <TableRow key={row.id}>
                <TableCell>{row.name}</TableCell>
                <TableCell>{row.order_no}</TableCell>
                <TableCell>{row.square_count}</TableCell>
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
                        setStatusId(row.id);
                      }}
                    />
                    <ActionButton
                      icon={<EditSvg />}
                      title='Edit'
                      link={`${ORG_ROUTE.MANAGE_CARDS}/${scheduleId}/${row.id}`}
                    />
                    <ActionButton
                      icon={<ManageSquresSVG />}
                      title='Manage Squares'
                      link={`${ORG_ROUTE.MANAGE_SQUARES}/${scheduleId}`}
                    />
                    <ActionButton
                      icon={<ViewSvg />}
                      title='View Squares'
                      onClick={() => {
                        setSquaresData(row);
                        setOpenViewTeamModal(true);
                      }}
                    />
                    <ActionButton
                      icon={<CopySvg />}
                      title='Copy Card'
                      onClick={() => {
                        setStatusId(row.id);
                        setCopyModal(true);
                      }}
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

export default WithRole(ManageCards, modulesAccess.challenges);
