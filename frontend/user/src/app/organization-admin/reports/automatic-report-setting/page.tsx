'use client';

import Button from '@/components/Button';
import PageContainer from '@/components/Container/pageContainer';
import { ORG_ROUTE } from '@/utils/routeConstant';
import { useRouter, useSearchParams } from 'next/navigation';
import { Fragment, useEffect, useState } from 'react';
import ReportFilter from './components/ReportFilter';

import useLangTranslation from '@/contexts/useLangTranslation';
import {
  FREQUENCY_TYPE,
  EMPTY_ARRAY,
  EMPTY_FIELD,
  EMPTY_STRING,
  LIMIT,
  NULL,
  UNDEFINED,
} from '@common/constants/defaults';
import WithRole from '@/utils/withRole';
import CustomTable from '@/components/Table';
import TableRowsLoader from '@/components/Table/tableRowsLoader';
import Stack from '@mui/material/Stack';
import TableCell from '@mui/material/TableCell';
import TableRow from '@mui/material/TableRow';
import CustomizedSwitch from '@/components/Switch/Switch';
import { DeleteSvg, EditSvg } from '@/images/module';
import ActionButton from '@/components/Table/actionButton';
import _size from 'lodash/size';
import _map from 'lodash/map';
import DeleteConfirmationModal from '@/components/Modal/DeleteConfirmation';
import EmptyTable from '@/components/Table/EmptyTable';
import { RootState, useDispatch, useSelector } from '@/redux/store';
import {
  checkIsFilterEmpty,
  setPageRoute,
  getRowNumber,
} from '@common/helpers/defaults';
import { useErrorToast, useServerToast } from '@/utils/serverError';
import useAuth from '@/contexts/useAuth';
import {
  automaticReportPaginate,
  deleteAutomaticReport,
} from '@/redux/actions/oragnizationActions/report';
import {
  setAutomaticReportData,
  setAutomaticReportDataActions,
} from '@/redux/slices/organizationSlices/reportSlice';
import { automaticReportColumns } from '@/utils/tableColumns';
import _find from 'lodash/find';
import _isEmpty from 'lodash/isEmpty';
import ConfirmationModal from '@/components/Modal/ConfirmtionModal';
import { useApiQueries } from '@/api';
import { modulesAccess } from '@/utils/allowRoles';

const weekDays: Record<number, string> = {
  1: 'Monday',
  2: 'Tuesday',
  3: 'Wednesday',
  4: 'Thursday',
  5: 'Friday',
  6: 'Saturday',
  7: 'Sunday',
};

const weekListDayType: Record<number, string> = {
  1: 'First',
  2: 'Second',
  3: 'Third',
  4: 'Fourth',
  5: 'Last',
};

const monthList: Record<number, string> = {
  1: 'January',
  2: 'February',
  3: 'March',
  4: 'April',
  5: 'May',
  6: 'June',
  7: 'July',
  8: 'August',
  9: 'September',
  10: 'October',
  11: 'November',
  12: 'December',
};

