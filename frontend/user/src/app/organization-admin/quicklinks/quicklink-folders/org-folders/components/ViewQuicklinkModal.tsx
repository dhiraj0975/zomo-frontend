import ModalStyled from '@/components/Modal';
import CustomTable from '@/components/Table';
import EmptyTable from '@/components/Table/EmptyTable';
import _size from 'lodash/size';
import Stack from '@mui/material/Stack';
import TableCell from '@mui/material/TableCell';
import TableRow from '@mui/material/TableRow';
import _map from 'lodash/map';
import ActionButton from '@/components/Table/actionButton';
import _find from 'lodash/find';
import { useRouter } from 'next/navigation';
import { ORG_ROUTE } from '@/utils/routeConstant';
import { EditSvg } from '@/images/module';
import { EMPTY_FIELD } from '@common/constants/defaults';

interface ViewModalProps {
  open: boolean;
  close: () => void;
  data: any;
}

const ViewQuicklinkModal = ({ open, close, data }: ViewModalProps) => {
  const router = useRouter();
  const tableCol = ['Name', 'Actions'];

  return (
    <ModalStyled
      open={open}
      width={800}
      onClose={close}
      title={data?.name}
      closeButton
      stickyHeader
    >
      <CustomTable col={tableCol} maxHeight='300px' pagination={false}>
        {_size(data.quicklink) === 0 ? (
          <EmptyTable colNum={_size(tableCol)} />
        ) : (
          _map(data.quicklink, (row, index) => (
            <TableRow key={row.id}>
              <TableCell>{row.title || EMPTY_FIELD}</TableCell>
              <TableCell>
                <Stack direction={'row'}>
                  <ActionButton
                    icon={<EditSvg />}
                    title='Edit'
                    link={`${ORG_ROUTE.ADD_QUICKLINKS}/${row.id}`}
                  />
                </Stack>
              </TableCell>
            </TableRow>
          ))
        )}
      </CustomTable>
    </ModalStyled>
  );
};

export default ViewQuicklinkModal;
