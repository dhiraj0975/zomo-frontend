// Libraries
import { Fragment } from 'react';
import TableBody from '@mui/material/TableBody';
import TableCell from '@mui/material/TableCell';
import TableHead from '@mui/material/TableHead';
import TableRow from '@mui/material/TableRow';
import _map from 'lodash/map';
import _size from 'lodash/size';
import _includes from 'lodash/includes';

// Common Components
import TableContainer from '@/components/Table';
import TableRowsSkeleton from '@/components/Skeleton/tableRowsSkeleton';

// Utils
import { REPORT_TYPE } from '@/components/Report/mockData';

const QuestionSummary = ({ reportId, loading, detailsReport }: any) => {
  const details =
    reportId === REPORT_TYPE.HEALTH
      ? detailsReport?.EHA_data
      : detailsReport?.HRA_assessment;

  return _map(details, (list: any, index: any) => (
    <TableContainer
      marginBottom={index !== _size(details) - 1 ? 15 : 0}
      key={index}
    >
      <TableHead>
        <TableRow>
          <TableCell
            width='70%'
            sx={{
              whiteSpace: 'normal !important',
            }}
          >
            {list?.question}
          </TableCell>
          <TableCell width='15%'>Count</TableCell>
          <TableCell width='15%'>Percentage(%)</TableCell>
        </TableRow>
      </TableHead>
      <TableBody>
        {loading ? (
          <TableRowsSkeleton columnNum={3} rowsNum={_size(details) || 5} />
        ) : (
          <Fragment>
            {_map(list?.options, (option: any, index: any) => (
              <TableRow key={index}>
                <TableCell>{option?.option}</TableCell>
                <TableCell>{option?.count}</TableCell>
                <TableCell>{option?.percentage}</TableCell>
              </TableRow>
            ))}
            <TableRow>
              <TableCell>Total</TableCell>
              <TableCell>{list?.count || list?.total_users || 0}</TableCell>
              <TableCell>
                {list?.percentage || list?.total_percentage || 0}
              </TableCell>
            </TableRow>
          </Fragment>
        )}
      </TableBody>
    </TableContainer>
  ));
};

export default QuestionSummary;
