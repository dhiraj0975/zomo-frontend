// Libraries
import { useState, useEffect } from 'react';
import TableBody from '@mui/material/TableBody';
import TableCell from '@mui/material/TableCell';
import TableHead from '@mui/material/TableHead';
import TableRow from '@mui/material/TableRow';
import TableSortLabel from '@mui/material/TableSortLabel';
import Box from '@mui/material/Box';
import Stack from '@mui/material/Stack';
import _map from 'lodash/map';
import _size from 'lodash/size';
import _upperCase from 'lodash/upperCase';

// Common Components
import TableContainer from '@/components/Table';
import TableRowsSkeleton from '@/components/Skeleton/tableRowsSkeleton';
import ActionButton from '@/components/Table/actionButton';
import DeleteConfirmation from '@/components/Modal/deleteConfirmation';
import QuestionnaireViewModal from './questionnaireViewModal';
import { CustomTableCell } from '@/styles/common';

// Utils
import {
  DATA_NOT_FOUND,
  START_SEARCHING_TO_SEE_RESULTS,
  ORDER_TYPE,
  EMPTY_STRING,
  EMPTY_FIELD,
  NULL,
} from '@common/constants/defaults';
import { questionnaireUserColumns } from '@/utils/tableColumns';
import {
  updatePageAndRefresh,
  getUserFullName,
} from '@common/helpers/defaults';
import { setDateFormat } from '@common/helpers/date';
import { useServerToast, useErrorToast } from '@/utils/serverError';

// Icons
import { PreviewIcon, DeleteIcon } from '@/images/table';

// API
import { useApiQueries } from '@/api';
import { endpoints } from '@/api/endpoints';

const Table = ({
  selectedOrganizationId,
  loading,
  filtersFlag,
  currentPage,
  currentLimit,
  reportDataList,
  sortingData,
  paginate,
  refresh,
  setLoading,
}: any) => {
  const { deleteQuery } = useApiQueries();
  const serverErrorToast = useServerToast();
  const successToast = useErrorToast('success');

  const [page, setPage] = useState(currentPage);
  const [order, setOrder] = useState<any>(ORDER_TYPE.ASC);
  const [orderBy, setOrderBy] = useState(EMPTY_STRING);

  const [recordId, setRecordId] = useState<object | null>(NULL);
  const [deleteConfirmationModal, setDeleteConfirmationModal] = useState(false);
  const [questionnaireViewModal, setQuestionnaireViewModal] = useState(false);

  useEffect(() => {
    setPage(currentPage);
  }, [currentPage]);

  const handleRequestSort = (property: string) => {
    const isAsc = orderBy === property && order === ORDER_TYPE.ASC;
    setOrder(isAsc ? ORDER_TYPE.DESC : ORDER_TYPE.ASC);
    setOrderBy(property);
    refresh(
      currentPage,
      {
        order: isAsc ? _upperCase(ORDER_TYPE.DESC) : _upperCase(ORDER_TYPE.ASC),
        order_by: property,
      },
      currentLimit
    );
  };

  const handlePageChange = (value: number, limit: number) => {
    if (value === currentPage && limit === currentLimit) return;
    const pagesSize = Math.ceil(paginate?.total / limit);
    const newPage = currentPage > pagesSize ? 1 : value;
    setPage(newPage);
    refresh(newPage, sortingData, limit);
  };

  const deleteRecord = async () => {
    setLoading(true);
    setDeleteConfirmationModal(!deleteConfirmationModal);
    try {
      const response: any = await deleteQuery(
        endpoints?.healthCheckupProgram?.additional?.questionnaireUsers?.delete,
        recordId
      );
      if (response?.data?.success) {
        successToast('Questionnaire user has been deleted successfully.');
        setRecordId(NULL);
        return updatePageAndRefresh(
          currentPage,
          reportDataList,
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

  return (
    <Box>
      <DeleteConfirmation
        openModal={deleteConfirmationModal}
        toggle={() => setDeleteConfirmationModal(!deleteConfirmationModal)}
        deleteRecord={deleteRecord}
        setRecordId={setRecordId}
        title='questionnaire user'
      />
      <QuestionnaireViewModal
        openModal={questionnaireViewModal}
        toggle={() => setQuestionnaireViewModal(!questionnaireViewModal)}
        recordId={recordId}
        setRecordId={setRecordId}
      />
      <TableContainer
        page={page}
        paginate={paginate}
        handlePageChange={handlePageChange}
      >
        <TableHead>
          <TableRow>
            {_map(questionnaireUserColumns, (column: any, index: number) => (
              <CustomTableCell key={index} columnMinWidth={column?.minWidth}>
                {column.orderBy ? (
                  <TableSortLabel
                    active={orderBy === column.orderBy}
                    direction={orderBy === column.orderBy ? order : 'asc'}
                    onClick={() => handleRequestSort(column.orderBy)}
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
              columnNum={_size(questionnaireUserColumns)}
              rowsNum={_size(reportDataList) || 5}
            />
          ) : _size(reportDataList) === 0 ? (
            <TableRow>
              <TableCell
                colSpan={_size(questionnaireUserColumns)}
                align='center'
              >
                {filtersFlag ? DATA_NOT_FOUND : START_SEARCHING_TO_SEE_RESULTS}
              </TableCell>
            </TableRow>
          ) : (
            _map(reportDataList, (list: any, index: any) => (
              <TableRow key={index}>
                <TableCell>{list?.organization}</TableCell>
                <TableCell>{list?.code}</TableCell>
                <TableCell>{list?.firstName}</TableCell>
                <TableCell>{list?.lastName}</TableCell>
                <TableCell>{list?.email}</TableCell>
                <TableCell>{list?.wpn || EMPTY_FIELD}</TableCell>
                <TableCell>{list?.hpn || EMPTY_FIELD}</TableCell>
                <TableCell>{list?.questionnaireDate}</TableCell>
                <TableCell>
                  <Stack direction='row' alignItems='center' spacing={1.3}>
                    <ActionButton
                      icon={<PreviewIcon />}
                      title='View'
                      onClick={() => {
                        setRecordId({
                          id: list?.questionnaireId,
                          org_id: selectedOrganizationId,
                          name: list?.fullName,
                        });
                        setQuestionnaireViewModal(!questionnaireViewModal);
                      }}
                    />
                    <ActionButton
                      icon={<DeleteIcon />}
                      title='Delete'
                      onClick={() => {
                        setRecordId({
                          id: list?.questionnaireId,
                          org_id: selectedOrganizationId,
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