const AutomaticReportDownload = () => {
  const { deleteQuery, getPaginationQuery } = useApiQueries();
  useLangTranslation({
    menu: ['OrgAdmin'],
    sub_menu: {
      OrgAdmin: ['Menu', 'Reports'],
    },
  });
  const router = useRouter();
  const { user } = useAuth();
  const [loading, setLoading] = useState(false);
  const [openDeleteModal, setOpenDeleteModal] = useState(false);
  const [deleteLoading, setDeleteLoading] = useState(false);
  const [updateStatusModal, setOpenUpdateStatusModal] = useState(false);
  const [updateLoading, setUpdateLoading] = useState(false);
  const [status, setStatus] = useState<any>(null);
  const [recordId, setRecordId] = useState<any>(null);
  const successToast = useErrorToast('success');
  const serverErrorToast = useServerToast();

  const [sortingData] = useState({
    order: 'DESC',
    order_by: '',
  });
  const [filtersData, setFiltersData] = useState<any>(UNDEFINED);
  const dispatch = useDispatch();
  const {
    automaticReportData: { list, paginate, filters, sorting, refetch },
  } = useSelector((state: RootState) => state.report);

  const searchParams = useSearchParams();
  const paramsPage: any = searchParams.get('page');
  const currentPage = paramsPage === NULL ? 1 : parseInt(paramsPage);
  const paramsLimit: any = searchParams.get('limit');
  const currentLimit = paramsLimit === NULL ? LIMIT : parseInt(paramsLimit);

  const setDefaultFilters = () => {
    const filters: any = {
      report: searchParams.get('report') || UNDEFINED,
      frequency: searchParams.get('frequency') || UNDEFINED,
      status: searchParams.get('status') || UNDEFINED,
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
    const payload = {
      page,
      limit,
      org_id: user?.org_id,
      ...filters,
      ...sorting,
    };
    setLoading(true);
    const res = await automaticReportPaginate(getPaginationQuery, payload);
    if (res?.success === 1) {
      dispatch(
        setAutomaticReportData({
          list: res?.data?.list,
          paginate: {
            page: res?.data?.page,
            pages: res?.data?.pages,
            limit: res?.data?.limit,
            total: res?.data?.total,
          },
          filters: filters ? true : false,
          sorting: sorting,
          refetch: false,
        })
      );
    } else {
      dispatch(
        setAutomaticReportData({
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
      ORG_ROUTE.AUTOMATIC_REPORT_SETTING,
      paginate.page,
      paginate.limit,
      page,
      limit
    );
    router.push(route);
  };

  const handleFilterSubmit = (values: any) => {
    const data = {
      report: values.report?.id || UNDEFINED,
      frequency: values.frequency?.id || UNDEFINED,
      status: values.status?.id !== 'all' ? values.status?.id : UNDEFINED,
    };
    setFiltersData(data);
    refresh(1, data);
    router.replace(
      `${ORG_ROUTE.AUTOMATIC_REPORT_SETTING}?report=${
        data?.report || ''
      }&frequency=${data?.frequency || ''}&status=${data?.status || ''}`
    );
  };

  const handleFilterReset = () => {
    if (!filters) {
      return;
    }
    setFiltersData(UNDEFINED);
    refresh(1);
    router.replace(ORG_ROUTE.AUTOMATIC_REPORT_SETTING);
  };

  const handleActivationStatus = async (id: number, status: boolean) => {
    const payload = {
      id: id,
      status: status ? 0 : 1,
    };
    setOpenUpdateStatusModal(false);
    dispatch(
      setAutomaticReportDataActions({
        actionName: 'update',
        id: id,
        fieldName: 'status',
        newValues: status ? 0 : 1,
      })
    );
    const res = await deleteAutomaticReport(deleteQuery, payload);
    if (res?.success === 1) {
      successToast(res?.message);
    } else {
      serverErrorToast(res);
    }
  };

  const handleDeleteReport = async () => {
    setDeleteLoading(true);
    const res = await deleteAutomaticReport(deleteQuery, {
      id: recordId,
      status: 2,
    });
    if (res?.success === 1) {
      refresh(1);
      successToast(res?.message);
      router.replace(ORG_ROUTE.AUTOMATIC_REPORT_SETTING);
    } else {
      serverErrorToast(res);
    }
    setDeleteLoading(false);
    setOpenDeleteModal(!openDeleteModal);
  };

  const setDefaultReportType: Record<number, string> = {
    1: 'All Campaign',
    2: 'All Plan',
    3: 'All Challenge',
    5: 'All Documents',
    6: 'All Videos',
    8: 'All Events',
    11: 'All Events',
    14: 'All Campaign',
    15: 'All Forms',
  };

  const setReportType = (data: any) => {
    const keys = ['title', 'name', 'quiz_name', 'campaign_name'];
    return _map(data, (item) => {
      const key: string | any = _find(keys, (k) => item[k]);
      return key ? item[key] : 'title';
    }).join(', ');
  };

  const getFrequencyDetails = (data: any, mapping: any) => {
    return data
      ?.map((item: any) => mapping[item] || '')
      .filter(Boolean)
      .join(', ');
  };

  const frequencyData = (row: any) => {
    const {
      frequency_type: type,
      monthly_basis,
      weekly_days,
      monthly_date_basis,
      monthly_basis_type,
      monthly_basis_day,
      year_basis_day,
      year_basis_month,
    } = row;
    let frequency = EMPTY_STRING;
    let frequencyDetails = EMPTY_STRING;
    switch (type) {
      case FREQUENCY_TYPE.DAILY: // Daily
        frequency = 'Daily';
        break;
      case FREQUENCY_TYPE.WEEKLY: // Weekly
      case FREQUENCY_TYPE.BI_WEEKLY: // Bi-weekly
        frequency = type === FREQUENCY_TYPE.WEEKLY ? 'Weekly' : 'Bi-weekly';
        const weekValues = weekly_days?.split(',') || [];
        const days = getFrequencyDetails(weekValues, weekDays);
        frequencyDetails = days ? `( Days: ${days} )` : EMPTY_STRING;
        break;
      case FREQUENCY_TYPE.MONTHLY: // Monthly
        frequency = 'Monthly';
        if (monthly_basis === 1) {
          const day = monthly_date_basis || EMPTY_STRING;
          frequencyDetails = day ? `( Day: ${day} )` : EMPTY_STRING;
        } else if (monthly_basis === 2) {
          const type = weekListDayType[monthly_basis_type];
          const day = weekDays[monthly_basis_day];
          frequencyDetails =
            type || day ? `( Type: ${type}, Day: ${day} )` : EMPTY_STRING;
        }
        break;
      case FREQUENCY_TYPE.YEARLY: // Yearly
        const day = year_basis_day || EMPTY_STRING;
        const month = monthList[year_basis_month] || EMPTY_STRING;
        frequency = 'Yearly';
        frequencyDetails =
          day || month ? `( Day: ${day}, Month: ${month} )` : EMPTY_STRING;
        break;
      default:
        frequency = EMPTY_STRING;
    }
    const details = (
      <Fragment>
        {frequency}
        <br />
        {frequencyDetails}
      </Fragment>
    );
    return !frequency && !frequencyDetails ? EMPTY_FIELD : details;
  };

  return (
    <Fragment>
      <ConfirmationModal
        openModal={updateStatusModal}
        title='Change Status Confirmation'
        loading={updateLoading}
        toggle={() => setOpenUpdateStatusModal(!updateStatusModal)}
        description='Are you sure that you want to change status for this report?'
        action={() => {
          handleActivationStatus(recordId, status);
        }}
      />
      <DeleteConfirmationModal
        openModal={openDeleteModal}
        content={'Are you sure you want to delete this default template?'}
        loading={deleteLoading}
        toggle={() => setOpenDeleteModal(!openDeleteModal)}
        deleteRecord={handleDeleteReport}
      />
      <PageContainer moduleTitle='Automatic Report' pageTitle='Report Settings'>
        <Stack
          direction={{ xs: 'column', md: 'row' }}
          justifyContent={'space-between'}
          gap={'16px'}
        >
          <ReportFilter
            handleSubmit={handleFilterSubmit}
            handleReset={handleFilterReset}
          />
          <Button
            onClick={() => {
              router.push(ORG_ROUTE.ADD_AUTOMATIC_REPORT);
            }}
            minwidth={'fit-content'}
            text='Add Report'
          />
        </Stack>
        <CustomTable
          col={automaticReportColumns}
          handlePageChange={handlePageChange}
          limit={paginate.limit}
          page={paginate.page}
          totalRecords={paginate.total}
          totalPages={paginate.pages}
          pagination={true}
        >
          {loading ? (
            <TableRowsLoader
              columnNum={_size(automaticReportColumns)}
              rowsNum={LIMIT}
            />
          ) : _size(list) === 0 ? (
            <EmptyTable colNum={_size(automaticReportColumns)} />
          ) : (
            _map(list, (row, index) => (
              <TableRow key={row.id}>
                <TableCell>
                  {getRowNumber(index, paginate.page, paginate.limit)}
                </TableCell>
                <TableCell>{row?.report_name}</TableCell>
                <TableCell>
                  {_size(row?.f_module_items_value) > 0
                    ? setReportType(row?.f_module_items_value)
                    : setDefaultReportType[row?.module_id] || EMPTY_FIELD}
                </TableCell>
                <TableCell>{frequencyData(row)}</TableCell>
                <TableCell>
                  <CustomizedSwitch
                    defaultChecked={row?.status === 1 ? true : false}
                    onChange={() => {
                      setRecordId(row.id);
                      setStatus(row.status);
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
                        setRecordId(row.id);
                        setOpenDeleteModal(!openDeleteModal);
                      }}
                    />
                    <ActionButton
                      icon={<EditSvg />}
                      title='Edit'
                      link={`${ORG_ROUTE.ADD_AUTOMATIC_REPORT}/${row.id}`}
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

export default WithRole(AutomaticReportDownload, modulesAccess.reports);
