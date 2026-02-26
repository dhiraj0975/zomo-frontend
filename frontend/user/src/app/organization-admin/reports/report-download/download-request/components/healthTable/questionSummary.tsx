// Libraries
import { Fragment } from 'react';
import TableCell from '@mui/material/TableCell';
import TableRow from '@mui/material/TableRow';
import Box from '@mui/material/Box';
import _map from 'lodash/map';
import _size from 'lodash/size';

// Common Components
import CustomTable from '@/components/Table';
import TableRowsLoader from '@/components/Table/tableRowsLoader';
import { useTranslation } from '@/contexts/LangContext';

const QuestionSummary = ({ loading, detailsReport }: any) => {
  const { t } = useTranslation();

  const details =
    _size(detailsReport?.EHA_data) !== 0
      ? detailsReport?.EHA_data
      : detailsReport?.HRA_assessment;

  return _map(details, (list: any, index: any) => (
    <Box marginBottom={index !== _size(details) - 1 ? 1 : 0} key={index}>
      <CustomTable
        pagination={false}
        col={[
          {
            title: list?.question,
            style: { width: '70%', whiteSpace: 'normal !important' },
          },
          {
            title: 'Count',
            style: { width: '15%' },
          },
          {
            title: 'Percentage(%)',
            style: { width: '15%' },
          },
        ]}
      >
        {loading ? (
          <TableRowsLoader columnNum={3} rowsNum={_size(details) || 5} />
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
              <TableCell>{t('Total')}</TableCell>
              <TableCell>{list?.count}</TableCell>
              <TableCell>{list?.percentage}</TableCell>
            </TableRow>
          </Fragment>
        )}
      </CustomTable>
    </Box>
  ));
};

export default QuestionSummary;
