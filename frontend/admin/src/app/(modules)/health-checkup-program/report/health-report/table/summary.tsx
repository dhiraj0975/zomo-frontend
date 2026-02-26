// Libraries
import TableBody from '@mui/material/TableBody';
import TableCell from '@mui/material/TableCell';
import TableHead from '@mui/material/TableHead';
import TableRow from '@mui/material/TableRow';
import Box from '@mui/material/Box';
import Stack from '@mui/material/Stack';
import _map from 'lodash/map';
import _size from 'lodash/size';

// Common Components
import TableContainer from '@/components/Table';
import TableRowsSkeleton from '@/components/Skeleton/tableRowsSkeleton';

// Icons
import CircleIcon from '@mui/icons-material/Circle';

const Summary = ({ loading, list }: any) => {
  const assessmentSummary = [
    'Current Health',
    'Prevention',
    'Nutrition',
    'Exercise',
    'Emotional Health',
  ];

  const biometricSummary = [
    'B M I',
    'Blood Pressure Systolic',
    'Blood Pressure Diastolic',
    'Blood Glucose Random',
    'Blood Glucose Fasting',
    'A1C levels',
    'Total Cholesterol',
    'H D L Men',
    'H D L Women',
    'L D L Cholesterol',
    'Triglycerides',
  ];

  const getRiskColor = (risk: number) => {
    switch (risk) {
      case 1:
        return 'var(--color-common-icon)';
      case 2:
        return 'var(--color-text-pending)';
      default:
        return 'var(--color-text-error)';
    }
  };

  return (
    <Box>
      <TableContainer marginBottom={15}>
        <TableHead>
          <TableRow>
            <TableCell width='90%'>Assessment Summary</TableCell>
            <TableCell width='10%'>Section Score</TableCell>
          </TableRow>
        </TableHead>
        <TableBody>
          {loading ? (
            <TableRowsSkeleton columnNum={2} rowsNum={1} />
          ) : (
            _map(Array(5), (list: any, index: any) => (
              <TableRow key={index}>
                <TableCell>{assessmentSummary[index]}</TableCell>
                <TableCell>{list?.id}</TableCell>
              </TableRow>
            ))
          )}
        </TableBody>
      </TableContainer>
      <TableContainer marginBottom={15}>
        <TableHead>
          <TableRow>
            <TableCell width='40%'>Biometric Measurement</TableCell>
            <TableCell width='10%'>Average</TableCell>
            <TableCell width='10%'>Low Risk</TableCell>
            <TableCell width='10%'>Moderate Risk</TableCell>
            <TableCell width='10%'>High Risk</TableCell>
            <TableCell width='10%'>Very High Risk</TableCell>
            <TableCell width='10%'>Total %</TableCell>
          </TableRow>
        </TableHead>
        <TableBody>
          {loading ? (
            <TableRowsSkeleton columnNum={2} rowsNum={1} />
          ) : (
            _map(Array(11), (list: any, index: any) => (
              <TableRow key={index}>
                <TableCell>
                  <Stack direction='row' alignItems='flex-start' spacing={1}>
                    <CircleIcon
                      fontSize='small'
                      sx={{ fill: getRiskColor(1) }}
                    />
                    <Box>{biometricSummary[index]}</Box>
                  </Stack>
                </TableCell>
                <TableCell>{list?.id}</TableCell>
                <TableCell>{list?.id}</TableCell>
                <TableCell>{list?.id}</TableCell>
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

export default Summary;
