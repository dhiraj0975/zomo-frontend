// Libraries
import TableBody from '@mui/material/TableBody';
import TableCell from '@mui/material/TableCell';
import TableHead from '@mui/material/TableHead';
import TableRow from '@mui/material/TableRow';
import Box from '@mui/material/Box';
import _map from 'lodash/map';
import _size from 'lodash/size';

// Common Components
import TableContainer from '@/components/Table';
import TableRowsSkeleton from '@/components/Skeleton/tableRowsSkeleton';

const QuestionSummary = ({ loading, list }: any) => {
  return (
    <Box>
      <TableContainer marginTop={15}>
        <TableHead>
          <TableRow>
            <TableCell width='40%'>Biometric Measurement</TableCell>
            <TableCell width='10%'>Count</TableCell>
            <TableCell width='10%'>Percentage(%)</TableCell>
          </TableRow>
        </TableHead>
        <TableBody>
          {loading ? (
            <TableRowsSkeleton columnNum={2} rowsNum={1} />
          ) : (
            _map(Array(5), (list: any, index: any) => (
              <TableRow key={index}>
                <TableCell>{list?.id}</TableCell>
                <TableCell>{list?.id}</TableCell>
                <TableCell>{list?.id}</TableCell>
              </TableRow>
            ))
          )}
        </TableBody>
      </TableContainer>
    </Box>
  );
};

export default QuestionSummary;
