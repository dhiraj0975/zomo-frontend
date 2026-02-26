// Libraries
import { useState, useEffect, Fragment } from 'react';
import TableBody from '@mui/material/TableBody';
import TableCell from '@mui/material/TableCell';
import TableHead from '@mui/material/TableHead';
import TableRow from '@mui/material/TableRow';
import TableSortLabel from '@mui/material/TableSortLabel';
import Box from '@mui/material/Box';
import Stack from '@mui/material/Stack';
import _map from 'lodash/map';
import _size from 'lodash/size';
import _get from 'lodash/get';
import _includes from 'lodash/includes';
import _find from 'lodash/find';
import _filter from 'lodash/filter';
import _upperCase from 'lodash/upperCase';

// Common Components
import ActionButton from '@/components/Table/actionButton';
import TableContainer from '@/components/Table';
import TableRowsSkeleton from '@/components/Skeleton/tableRowsSkeleton';
import { tableColumns, challengeTableColumn } from './tableColumns';
import DeleteConfirmation from '@/components/Modal/deleteConfirmation';
import QuestionnaireViewModal from './modal/questionnaireViewModal';
import UserDetailsModal from './modal/userDetailsModal';
import ParticipationSummaryModal from './modal/participationSummaryModal';

// Utils
import {
  DATA_NOT_FOUND,
  START_SEARCHING_TO_SEE_RESULTS,
  EMPTY_FIELD,
  ORDER_TYPE,
  EMPTY_STRING,
  NULL,
} from '@common/constants/defaults';
import { updatePageAndRefresh } from '@common/helpers/defaults';
import { useServerToast, useErrorToast } from '@/utils/serverError';
import { REPORT_TYPE } from '@/components/Report/mockData';

// Icons
import { PreviewIcon, DeleteIcon, ViewIcon, UserIcon } from '@/images/table';

// API
import { useApiQueries } from '@/api';
import { endpoints } from '@/api/endpoints';

const actions = ({
  row,
  reportId,
  organizationId,
  setRecordId,
  setOpenModalType,
}: any) => {
  switch (reportId) {
    case REPORT_TYPE.HCP_QUESTIONNAIRE_USERS:
      return (
        <Stack direction='row' alignItems='center' spacing={1.3}>
          <ActionButton
            icon={<PreviewIcon />}
            title='View'
            onClick={() => {
              setRecordId({
                id: row?.questionnaireId,
                org_id: organizationId,
                name: row?.fullName,
              });
              setOpenModalType('questionnaireViewModal');
            }}
          />
          <ActionButton
            icon={<DeleteIcon />}
            title='Delete'
            onClick={() => {
              setRecordId({
                id: row?.questionnaireId,
                org_id: organizationId,
              });
              setOpenModalType('deleteConfirmationModal');
            }}
          />
        </Stack>
      );
    default:
      return (
        <Stack direction='row' alignItems='center' spacing={1.3}>
          <ActionButton
            icon={<UserIcon />}
            title='User Details'
            onClick={() => {
              setRecordId({
                id: row?.userId,
              });
              setOpenModalType('userDetailsModal');
            }}
          />
          <ActionButton
            icon={<ViewIcon />}
            title='Participation Summary'
            onClick={() => {
              setRecordId({
                id: row?.userId,
                orgId: organizationId || row?.orgId,
              });
              setOpenModalType('participationSummaryModal');
            }}
          />
        </Stack>
      );
  }
};

