// Libraries
import { Fragment } from 'react';
import { useState } from 'react';
import Image from 'next/image';
import _map from 'lodash/map';

// Material-UI Components
import Box from '@mui/material/Box';
import Stack from '@mui/material/Stack';
import TableCell from '@mui/material/TableCell';
import TableRow from '@mui/material/TableRow';

// Common Components
import CardStyled from '@/components/Card';
import CustomTable from '@/components/Table';
import ModalStyled from '@/components/Modal';

// Images
import { ShowMoreIcon } from '@/images/icons/input';

// Styles
import Typography from '@mui/material/Typography';

// Utils
import { EMPTY_STRING } from '@common/constants/defaults';

const GroupCardDesign = ({
  groupName,
  teams,
  GroupIcon,
}: {
  groupName: string;
  teams: any[];
  GroupIcon: string;
}) => {
  const [open, setOpen] = useState(false);
  const [selectedGroupName, setSelectedGroupName] = useState(EMPTY_STRING);
  const [selectedGroupTeam, setSelectedGroupTeam] = useState<any[]>([]);

  const handleModelOpen = (groupName: any, teams: any) => {
    setOpen(true);
    setSelectedGroupName(groupName);
    setSelectedGroupTeam(teams);
  };
  return (
    <Fragment>
      <CardStyled
        p='20px'
        boxShadow=' 0px 0px 4px 1px rgba(0, 0, 0, 0.08)'
        mb='0'
      >
        <div
          className='chipstyle cursor-pointer'
          onClick={() => handleModelOpen(groupName, teams)}
        >
          <ShowMoreIcon />
        </div>
        <Stack alignItems='center' spacing={1}>
          <Image src={GroupIcon} alt={groupName} width={93} height={93} />
          <Typography variant='body2' fontWeight={600}>
            {groupName}
          </Typography>
        </Stack>
      </CardStyled>

      <ModalStyled
        open={open}
        onClose={() => setOpen(false)}
        title={selectedGroupName}
        closeButton={true}
        width='50vw'
        minWidth='50vw'
      >
        <CustomTable
          col={['Logo', 'Name', 'Touchdowns', 'Score']}
          rowCount={5}
          pagination={false}
          headerbackColor='transparent'
          headerBorder='1px solid var(--table-background-color)'
        >
          {_map(selectedGroupTeam, (team, index) => (
            <TableRow key={index}>
              <TableCell>
                <Image
                  src={team?.TeamIcon}
                  alt={team?.teamName}
                  width={50}
                  height={50}
                />
              </TableCell>
              <TableCell>{team?.teamName}</TableCell>
              <TableCell>{team?.Touchdowns}</TableCell>
              <TableCell>{team?.Score}</TableCell>
            </TableRow>
          ))}
        </CustomTable>
      </ModalStyled>
    </Fragment>
  );
};

export default GroupCardDesign;
