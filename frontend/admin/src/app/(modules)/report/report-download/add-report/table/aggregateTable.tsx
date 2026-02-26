// Libraries
import TableBody from '@mui/material/TableBody';
import TableCell from '@mui/material/TableCell';
import TableHead from '@mui/material/TableHead';
import TableRow from '@mui/material/TableRow';
import Typography from '@mui/material/Typography';
import Box from '@mui/material/Box';
import _map from 'lodash/map';
import _keys from 'lodash/keys';

// Common Components
import TableContainer from '@/components/Table';
import TableRowsSkeleton from '@/components/Skeleton/tableRowsSkeleton';

// Utils
import { EMPTY_FIELD } from '@common/constants/defaults';

const AggregateTable = ({ loading, detailsReport }: any) => {
  const screeningResultColumns = _keys(
    detailsReport?.screeningResult?.[0] || {}
  );
  const biometricStatisticsColumns = _keys(
    detailsReport?.biometricStatistics?.[0] || {}
  );

  return (
    <Box>
      <Typography variant='h2' fontSize={18} marginTop={4} marginBottom={2}>
        Participation Overview
      </Typography>
      <TableContainer marginBottom={20}>
        <TableHead>
          <TableRow>
            <TableCell width='60%'>Category</TableCell>
            <TableCell width='40%'>% of Population</TableCell>
            <TableCell width='40%'>Count</TableCell>
          </TableRow>
        </TableHead>
        <TableBody>
          {loading ? (
            <TableRowsSkeleton columnNum={2} rowsNum={1} />
          ) : (
            _map(
              detailsReport?.participationOverview,
              (list: any, index: any) => (
                <TableRow key={index}>
                  <TableCell>{list?.category}</TableCell>
                  <TableCell>{list?.population}</TableCell>
                  <TableCell>{list?.count}</TableCell>
                </TableRow>
              )
            )
          )}
        </TableBody>
      </TableContainer>
      <TableContainer marginBottom={30}>
        <TableHead>
          <TableRow>
            {_map(screeningResultColumns, (col, index) => (
              <TableCell key={col} width={index === 0 ? '40%' : '10%'}>
                {col}
              </TableCell>
            ))}
          </TableRow>
        </TableHead>
        <TableBody>
          {loading ? (
            <TableRowsSkeleton columnNum={2} rowsNum={1} />
          ) : (
            _map(detailsReport?.screeningResult, (list: any, index: any) => (
              <TableRow key={index}>
                {_map(screeningResultColumns, (col) => (
                  <TableCell key={col}>{list[col] || EMPTY_FIELD}</TableCell>
                ))}
              </TableRow>
            ))
          )}
        </TableBody>
      </TableContainer>
      <Typography variant='h2' fontSize={18} marginBottom={2}>
        Biometric Statistics
      </Typography>
      <TableContainer>
        <TableHead>
          <TableRow>
            {_map(biometricStatisticsColumns, (col) => (
              <TableCell key={col} width='50%'>
                {col}
              </TableCell>
            ))}
          </TableRow>
        </TableHead>
        <TableBody>
          {loading ? (
            <TableRowsSkeleton columnNum={2} rowsNum={1} />
          ) : (
            _map(
              detailsReport?.biometricStatistics,
              (list: any, index: any) => (
                <TableRow key={index}>
                  {_map(biometricStatisticsColumns, (col) => (
                    <TableCell key={col}>{list[col] ?? EMPTY_FIELD}</TableCell>
                  ))}
                </TableRow>
              )
            )
          )}
        </TableBody>
      </TableContainer>
    </Box>
  );
};

export default AggregateTable;
