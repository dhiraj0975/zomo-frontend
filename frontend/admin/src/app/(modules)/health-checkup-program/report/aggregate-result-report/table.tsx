// Libraries
import TableBody from '@mui/material/TableBody';
import TableCell from '@mui/material/TableCell';
import TableHead from '@mui/material/TableHead';
import TableRow from '@mui/material/TableRow';
import Typography from '@mui/material/Typography';
import Box from '@mui/material/Box';
import Stack from '@mui/material/Stack';
import _map from 'lodash/map';
import _size from 'lodash/size';

// Common Components
import TableContainer from '@/components/Table';
import TableRowsSkeleton from '@/components/Skeleton/tableRowsSkeleton';

// Icons
import CircleIcon from '@mui/icons-material/Circle';

const Table = ({ loading, list }: any) => {
  const category = [
    'Completed all Requirements',
    'Completed Physician Form',
    'Completed Dental Visit',
    'Completed Tobacco Affidavit',
  ];

  const biometricSummary = [
    'A1c',
    'Age',
    'Blood Glucose',
    'Blood Pressure Diastolic',
    'Blood Pressure Systolic',
    'BMI',
    'HDL Men',
    'HDL Women',
    'LDL',
    'Total Cholesterol',
    'Triglycerides',
    'Weight',
  ];

  const factors = [
    'Age',
    'BMI',
    'Diastolic BP',
    'Known diabetes',
    'Systolic BP',
    'Total Cholesterol',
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
            _map(Array(4), (list: any, index: any) => (
              <TableRow key={index}>
                <TableCell>{category[index]}</TableCell>
                <TableCell>{list?.id}</TableCell>
                <TableCell>{list?.id}</TableCell>
              </TableRow>
            ))
          )}
        </TableBody>
      </TableContainer>
      <TableContainer marginBottom={30}>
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
            _map(Array(12), (list: any, index: any) => (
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
      <Typography variant='h2' fontSize={18} marginBottom={2}>
        Biometric Statistics
      </Typography>
      <TableContainer>
        <TableHead>
          <TableRow>
            <TableCell width='60%'>High Risk Factor Category</TableCell>
            <TableCell width='40%'>High Risk Value Range/ Definition</TableCell>
          </TableRow>
        </TableHead>
        <TableBody>
          {loading ? (
            <TableRowsSkeleton columnNum={2} rowsNum={1} />
          ) : (
            _map(Array(6), (list: any, index: any) => (
              <TableRow key={index}>
                <TableCell>{factors[index]}</TableCell>
                <TableCell>{list?.id}</TableCell>
              </TableRow>
            ))
          )}
        </TableBody>
      </TableContainer>
    </Box>
  );
};

export default Table;