const Table = ({
  loading,
  setTableLoading,
  reportId,
  organizationId,
  filtersFlag,
  reportFilters,
  currentPage,
  currentLimit,
  challengeDetails,
  reportDataList,
  sortingData,
  paginate,
  refresh,
}: any) => {
  const { deleteQuery } = useApiQueries();
  const serverErrorToast = useServerToast();
  const successToast = useErrorToast('success');

  const [page, setPage] = useState(currentPage);
  const [order, setOrder] = useState<any>(ORDER_TYPE.ASC);
  const [orderBy, setOrderBy] = useState(EMPTY_STRING);

  const [recordId, setRecordId] = useState<object | null>(NULL);
  const [openModalType, setOpenModalType] = useState<string | boolean>(
    EMPTY_STRING
  );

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

  const columns = (() => {
    if (reportId === REPORT_TYPE.INCENTIVE) return paginate?.header;

    if (!_includes([REPORT_TYPE.CHALLENGE, REPORT_TYPE.EVENT], reportId))
      return tableColumns[reportId];

    if (reportId === REPORT_TYPE.EVENT)
      return _filter(tableColumns[reportId], (col: any) =>
        _includes(col?.event_type, reportFilters?.eventType?.value)
      );

    const challenge = _find(
      challengeTableColumn,
      (challenge: any) =>
        challenge.challengeType === challengeDetails?.challenge_type
    );

    if (!challenge) return;

    if (
      challengeDetails?.challenge_type === 'H' ||
      challengeDetails?.challenge_type === 'A' ||
      challengeDetails?.challenge_type === 'B'
    ) {
      const bioChallenge = _find(
        challenge.bioChallengeType,
        (bioChallenge: any) =>
          bioChallenge.title === challengeDetails?.bio_challenge_type
      );
      if (bioChallenge) {
        return _filter(
          bioChallenge?.column,
          (col: any) =>
            !(
              (col?.title === 'Team Name' && challengeDetails?.is_team !== 1) ||
              (col?.title === 'Group Name' && challengeDetails?.is_group !== 1)
            )
        );
      } else {
        return _filter(
          challenge?.column,
          (col: any) =>
            !(
              (col?.title === 'Team Name' && challengeDetails?.is_team !== 1) ||
              (col?.title === 'Group Name' && challengeDetails?.is_group !== 1)
            )
        );
      }
    }

    return challenge?.column;
  })();

  const deleteQuestionnaireRecord = async () => {
    setTableLoading(true);
    setOpenModalType(false);
    try {
      const response: any = await deleteQuery(
        endpoints?.report?.healthCheckupReport?.questionnaireDelete,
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
      setTableLoading(false);
      setRecordId(NULL);
      serverErrorToast(response);
    } catch (error) {
      setTableLoading(false);
      setRecordId(NULL);
      return serverErrorToast(error);
    }
  };

  return (
    <Box>
      <DeleteConfirmation
        openModal={openModalType === 'deleteConfirmationModal'}
        toggle={() => setOpenModalType(false)}
        deleteRecord={deleteQuestionnaireRecord}
        setRecordId={setRecordId}
        title='questionnaire user'
      />
      <QuestionnaireViewModal
        openModal={openModalType === 'questionnaireViewModal'}
        toggle={() => setOpenModalType(false)}
        recordId={recordId}
        setRecordId={setRecordId}
      />
      <UserDetailsModal
        openModal={openModalType === 'userDetailsModal'}
        toggle={() => setOpenModalType(false)}
        recordId={recordId}
        setRecordId={setRecordId}
      />
      <ParticipationSummaryModal
        openModal={openModalType === 'participationSummaryModal'}
        toggle={() => setOpenModalType(false)}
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
            {_map(columns, (column: any, index: number) => {
              let minWidthStyled = {
                minWidth: column?.minWidth,
              };
              return (
                <TableCell
                  key={index}
                  align={column?.align}
                  width={column?.width}
                  sx={minWidthStyled}
                >
                  {column.orderBy ? (
                    <TableSortLabel
                      active={orderBy === column.orderBy}
                      direction={orderBy === column.orderBy ? order : 'asc'}
                      onClick={() => handleRequestSort(column.orderBy)}
                    >
                      {reportId === 1 ? column : column?.title}
                    </TableSortLabel>
                  ) : reportId === 1 ? (
                    column
                  ) : (
                    column?.title
                  )}
                </TableCell>
              );
            })}
          </TableRow>
        </TableHead>
        <TableBody>
          {loading ? (
            <TableRowsSkeleton
              columnNum={_size(columns)}
              rowsNum={_size(reportDataList) || 5}
            />
          ) : _size(reportDataList) === 0 ? (
            <TableRow>
              <TableCell colSpan={_size(columns)} align='center'>
                {filtersFlag ? DATA_NOT_FOUND : START_SEARCHING_TO_SEE_RESULTS}
              </TableCell>
            </TableRow>
          ) : (
            _map(reportDataList, (row: any, index: any) => (
              <Fragment key={index}>
                {reportId === REPORT_TYPE.INCENTIVE ? (
                  <TableRow>
                    {_map(row, (col: any, key: number) => (
                      <TableCell key={key}>{col}</TableCell>
                    ))}
                  </TableRow>
                ) : (
                  <TableRow>
                    {_map(columns, (col: any, key: number) => {
                      const cellValue = col?.render
                        ? col?.render(row[col?.key])
                        : _get(row, col?.key) || EMPTY_FIELD;
                      return (
                        <TableCell key={key}>
                          {col?.title === 'Actions'
                            ? actions({
                                row,
                                reportId,
                                organizationId,
                                setRecordId,
                                setOpenModalType,
                              })
                            : cellValue}
                        </TableCell>
                      );
                    })}
                  </TableRow>
                )}
              </Fragment>
            ))
          )}
        </TableBody>
      </TableContainer>
    </Box>
  );
};

export default Table;
