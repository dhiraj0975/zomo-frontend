// Libraries
import { useState, Fragment } from 'react';
import TableBody from '@mui/material/TableBody';
import TableCell from '@mui/material/TableCell';
import TableHead from '@mui/material/TableHead';
import TableRow from '@mui/material/TableRow';
import TableSortLabel from '@mui/material/TableSortLabel';
import Box from '@mui/material/Box';
import Stack from '@mui/material/Stack';
import _map from 'lodash/map';
import _size from 'lodash/size';
import _find from 'lodash/find';

// Common Components
import Switch from '@/components/Switch';
import TableContainer from '@/components/Table';
import TableRowsSkeleton from '@/components/Skeleton/tableRowsSkeleton';
import ActionButton from '@/components/Table/actionButton';
import ChangeStatusModal from '@/components/Modal/changeStatusModal';
import DeleteConfirmation from '@/components/Modal/deleteConfirmation';
import { CustomTableCell } from '@/styles/common';

// Utils
import {
  FREQUENCY_TYPE,
  EMPTY_FIELD,
  DATA_NOT_FOUND,
  START_SEARCHING_TO_SEE_RESULTS,
  EMPTY_STRING,
  NULL,
} from '@common/constants/defaults';
import { automaticReportColumns } from '@/utils/tableColumns';
import { updatePageAndRefresh, getRowNumber } from '@common/helpers/defaults';
import { useServerToast, useErrorToast } from '@/utils/serverError';
import { useTableControls } from '@/utils/useTableControls';

// Icons
import { EditIcon, DeleteIcon } from '@/images/table';

// API
import { useApiQueries } from '@/api';
import { endpoints } from '@/api/endpoints';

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

const Table = ({
  loading,
  filtersFlag,
  currentPage,
  currentLimit,
  automaticReportList,
  sortingData,
  paginate,
  refresh,
  setLoading,
  setAutomaticReportListActions,
}: any) => {
  const { deleteQuery } = useApiQueries();
  const serverErrorToast = useServerToast();
  const successToast = useErrorToast('success');

  const [recordId, setRecordId] = useState<object | null | any>(NULL);
  const [changeStatusModal, setChangeStatusModal] = useState(false);
  const [deleteConfirmationModal, setDeleteConfirmationModal] = useState(false);

  const { page, order, orderBy, handleSort, handlePageChange } =
    useTableControls({
      currentPage,
      currentLimit,
      sortingData,
      totalCount: paginate?.total,
      refresh,
      basePath: '/report/automatic-report-setting',
    });

  const deleteRecord = async () => {
    setLoading(true);
    setDeleteConfirmationModal(!deleteConfirmationModal);
    try {
      const response: any = await deleteQuery(
        endpoints?.report?.automaticReport?.delete,
        recordId
      );
      if (response?.data?.success) {
        successToast('Automatic report has been deleted successfully.');
        setRecordId(NULL);
        return updatePageAndRefresh(
          currentPage,
          automaticReportList,
          currentLimit,
          sortingData,
          handlePageChange,
          refresh
        );
      }
      setLoading(false);
      setRecordId(NULL);
      serverErrorToast(response);
    } catch (error) {
      setLoading(false);
      setRecordId(NULL);
      return serverErrorToast(error);
    }
  };

  const changeStatus = async () => {
    setChangeStatusModal(!changeStatusModal);
    setAutomaticReportListActions({
      actionName: 'update',
      id: recordId?.id,
      fieldName: 'status',
      newValues: recordId?.status,
    });
    try {
      const response: any = await deleteQuery(
        endpoints?.report?.automaticReport?.delete,
        recordId
      );
      if (response?.data?.success) {
        successToast(
          `Automatic report is ${
            recordId?.status === 1 ? 'activated' : 'deactivated'
          } successfully.`
        );
        return setRecordId(NULL);
      }
      setRecordId(NULL);
      serverErrorToast(response);
    } catch (error) {
      setRecordId(NULL);
      return serverErrorToast(error);
    }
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
    <Box>
      <ChangeStatusModal
        openModal={changeStatusModal}
        toggle={() => setChangeStatusModal(!changeStatusModal)}
        changeStatus={changeStatus}
        setRecordId={setRecordId}
        title='report'
      />
      <DeleteConfirmation
        openModal={deleteConfirmationModal}
        toggle={() => setDeleteConfirmationModal(!deleteConfirmationModal)}
        deleteRecord={deleteRecord}
        setRecordId={setRecordId}
        title='report'
      />
      <TableContainer
        page={page}
        paginate={paginate}
        handlePageChange={handlePageChange}
      >
        <TableHead>
          <TableRow>
            {_map(automaticReportColumns, (column: any, index: number) => (
              <CustomTableCell
                key={index}
                align={column?.align}
                columnMinWidth={column?.minWidth}
              >
                {column.orderBy ? (
                  <TableSortLabel
                    active={orderBy === column.orderBy}
                    direction={orderBy === column.orderBy ? order : 'asc'}
                    onClick={() => handleSort(column.orderBy)}
                  >
                    {column.title}
                  </TableSortLabel>
                ) : (
                  column.title
                )}
              </CustomTableCell>
            ))}
          </TableRow>
        </TableHead>
        <TableBody>
          {loading ? (
            <TableRowsSkeleton
              columnNum={_size(automaticReportColumns)}
              rowsNum={_size(automaticReportList) || 5}
            />
          ) : _size(automaticReportList) === 0 ? (
            <TableRow>
              <TableCell colSpan={_size(automaticReportColumns)} align='center'>
                {filtersFlag ? DATA_NOT_FOUND : START_SEARCHING_TO_SEE_RESULTS}
              </TableCell>
            </TableRow>
          ) : (
            _map(automaticReportList, (list: any, index: any) => (
              <TableRow key={index}>
                <TableCell>{getRowNumber(index, page, currentLimit)}</TableCell>
                <TableCell>{list?.company?.company_name}</TableCell>
                <TableCell>{list?.report_name}</TableCell>
                <TableCell>
                  {_size(list?.f_module_items_value) > 0
                    ? setReportType(list?.f_module_items_value)
                    : setDefaultReportType[list?.module_id] || EMPTY_FIELD}
                </TableCell>
                <TableCell>{frequencyData(list)}</TableCell>
                <TableCell>
                  <Stack
                    direction='row'
                    justifyContent='center'
                    alignItems='center'
                  >
                    <Switch
                      defaultChecked={list?.status === 1 ? true : false}
                      onChange={() => {
                        setRecordId({
                          id: list?.id,
                          status: list?.status === 1 ? 0 : 1,
                        });
                        setChangeStatusModal(!changeStatusModal);
                      }}
                    />
                  </Stack>
                </TableCell>
                <TableCell>
                  <Stack direction='row' alignItems='center' spacing={1.3}>
                    <ActionButton
                      path={`/report/automatic-report-setting/add-report/${list?.id}`}
                      icon={<EditIcon />}
                      title='Edit'
                    />
                    <ActionButton
                      icon={<DeleteIcon />}
                      title='Delete'
                      onClick={() => {
                        setRecordId({
                          id: list?.id,
                          status: 2,
                        });
                        setDeleteConfirmationModal(!deleteConfirmationModal);
                      }}
                    />
                  </Stack>
                </TableCell>
              </TableRow>
            ))
          )}
        </TableBody>
      </TableContainer>
    </Box>
  );
};

export default Table;
