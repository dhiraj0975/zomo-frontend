'use client';

import TableCell from '@mui/material/TableCell';
import TableRow from '@mui/material/TableRow';
import Stack from '@mui/material/Stack';
import useMediaQuery from '@mui/material/useMediaQuery';
import { useEffect } from 'react';
import Button from '@/components/Button';
import { ORG_ROUTE } from '@/utils/routeConstant';
import { useRouter, useSearchParams } from 'next/navigation';
import {
  EMPTY_ARRAY,
  LIMIT,
  NULL,
  SCREEN_SOLUTION,
  EMPTY_FIELD,
  UNDEFINED,
} from '@common/constants/defaults';
import { useState } from 'react';
import useAuth from '@/contexts/useAuth';
import { useErrorToast, useServerToast } from '@/utils/serverError';
import DeleteConfirmationModal from '@/components/Modal/DeleteConfirmation';
import ConfirmationModal from '@/components/Modal/ConfirmtionModal';
import CustomTable from '@/components/Table';
import TableRowsLoader from '@/components/Table/tableRowsLoader';
import EmptyTable from '@/components/Table/EmptyTable';
import CustomizedSwitch from '@/components/Switch/Switch';
import {
  DeleteSvg,
  EditSvg,
  HideSVGWithCircle,
  ViewSVGWithCircle,
} from '@/images/module';
import { checkIsFilterEmpty, setPageRoute } from '@common/helpers/defaults';
import _size from 'lodash/size';
import _map from 'lodash/map';
import ActionButton from '@/components/Table/actionButton';
import Filter from '@/components/Filter';
import { chatBannedWordsColumns } from '@/utils/tableColumns';
import PageContainer from '@/components/Container/pageContainer';
import AddMoreWords from './components/AddMoreWords';
import WithRole from '@/utils/withRole';
import {
  addUpdateBannedWord,
  bannedWordPaginate,
  deleteBannedWord,
} from '@/redux/actions/oragnizationActions/chat';
import {
  setBannedWordPaginate,
  setBannedWordPaginateRefetch,
} from '@/redux/slices/organizationSlices/chatSlice';
import { RootState, useDispatch, useSelector } from '@/redux/store';
import useLangTranslation from '@/contexts/useLangTranslation';
import GlobalCell from '@/components/Table/globalCell';
import { useApiQueries } from '@/api';
import { modulesAccess } from '@/utils/allowRoles';

