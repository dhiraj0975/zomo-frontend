// Libraries
import TableBody from '@mui/material/TableBody';
import TableCell from '@mui/material/TableCell';
import TableHead from '@mui/material/TableHead';
import TableRow from '@mui/material/TableRow';
import Grid from '@mui/material/Grid';
import Typography from '@mui/material/Typography';
import _map from 'lodash/map';

// Common Components
import TableContainer from '@/components/Table';

const CareTable = () => {
  const tobaccoAffidavitList = [
    {
      id: 1,
      title: 'Tobacco Status',
      value: 'Not Complete',
    },
    {
      id: 2,
      title: 'Date Form Received',
      value: '__-__-____',
    },
    {
      id: 3,
      title: 'Tobacco User',
      value: 'Not Complete',
    },
    {
      id: 4,
      title: 'Expiration Date',
      value: '12-31-2024',
    },
  ];

  const preventiveDentalCare = [
    {
      id: 1,
      title: 'Visit Status',
      value: 'Not Complete',
    },
    {
      id: 2,
      title: 'Date Form Received',
      value: '__-__-____',
    },
    {
      id: 3,
      title: 'Expiration Date',
      value: '12-31-2024',
    },
  ];

  const preventativeEyeCare = [
    {
      id: 1,
      title: 'Visit Status',
      value: 'Not Complete',
    },
    {
      id: 2,
      title: 'Date Form Received',
      value: '__-__-____',
    },
    {
      id: 3,
      title: 'Expiration Date',
      value: '12-31-2024',
    },
  ];

  return (
    <Grid container spacing={3.7} marginTop={5}>
      <Grid size={{ xs: 12, sm: 12, md: 6, lg: 4 }}>
        <Typography variant='h2' fontSize={18} marginBottom={2}>
          Tobacco Affidavit
        </Typography>
        <TableContainer marginTop={15}>
          <TableHead>
            <TableRow>
              <TableCell width='50%'>Requirements</TableCell>
              <TableCell width='50%'>Status</TableCell>
            </TableRow>
          </TableHead>
          <TableBody>
            {_map(tobaccoAffidavitList, (list: any, index: any) => (
              <TableRow key={index}>
                <TableCell>{list?.title}</TableCell>
                <TableCell>{list?.value}</TableCell>
              </TableRow>
            ))}
          </TableBody>
        </TableContainer>
      </Grid>
      <Grid size={{ xs: 12, sm: 12, md: 6, lg: 4 }}>
        <Typography variant='h2' fontSize={18} marginBottom={2}>
          Preventive Dental Care
        </Typography>
        <TableContainer marginTop={15}>
          <TableHead>
            <TableRow>
              <TableCell width='50%'>Requirements</TableCell>
              <TableCell width='50%'>Status</TableCell>
            </TableRow>
          </TableHead>
          <TableBody>
            {_map(preventiveDentalCare, (list: any, index: any) => (
              <TableRow key={index}>
                <TableCell>{list?.title}</TableCell>
                <TableCell>{list?.value}</TableCell>
              </TableRow>
            ))}
          </TableBody>
        </TableContainer>
      </Grid>
      <Grid size={{ xs: 12, sm: 12, md: 6, lg: 4 }}>
        <Typography variant='h2' fontSize={18} marginBottom={2}>
          Preventative Eye Care
        </Typography>
        <TableContainer marginTop={15}>
          <TableHead>
            <TableRow>
              <TableCell width='50%'>Requirements</TableCell>
              <TableCell width='50%'>Status</TableCell>
            </TableRow>
          </TableHead>
          <TableBody>
            {_map(preventativeEyeCare, (list: any, index: any) => (
              <TableRow key={index}>
                <TableCell>{list?.title}</TableCell>
                <TableCell>{list?.value}</TableCell>
              </TableRow>
            ))}
          </TableBody>
        </TableContainer>
      </Grid>
    </Grid>
  );
};

export default CareTable;
