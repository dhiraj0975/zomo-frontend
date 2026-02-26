// Libraries
import TableBody from '@mui/material/TableBody';
import TableCell from '@mui/material/TableCell';
import TableHead from '@mui/material/TableHead';
import TableRow from '@mui/material/TableRow';
import TableSortLabel from '@mui/material/TableSortLabel';
import Stack from '@mui/material/Stack';
import _get from 'lodash/get';
import _map from 'lodash/map';
import _size from 'lodash/size';
import _includes from 'lodash/includes';

// Common Components
import TableContainer from '@/components/Table';
import TableRowsSkeleton from '@/components/Skeleton/tableRowsSkeleton';
import ActionButton from '@/components/Table/actionButton';

// Utils
import { DATA_NOT_FOUND, EMPTY_FIELD } from '@common/constants/defaults';
import { reportDownloadColumns } from '@/utils/tableColumns';
import { downloadDocument } from '@common/helpers/document';
import { REPORT_TYPE } from '@/components/Report/mockData';
import { useServerToast } from '@/utils/serverError';
import { useTableControls } from '@/utils/useTableControls';

// Icons
import { DownloadIcon } from '@/images/table';

// API
import { useApiQueries } from '@/api';
import { endpoints } from '@/api/endpoints';

const Table = ({
  selectedReports,
  loading,
  filtersFlag,
  currentPage,
  currentLimit,
  reportDownloadList,
  sortingData,
  paginate,
  refresh,
  setReportDownloadListActions,
}: any) => {
  const { addUpdateQuery } = useApiQueries();
  const serverErrorToast = useServerToast();

  const { page, order, orderBy, handleSort, handlePageChange } =
    useTableControls({
      currentPage,
      currentLimit,
      sortingData,
      totalCount: paginate?.total,
      refresh,
      basePath: '/report/report-download',
    });

  const updateDownloadCount = async (id: number) => {
    try {
      const response: any = await addUpdateQuery(
        endpoints?.report.updateDownloadCount,
        {
          id,
        }
      );
      if (response?.data?.success) {
        return setReportDownloadListActions({
          actionName: 'download',
          id: id,
          fieldName: 'total_download',
        });
      }
      serverErrorToast(response);
    } catch (error) {
      return serverErrorToast(error);
    }
  };

  const columns = reportDownloadColumns[selectedReports];

  return (
    <TableContainer
      page={page}
      paginate={paginate}
      handlePageChange={handlePageChange}
    >
      <TableHead>
        <TableRow>
          {_map(columns, (column: any, index: number) => (
            <TableCell key={index} align={column?.align} width={column?.width}>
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
            </TableCell>
          ))}
        </TableRow>
      </TableHead>
      <TableBody>
        {loading ? (
          <TableRowsSkeleton
            columnNum={_size(columns)}
            rowsNum={_size(reportDownloadList) || 5}
          />
        ) : _size(reportDownloadList) === 0 ? (
          <TableRow>
            <TableCell colSpan={_size(columns)} align='center'>
              {filtersFlag
                ? DATA_NOT_FOUND
                : 'Please Select Report From Filters To View Requested Reports'}
            </TableCell>
          </TableRow>
        ) : (
          _map(reportDownloadList, (row: any, index: any) => (
            <TableRow key={index}>
              {_map(columns, (col: any, key: number) => {
                const value = _get(row, col?.key);
                const isFileCol = _includes(['file', 'file_name'], col?.key);
                const isHraCohort = selectedReports === REPORT_TYPE.HRA_COHORT;
                const canDownload =
                  value && (!isHraCohort || row?.status === 1);
                let cellValue: any = EMPTY_FIELD;
                if (isFileCol) {
                  if (canDownload) {
                    cellValue = (
                      <Stack
                        direction='row'
                        justifyContent='center'
                        alignItems='center'
                      >
                        <ActionButton
                          icon={<DownloadIcon />}
                          title='Download'
                          onClick={() => {
                            if (selectedReports === REPORT_TYPE.ANNUAL_COHORT) {
                              updateDownloadCount(row?.id);
                            }
                            downloadDocument(
                              selectedReports === REPORT_TYPE.ANNUAL_COHORT
                                ? 17
                                : 7,
                              value
                            );
                          }}
                        />
                      </Stack>
                    );
                  }
                } else if (col?.render) {
                  cellValue = col.render(value, row);
                } else {
                  cellValue = value || EMPTY_FIELD;
                }
                return (
                  <TableCell key={key} align={col?.align}>
                    {cellValue}
                  </TableCell>
                );
              })}
            </TableRow>
          ))
        )}
      </TableBody>
    </TableContainer>
  );
};

export default Table;