const BannedWords = () => {
  const { addUpdateQuery, deleteQuery, getPaginationQuery } = useApiQueries();
  useLangTranslation({
    menu: ['OrgAdmin'],
    sub_menu: {
      OrgAdmin: ['Menu', 'Chat'],
    },
  });

  const router = useRouter();
  const { user } = useAuth();
  const searchParams = useSearchParams();
  const paramsPage: any = searchParams.get('page');
  const currentPage = paramsPage === NULL ? 1 : parseInt(paramsPage);
  const paramsLimit: any = searchParams.get('limit');
  const currentLimit = paramsLimit === NULL ? LIMIT : parseInt(paramsLimit);

  const [sortingData] = useState({
    order: 'DESC',
    order_by: '',
  });
  const [filtersData, setFiltersData] = useState<any>(UNDEFINED);
  const [loading, setLoading] = useState(false);
  const [updateLoading, setUpdateLoading] = useState(false);
  const [openDeleteModal, setOpenDeleteModal] = useState(false);
  const [updateStatusModal, setOpenUpdateStatusModal] = useState(false);
  const [status, setStatus] = useState<any>(null);
  const [editId, setEditId] = useState<any>(null);
  const [addModal, setAddModal] = useState(false);
  const dispatch = useDispatch();
  const {
    bannedWordList: { list, paginate, filters, sorting, refetch },
  } = useSelector((state: RootState) => state.chat);

  const serverErrorToast = useServerToast();
  const successToast = useErrorToast('success');

  const setDefaultFilters = () => {
    const filters: any = {
      search_str: searchParams.get('search') || UNDEFINED,
    };
    const isEmpty = checkIsFilterEmpty(filters);
    if (!isEmpty) {
      setFiltersData(filters);
      return filters;
    }
    return UNDEFINED;
  };

  useEffect(() => {
    const defaultFilters = setDefaultFilters();
    const checkFilters =
      (!defaultFilters && filters) || paginate?.page !== currentPage;

    if (_size(list) !== 0 && !checkFilters && !refetch) return;
    refresh(currentPage, defaultFilters, sortingData, currentLimit);
  }, []);

  // when data is added or updated
  // when add or update part is in the modal
  useEffect(() => {
    if (refetch) {
      refresh(1);
    }
  }, [refetch]);

  const handlePageChange = (page: number, limit: any) => {
    refresh(page, filtersData, sortingData, limit);
    let route: any = setPageRoute(
      ORG_ROUTE.BANNED_WORDS,
      paginate.page,
      paginate.limit,
      page,
      limit
    );
    router.push(route);
  };

  const refresh = async (
    page: number,
    filters?: any,
    sorting: any = sortingData,
    limit: number = LIMIT
  ) => {
    const payload = {
      org_id: user.org_id,
      page,
      limit,
      ...sorting,
      ...filters,
    };
    setLoading(true);
    const res = await bannedWordPaginate(getPaginationQuery, payload);

    if (res?.success === 1) {
      const { list, page, pages, total } = res?.data;
      dispatch(
        setBannedWordPaginate({
          list: list,
          paginate: {
            page,
            pages,
            limit,
            total,
          },
          filters: filters ? true : false,
          sorting: sorting,
          refetch: false,
        })
      );
    } else {
      dispatch(
        setBannedWordPaginate({
          list: EMPTY_ARRAY,
          paginate: {
            page: 1,
            pages: 0,
            limit: LIMIT,
            total: 0,
          },
          filters: filters ? true : false,
          sorting: sortingData,
          refresh: false,
        })
      );
      serverErrorToast(res);
    }
    setLoading(false);
  };

  const handleFilterSubmit = (values: any) => {
    const data = {
      search_str: values.searchValue || UNDEFINED,
    };
    setFiltersData(data);
    refresh(1, data);
    router.replace(
      `${ORG_ROUTE.BANNED_WORDS}?search=${
        encodeURIComponent(values.searchValue) || ''
      }`
    );
  };

  const handleFilterReset = () => {
    if (!filters) {
      return;
    }
    setFiltersData(UNDEFINED);
    refresh(1);
    router.replace(ORG_ROUTE.BANNED_WORDS);
  };

  const handleDelete = async () => {
    setUpdateLoading(true);

    const payload = {
      id: editId,
      org_id: user.org_id,
    };
    const res = await deleteBannedWord(deleteQuery, payload);
    if (res?.success === 1) {
      successToast(res?.message);
      handleClose();
      refresh(1);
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

    const res = await addUpdateBannedWord(addUpdateQuery, payload, editId);
    if (res?.success === 1) {
      successToast(res?.message);
      handleClose();
      dispatch(setBannedWordPaginateRefetch(true));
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

  const handleBannedWordShowHide = async (data: any) => {
    const payload = {
      id: data?.id,
      org_id: user.org_id,
      showhide: data?.showhide === 1 ? 0 : 1,
    };
    const res = await addUpdateBannedWord(addUpdateQuery, payload, data?.id);
    if (res?.success === 1) {
      successToast(res?.message);
      dispatch(setBannedWordPaginateRefetch(true));
    } else {
      serverErrorToast(res);
    }
  };

  return (
    <PageContainer
      moduleTitle='Chat'
      pageTitle={'Banned Words List'}
      plugin='Chat'
    >
      {addModal && (
        <AddMoreWords
          title={editId ? 'Edit Banned Word' : 'Add Banned Word'}
          open={addModal}
          editId={editId}
          close={handleClose}
        />
      )}
      {openDeleteModal && (
        <DeleteConfirmationModal
          openModal={openDeleteModal}
          content='Are you sure that you want to delete this Word/Phrase?'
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
            setAddModal(true);
          }}
          minwidth={
            useMediaQuery(SCREEN_SOLUTION.MOBILE) ? '100%' : 'fit-content'
          }
          text='Add More Words'
        />
      </Stack>
      <CustomTable
        col={chatBannedWordsColumns}
        handlePageChange={handlePageChange}
        limit={paginate.limit}
        page={paginate?.page}
        totalRecords={paginate?.total}
        totalPages={paginate?.pages}
        pagination={true}
      >
        {loading ? (
          <TableRowsLoader
            columnNum={_size(chatBannedWordsColumns)}
            rowsNum={LIMIT}
          />
        ) : _size(list) === 0 ? (
          <EmptyTable colNum={_size(chatBannedWordsColumns)} />
        ) : (
          _map(list, (row, index) => (
            <TableRow key={row.id}>
              <TableCell>
                <GlobalCell text={row.word} condition={row.org_id === 0} />
              </TableCell>
              <TableCell>
                {row.org_id ? (
                  <CustomizedSwitch
                    defaultChecked={row?.status === 1 ? true : false}
                    onChange={() => {
                      setEditId(row.id);
                      setStatus(row.status === 1 ? 0 : 1);
                      setOpenUpdateStatusModal(!updateStatusModal);
                    }}
                  />
                ) : (
                  EMPTY_FIELD
                )}
              </TableCell>
              <TableCell width={'200px'}>
                {row.org_id ? (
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
                      onClick={() => {
                        setEditId(row.id);
                        setAddModal(true);
                      }}
                    />
                    {row?.showhide === 1 ? (
                      <ActionButton
                        icon={<HideSVGWithCircle />}
                        title='Hide'
                        onClick={() => handleBannedWordShowHide(row)}
                      />
                    ) : (
                      <ActionButton
                        icon={<ViewSVGWithCircle />}
                        title='Show'
                        onClick={() => handleBannedWordShowHide(row)}
                      />
                    )}
                  </Stack>
                ) : (
                  EMPTY_FIELD
                )}
              </TableCell>
            </TableRow>
          ))
        )}
      </CustomTable>
    </PageContainer>
  );
};

export default WithRole(BannedWords, modulesAccess.chat.bannedWord);
