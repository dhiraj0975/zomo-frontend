import CustomTable from '@/components/Table';
import TableRowsLoader from '@/components/Table/tableRowsLoader';
import { Fragment, useState } from 'react';
import _map from 'lodash/map';
import _size from 'lodash/size';
import _isEmpty from 'lodash/isEmpty';
import _find from 'lodash/find';
import _filter from 'lodash/filter';
import _includes from 'lodash/includes';
import Stack from '@mui/material/Stack';
import TableCell from '@mui/material/TableCell';
import TableRow from '@mui/material/TableRow';
import { EMPTY_FIELD, NULL } from '@common/constants/defaults';
import Typography from '@mui/material/Typography';
import {
  covidReportColumns,
  emotionalwellbeingReportColumns,
  eventReportColumns,
  fitnessVideoReportColumns,
  quicklinkReportColumns,
  reimbursementReportColumns,
  surveyReportColumns,
  challengeReportColumns,
  quizReportColumns,
} from '@/utils/tableColumns';
import { useSelector } from '@/redux/store';
import Filter from '@/components/Filter';
import { FormikProps } from 'formik';
import Button from '@/components/Button';
import EmptyTable from '@/components/Table/EmptyTable';
import _get from 'lodash/get';

const notesList = [
  {
    id: 1,
    note: 'MR : Met Requirements?',
  },
  {
    id: 2,
    note: 'TP : Total Points.',
  },
];

const FilteredDataTable = ({
  downloadLoading,
  tableLoading,
  reportModule,
  formik,
  filtersData,
  handleReportDownload,
}: {
  downloadLoading: boolean;
  tableLoading: boolean;
  reportModule: string;
  formik: FormikProps<any>;
  filtersData: any;
  handleReportDownload: (values: any, type: number) => void;
}) => {
  const {
    reportTableData: { challengeDetails, list, paginate, headerList },
  } = useSelector((state) => state.report);

  const [filterSearch, setFilterSearch] = useState<any>(NULL);

  const handlePageChange = (page: number, limit: any) => {
    let values = {
      ...formik.values,
      page: page,
      limit: limit,
    };
    if (filterSearch !== null) {
      values = {
        ...formik.values,
        searchValue: filterSearch?.searchValue || '',
        page: page,
        limit: limit,
      };
    }

    handleReportDownload(values, 1);
  };

  const getColData = (reportModule: string) => {
    switch (reportModule) {
      case 'covid19':
        return covidReportColumns;
      case 'quicklink':
        return quicklinkReportColumns;
      case 'fitnessvideo':
        return fitnessVideoReportColumns;
      case 'emotionalwellbeing':
        return emotionalwellbeingReportColumns;
      case 'reimbursement':
        return reimbursementReportColumns;
      case 'survey':
        return surveyReportColumns;
      case 'event':
        return _filter(eventReportColumns, (col: any) =>
          _includes(col?.event_type, filtersData?.event_type)
        );
      case 'quiz':
        return quizReportColumns;
      case 'challenge':
        const challenge = _find(
          challengeReportColumns,
          (challenge: any) =>
            challenge?.challengeType === challengeDetails?.challenge_type
        );
        if (
          challengeDetails?.challenge_type === 'H' ||
          challengeDetails?.challenge_type === 'A' ||
          challengeDetails?.challenge_type === 'B'
        ) {
          const bioChallenge = _find(
            challenge?.bioChallengeType,
            (bioChallenge: any) =>
              bioChallenge?.title === challengeDetails?.bio_challenge_type
          );
          if (bioChallenge) {
            return _filter(
              bioChallenge?.column,
              (col: any) =>
                !(
                  (col?.title === 'Team Name' &&
                    challengeDetails?.is_team !== 1) ||
                  (col?.title === 'Group Name' &&
                    challengeDetails?.is_group !== 1)
                )
            );
          } else {
            return _filter(
              challenge?.column,
              (col: any) =>
                !(
                  (col?.title === 'Team Name' &&
                    challengeDetails?.is_team !== 1) ||
                  (col?.title === 'Group Name' &&
                    challengeDetails?.is_group !== 1)
                )
            );
          }
        }
        return challenge?.column;
      case 'incentive':
        return headerList;
      default:
        return;
    }
  };

  const handleFilterSubmit = (values: any) => {
    const newValues = {
      ...formik.values,
      ...values,
      page: 1,
      limit: paginate.limit,
    };
    setFilterSearch(values);
    handleReportDownload(newValues, 1);
  };

  const handleFilterResetSubmit = () => {
    const newValues = {
      ...formik.values,
      page: 1,
      limit: paginate.limit,
    };
    setFilterSearch(NULL);
    handleReportDownload(newValues, 1);
  };

  return (
    <Fragment>
      {reportModule === 'incentive' &&
        _map(notesList, (item: any) => (
          <Typography key={item?.id}>
            {item?.id}. {item?.note}
          </Typography>
        ))}
      <Stack
        direction={{ xs: 'column', md: 'row' }}
        justifyContent={
          reportModule === 'campaignannual' ? 'flex-end' : 'space-between'
        }
        gap={'16px'}
      >
        {reportModule !== 'campaignannual' && (
          <Filter
            challengeDetails={challengeDetails}
            isShowSearchBy={reportModule === 'challenge'}
            handleSubmit={handleFilterSubmit}
            handleReset={handleFilterResetSubmit}
            customClearButtonText='Reset'
          />
        )}
        <Button
          onClick={() => handleReportDownload(filtersData, 2)}
          loading={downloadLoading}
          minwidth={'fit-content'}
          text={
            reportModule === 'incentive' ? 'Report Request' : 'Download Report'
          }
        />
      </Stack>
      <CustomTable
        col={getColData(reportModule)}
        handlePageChange={handlePageChange}
        pagination={true}
        page={paginate?.page}
        totalRecords={paginate?.total}
        totalPages={paginate?.pages}
        limit={paginate?.limit}
        // minWidth={''}
      >
        {tableLoading ? (
          <TableRowsLoader
            columnNum={_size(getColData(reportModule))}
            rowsNum={_size(list) || 5}
          />
        ) : _isEmpty(list) ? (
          <EmptyTable colNum={_size(getColData(reportModule))} />
        ) : (
          _map(list, (row, index) => {
            return (
              <Fragment key={index}>
                {reportModule === 'incentive' ? (
                  <TableRow>
                    {_map(row, (col: any, key: number) => (
                      <TableCell key={key}>{col}</TableCell>
                    ))}
                  </TableRow>
                ) : (
                  <TableRow>
                    {_map(getColData(reportModule), (col: any, index) => {
                      const cellValue = col.render
                        ? col?.render(row[col.key])
                        : _get(row, col?.key) || EMPTY_FIELD;
                      return (
                        <TableCell key={index} style={col?.style}>
                          {cellValue}
                        </TableCell>
                      );
                    })}
                  </TableRow>
                )}
              </Fragment>
            );
          })
        )}
      </CustomTable>
    </Fragment>
  );
};

export default FilteredDataTable;
