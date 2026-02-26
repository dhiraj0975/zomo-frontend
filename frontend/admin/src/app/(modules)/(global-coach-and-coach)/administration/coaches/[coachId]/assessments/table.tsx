// Libraries
import TableBody from '@mui/material/TableBody';
import TableCell from '@mui/material/TableCell';
import TableHead from '@mui/material/TableHead';
import TableRow from '@mui/material/TableRow';
import _map from 'lodash/map';
import _size from 'lodash/size';

// Common Components
import TableContainer from '@/components/Table';
import TableRowsSkeleton from '@/components/Skeleton/tableRowsSkeleton';

// Utils
import {
  START_SEARCHING_TO_SEE_RESULTS,
  EMPTY_FIELD,
} from '@common/constants/defaults';
import { coachAssessmentsColumns } from '@/utils/tableColumns';

const Table = ({ loading, assignCoachList }: any) => {
  return (
    <TableContainer>
      <TableHead>
        <TableRow>
          {_map(coachAssessmentsColumns, (column: any, index: number) => (
            <TableCell key={index} align={column?.align} width={column?.width}>
              {column.title}
            </TableCell>
          ))}
        </TableRow>
      </TableHead>
      <TableBody>
        {loading ? (
          <TableRowsSkeleton
            columnNum={_size(coachAssessmentsColumns)}
            rowsNum={_size(assignCoachList) || 5}
          />
        ) : _size(assignCoachList) === 0 ? (
          <TableRow>
            <TableCell colSpan={_size(coachAssessmentsColumns)} align='center'>
              {START_SEARCHING_TO_SEE_RESULTS}
            </TableCell>
          </TableRow>
        ) : (
          _map(assignCoachList, (list: any, index: any) => (
            <TableRow key={index}>
              <TableCell>{list?.company?.company_name}</TableCell>
              <TableCell>
                {list?.department?.dept_name || EMPTY_FIELD}
              </TableCell>
              <TableCell>
                {list?.location?.location_name || EMPTY_FIELD}
              </TableCell>
              <TableCell>{list?.company?.city}</TableCell>
              <TableCell>{list?.company?.state}</TableCell>
              <TableCell>{list?.company?.country}</TableCell>
            </TableRow>
          ))
        )}
      </TableBody>
    </TableContainer>
  );
};

export default Table;
