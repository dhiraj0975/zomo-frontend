// Libraries
import TableCell from "@mui/material/TableCell";
import TableRow from "@mui/material/TableRow";
import { Skeleton } from "@mui/material";
import _map from "lodash/map";

const TableRowsLoader = ({
  columnNum,
  rowsNum,
}: {
  columnNum: number;
  rowsNum: number;
}) => {
  return _map(Array(rowsNum), (row, index) => (
    <TableRow key={index}>
      {_map(Array(columnNum), (col: any, key: any) => (
        <TableCell key={key} component="th" scope="row">
          <Skeleton sx={{ bgcolor: "var(--skeletan-color)" }} />
        </TableCell>
      ))}
    </TableRow>
  ));
};

export default TableRowsLoader;
