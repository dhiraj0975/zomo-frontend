import ModalStyled from '@/components/Modal';
import CustomTable from '@/components/Table';
import EmptyTable from '@/components/Table/EmptyTable';
import _size from 'lodash/size';
import Stack from '@mui/material/Stack';
import TableCell from '@mui/material/TableCell';
import TableRow from '@mui/material/TableRow';
import { ManageGroupSVG } from '@/images/module/challenges';
import _map from 'lodash/map';
import ActionButton from '@/components/Table/actionButton';
import { challengeIcons } from '@common/mocks/challenges';
import Image from 'next/image';
import _find from 'lodash/find';
import styled from '@emotion/styled';
import { useParams, useRouter } from 'next/navigation';
import { ORG_ROUTE } from '@/utils/routeConstant';
import { NULL } from '@common/constants/defaults';
import { viewSquaresModalColumns } from '@/utils/tableColumns';

interface ViewModalProps {
  open: boolean;
  close: () => void;
  data: any;
}

const IconBox = styled(Stack)`
  width: 60px;
  height: 60px;
  border-radius: 50%;
  border: 1px solid var(--primary-button-background-color);

  & svg {
    width: 25px;
    height: 25px;
    fill: var(--primary-button-background-color);
  }
`;

const ViewTeamModal = ({ open, close, data }: ViewModalProps) => {
  const { id } = useParams<any>();
  const scheduleId = _size(id) > 0 ? parseInt(id[0]) : NULL;
  const router = useRouter();

  return (
    <ModalStyled
      open={open}
      width={800}
      onClose={close}
      title={data?.name}
      closeButton
      stickyHeader
    >
      <CustomTable
        col={viewSquaresModalColumns}
        maxHeight='300px'
        pagination={false}
      >
        {_size(data?.team) === 0 ? (
          <EmptyTable colNum={_size(viewSquaresModalColumns)} />
        ) : (
          _map(data?.team, (row, index) => (
            <TableRow key={row.id}>
              <TableCell>
                <Image
                  src={
                    parseInt(row.logo)
                      ? _find(challengeIcons, { id: parseInt(row.logo) })?.icon
                      : row.logo
                  }
                  alt={'teamIcon'}
                  width={40}
                  height={40}
                />
              </TableCell>
              <TableCell>{row.tname}</TableCell>
              <TableCell>
                <Stack direction={'row'}>
                  <ActionButton
                    icon={<ManageGroupSVG />}
                    title='Manage Teams'
                    onClick={() => {
                      router.push(`${ORG_ROUTE.MANAGE_TEAMS}/${scheduleId}`);
                    }}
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

export default ViewTeamModal;
