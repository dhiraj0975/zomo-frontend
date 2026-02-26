import { useTranslation } from '@/contexts/LangContext';
import { DATA_NOT_FOUND } from '@common/constants/defaults';
import TableCell from '@mui/material/TableCell';
import TableRow from '@mui/material/TableRow';

const EmptyTable = ({
  colNum,
  message,
}: {
  colNum: number;
  message?: string;
}) => {
  const { t } = useTranslation();
  return (
    <TableRow>
      <TableCell colSpan={colNum} align='center'>
        {message ? t(message) : t(DATA_NOT_FOUND)}
      </TableCell>
    </TableRow>
  );
};

export default EmptyTable;
