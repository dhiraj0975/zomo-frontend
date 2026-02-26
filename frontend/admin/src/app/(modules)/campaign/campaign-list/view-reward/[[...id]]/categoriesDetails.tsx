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
import { CustomTableCell } from '@/styles/common';

// Utils
import { campaignCategoriesDetailsColumns } from '@/utils/tableColumns';
import { EMPTY_STRING } from '@common/constants/defaults';

const CategoriesDetails = ({ categories }: any) => {
  return (
    <Box marginBottom={2.5}>
      <Typography
        fontSize={18}
        color='var(--color-common-text)'
        marginBottom={2.25}
      >
        Categories Details
      </Typography>
      <TableContainer>
        <TableHead>
          <TableRow>
            {_map(
              campaignCategoriesDetailsColumns,
              (column: any, index: number) => (
                <CustomTableCell
                  key={index}
                  align={column?.align}
                  columnMinWidth={column?.minWidth}
                >
                  {column.title}
                </CustomTableCell>
              )
            )}
          </TableRow>
        </TableHead>
        <TableBody>
          {_map(categories, (list: any, index) => (
            <TableRow key={index}>
              <TableCell>
                {list?.category?.category_name}{' '}
                {list?.cust_name ? `(${list?.cust_name})` : EMPTY_STRING}
              </TableCell>
              <TableCell>{list?.quentity}</TableCell>
              <TableCell>{list?.required_by_user}</TableCell>
              <TableCell>{list?.required_by_spouse}</TableCell>
              <TableCell>{list?.frequincy}</TableCell>
              <TableCell>{list?.frequincy_max_point}</TableCell>
              <TableCell>{list?.point_for_each}</TableCell>
              <TableCell>{list?.max_point}</TableCell>
              <TableCell>{list?.order_id}</TableCell>
            </TableRow>
          ))}
        </TableBody>
      </TableContainer>
    </Box>
  );
};

export default CategoriesDetails;
