// Libraries
import Box from '@mui/material/Box';
import TableBody from '@mui/material/TableBody';
import TableCell from '@mui/material/TableCell';
import TableHead from '@mui/material/TableHead';
import TableRow from '@mui/material/TableRow';
import Typography from '@mui/material/Typography';
import _map from 'lodash/map';

// Common Components
import TableContainer from '@/components/Table';

// Utils
import { campaignInsuranceRewardDetailsColumns } from '@/utils/tableColumns';
import { EMPTY_FIELD } from '@common/constants/defaults';

const InsuranceRewardDetails = ({ insurances }: any) => {
  return (
    <Box marginBottom={2.5}>
      <Typography
        fontSize={18}
        color='var(--color-common-text)'
        marginBottom={2.25}
      >
        Insurance Reward Details
      </Typography>
      <TableContainer>
        <TableHead>
          <TableRow>
            {_map(
              campaignInsuranceRewardDetailsColumns,
              (column: any, index: number) => (
                <TableCell
                  key={index}
                  align={column?.align}
                  width={column?.width}
                >
                  {column.title}
                </TableCell>
              )
            )}
          </TableRow>
        </TableHead>
        <TableBody>
          {_map(insurances, (list: any, index) => (
            <TableRow key={index}>
              <TableCell>{list?.plan?.name}</TableCell>
              <TableCell>{list?.point_user || EMPTY_FIELD}</TableCell>
              <TableCell>{list?.amt_user || EMPTY_FIELD}</TableCell>
              <TableCell>{list?.point_spouse || EMPTY_FIELD}</TableCell>
              <TableCell>{list?.amt_spouse || EMPTY_FIELD}</TableCell>
              <TableCell>{list?.max_point_limit ? 'Y' : 'N'}</TableCell>
            </TableRow>
          ))}
        </TableBody>
      </TableContainer>
    </Box>
  );
};

export default InsuranceRewardDetails;
