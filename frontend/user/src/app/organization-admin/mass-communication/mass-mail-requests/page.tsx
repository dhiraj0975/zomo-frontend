'use client';

import CustomTable from '@/components/Table';
import EmptyTable from '@/components/Table/EmptyTable';
import TableRowsLoader from '@/components/Table/tableRowsLoader';
import useAuth from '@/contexts/useAuth';
import { getDateFormat } from '@common/helpers/date';
import {
  LIMIT,
  NULL,
  SCREEN_SOLUTION,
  UNDEFINED,
  EMPTY_ARRAY,
  EMPTY_FIELD,
} from '@common/constants/defaults';
import { ORG_ROUTE } from '@/utils/routeConstant';
import { useErrorToast, useServerToast } from '@/utils/serverError';
import Stack from '@mui/material/Stack';
import TableCell from '@mui/material/TableCell';
import TableRow from '@mui/material/TableRow';
import { useRouter, useSearchParams } from 'next/navigation';
import { useEffect, useState } from 'react';
import _map from 'lodash/map';
import _size from 'lodash/size';
import _filter from 'lodash/filter';
import { mailRequestColums } from '@/utils/tableColumns';
import { DeclineOutlineSVG } from '@/images/module';
import ActionButton from '@/components/Table/actionButton';
import ConfirmationModal from '@/components/Modal/ConfirmtionModal';
import PageContainer from '@/components/Container/pageContainer';
import Filter from '@/components/Filter';
import useMediaQuery from '@mui/material/useMediaQuery';
import Button from '@/components/Button';
import WithRole from '@/utils/withRole';
import { modulesAccess } from '@/utils/allowRoles';
import { checkIsFilterEmpty, setPageRoute } from '@common/helpers/defaults';
import { useTranslation } from '@/contexts/LangContext';

// Redux
import { RootState, useDispatch, useSelector } from '@/redux/store';
import { setMassMailRequestsList } from '@/redux/slices/organizationSlices/massMailRequestsSlice';
import {
  massMailRequestsDataPaginate,
  deleteMassMail,
} from '@/redux/actions/oragnizationActions/massMailRequests';

// APIs
import { useApiQueries } from '@/api';
import useLangTranslation from '@/contexts/useLangTranslation';

const MassMailRequest = () => {
  useLangTranslation({
    menu: ['OrgAdmin'],
    sub_menu: {
      OrgAdmin: ['Menu', 'MassCommunication'],
    },
  });
  const { addUpdateQuery, deleteQuery, getPaginationQuery } = useApiQueries();
  const router = useRouter();
  const { t } = useTranslation();
  const { user } = useAuth();
  const isMobile = useMediaQuery(SCREEN_SOLUTION.MOBILE);

  const searchParams = useSearchParams();
  const paramsPage: any = searchParams.get('page');
  const currentPage = paramsPage === NULL ? 1 : parseInt(paramsPage);
  const paramsLimit: any = searchParams.get('limit');
  const currentLimit = paramsLimit === NULL ? LIMIT : parseInt(paramsLimit);

  const [sortingData] = useState({
    order: 'DESC',
    order_by: 'request_date',
  });
  const [filtersData, setFiltersData] = useState<any>(UNDEFINED);
  const dispatch = useDispatch();
  const {
    massMailRequestsList: { list, paginate, filters, sorting, refetch },
  } = useSelector((state: RootState) => state.massMailRequests);

  const [loading, setLoading] = useState(false);
  const [updateLoading, setUpdateLoading] = useState(false);
  const [updateStatusModal, setOpenUpdateStatusModal] = useState(false);
  const [editId, setEditId] = useState<any>(null);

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

  const refresh = async (
    page: number,
    filters?: any,
    sorting: any = sortingData,
    limit: number = LIMIT
  ) => {
    setLoading(true);
    const paginateData = {
      page: page || 1,
      limit: limit || LIMIT,
      ...sorting,
      ...filters,
    };
    const res = await massMailRequestsDataPaginate(
      getPaginationQuery,
      paginateData
    );
    if (res?.success === 1) {
      const { list, page, pages, total, limit } = res?.data;
      dispatch(
        setMassMailRequestsList({
          list,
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
        setMassMailRequestsList({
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

  const handlePageChange = (page: number, limit: any) => {
    refresh(page, filtersData, sortingData, limit);
    let route: any = setPageRoute(
      ORG_ROUTE.MASS_MAIL_REQUESTS,
      paginate.page,
      paginate.limit,
      page,
      limit
    );
    router.push(route);
  };

  const handleDeleteMasMail = async () => {
    setUpdateLoading(true);
    const payload = {
      id: editId,
      org_id: user.org_id,
    };
    const res = await deleteMassMail(deleteQuery, payload);
    if (res?.success === 1) {
      successToast(res?.message);
      handleClose();
      refresh(currentPage, filtersData, sortingData, currentLimit);
    } else {
      serverErrorToast(res);
    }
    setUpdateLoading(false);
  };

  const handleFilterSubmit = (values: any) => {
    const data = {
      search_str: values.searchValue || UNDEFINED,
    };
    setFiltersData(data);
    refresh(1, data);
    router.replace(
      `${ORG_ROUTE.MASS_MAIL_REQUESTS}?search=${
        encodeURIComponent(values.searchValue) || ''
      }&status=${values.status?.id || ''}&search_by=${
        values.searchBy?.id || ''
      }&date=${values.date ? getDateFormat(values.date, 'YYYY-MM-DD') : ''}`
    );
  };

  const handleFilterReset = () => {
    if (!filters) return;
    setFiltersData(UNDEFINED);
    refresh(1);
    router.push(ORG_ROUTE.MASS_MAIL_REQUESTS);
  };

  const handleClose = () => {
    setOpenUpdateStatusModal(!updateStatusModal);
  };

  const STATUS_TEXT_MAP: Record<number, string> = {
    0: 'In Progress',
    1: 'Completed',
    3: 'Process aborted',
    4: 'No Record',
    5: 'Pending',
  };

  const getStatusText = (status: number): string => {
    return STATUS_TEXT_MAP[status] ?? 'Unknown';
  };

  return (
    <PageContainer moduleTitle='Mass Communication' pageTitle='Mail Requests'>
      {updateStatusModal && (
        <ConfirmationModal
          openModal={updateStatusModal}
          title='Decline Confirmation'
          loading={updateLoading}
          toggle={handleClose}
          description='Are you sure that you want to decline this mass email?'
          action={handleDeleteMasMail}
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
            router.push(ORG_ROUTE.MASS_MAIL);
          }}
          minwidth={isMobile ? '100%' : 'fit-content'}
          text='Send Mail'
        />
      </Stack>
      <CustomTable
        col={mailRequestColums}
        handlePageChange={handlePageChange}
        limit={paginate.limit}
        page={paginate?.page}
        totalRecords={paginate?.total}
        totalPages={paginate?.pages}
        pagination={_size(list) === 0 ? false : true}
      >
        {loading ? (
          <TableRowsLoader
            columnNum={_size(mailRequestColums)}
            rowsNum={LIMIT}
          />
        ) : _size(list) === 0 ? (
          <EmptyTable colNum={_size(mailRequestColums)} />
        ) : (
          _map(list, (row, index) => (
            <TableRow key={row.id}>
              <TableCell>{row?.id}</TableCell>
              <TableCell>{row?.request_date}</TableCell>
              <TableCell>{row?.department}</TableCell>
              <TableCell>{row?.location}</TableCell>
              <TableCell>{row?.state}</TableCell>
              <TableCell>{row?.city}</TableCell>
              <TableCell align='center' className='white-space-nowrap'>
                {t(getStatusText(row.status))}
              </TableCell>
              <TableCell>
                {row.status !== 1 ? (
                  <Stack direction={'row'}>
                    <ActionButton
                      icon={<DeclineOutlineSVG />}
                      title='Decline'
                      onClick={() => {
                        setOpenUpdateStatusModal(!updateStatusModal);
                        setEditId(row.id);
                      }}
                    />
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

export default WithRole(MassMailRequest, modulesAccess.massCommunication);
