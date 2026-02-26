'use client';

import CardStyled from '@/components/Card';
import Badge from '@mui/material/Badge';
import Grid from '@mui/material/Grid';
import Stack from '@mui/material/Stack';
import TableCell from '@mui/material/TableCell';
import TableRow from '@mui/material/TableRow';
import Typography from '@mui/material/Typography';
import useMediaQuery from '@mui/material/useMediaQuery';
import Image from 'next/image';
import { Fragment, useState } from 'react';
import styled from '@emotion/styled';
import _map from 'lodash/map';
import { SCREEN_SOLUTION } from '@common/constants/defaults';
import ModalStyled from '@/components/Modal';
import CustomTable from '@/components/Table';
import _find from 'lodash/find';
import _filter from 'lodash/filter';
import { useTranslation } from '@/contexts/LangContext';

const CustomBadge = styled(Badge)`
  .MuiBadge-badge {
    width: 24px;
    height: 24px;
    border-radius: 50%;
    background-color: #fff;
    box-shadow: 0px 4px 4px 0px #00000040;
    left: 8%;
    top: 8%;
    font-size: 14px;
    white-space: nowrap;
    color: var(--primary-button-background-color);
  }
`;

const TeamRankingCards = ({ data }: any) => {
  const { t } = useTranslation();
  const isMobile = useMediaQuery(SCREEN_SOLUTION.MOBILE);
  const [open, setOpen] = useState(false);
  const [selectedTeam, setSelectedTeam] = useState<any>(null);

  const handleModelOpen = (teamMember: any) => {
    setOpen(true);
    setSelectedTeam(teamMember);
  };

  return (
    <Fragment>
      <ModalStyled
        open={open}
        onClose={() => setOpen(false)}
        title={selectedTeam?.teamName}
        closeButton={true}
        width='50vw'
        minWidth='50vw'
      >
        <CustomTable
          col={['Profile', 'Name', 'Total Steps', 'Department', 'Location']}
          rowCount={5}
          pagination={false}
          headerbackColor='transparent'
          headerBorder='1px solid var(--table-background-color)'
        >
          {_map(selectedTeam?.teamMember, (team, index) => (
            <TableRow key={index}>
              <TableCell>
                <Image
                  src={
                    team?.user?.profile_image ||
                    '/images/logo/company/avatar_0001.png'
                  }
                  alt='avatar'
                  width={50}
                  height={50}
                  className='image-border-radius-50'
                />
              </TableCell>
              <TableCell>{team?.user?.name}</TableCell>
              <TableCell>{team?.completedSteps || 0}</TableCell>
              <TableCell>{team?.department?.dept_name || '-'}</TableCell>
              <TableCell>{team?.locations?.lname || '-'}</TableCell>
            </TableRow>
          ))}
        </CustomTable>
      </ModalStyled>
      <Grid
        container
        spacing={{ xs: 2, md: 3 }}
        sx={{ maxHeight: '695px', overflow: 'auto', padding: '5px' }}
        mt={{ xs: 2, md: 3 }}
      >
        {_map(data?.data?.allteams, (item: any, index: number) => {
          const positionIndex = index + 1;
          const captain = _filter(item?.teamMember, { iscaptain: 1 })[0];
          return (
            <Grid size={{ xs: 12, md: 6, lg: 4 }} key={index}>
              <CardStyled
                backgroundColor='var(--module-card-back-color)'
                boxShadow='none'
                mb='0px'
                height='100%'
              >
                <Grid
                  container
                  justifyContent={'space-between'}
                  spacing={{ xs: 2, xl: 2 }}
                  onClick={() =>
                    handleModelOpen({
                      teamName: item?.tname,
                      teamMember: item?.teamMember,
                    })
                  }
                  sx={{ cursor: 'pointer' }}
                >
                  <Grid
                    size={{ xs: 12, sm: 6 }}
                    justifyContent='center'
                    spacing={{ xs: 2 }}
                  >
                    <Stack
                      direction={'row'}
                      spacing={{ xs: 1, sm: 2 }}
                      alignItems={'center'}
                    >
                      <CustomBadge
                        anchorOrigin={{
                          vertical: 'top',
                          horizontal: 'left',
                        }}
                        badgeContent={positionIndex == 1 ? '🏆' : positionIndex}
                      >
                        <Image
                          src={
                            item?.logo || '/images/logo/company/avatar_0001.png'
                          }
                          alt='Profile Image'
                          // fallbackSrc={
                          //   '/images/logo/company/avatar_0001.png'
                          // }
                          // fallbackSrcSize={{
                          //   width: isMobile ? 40 : 50,
                          //   height: isMobile ? 40 : 50,
                          // }}
                          height={isMobile ? 40 : 50}
                          width={isMobile ? 40 : 50}
                          className='image-border-radius-50'
                          unoptimized
                          // onError={(e: any) => {
                          //   e.target.onerror = null; // prevents looping
                          //   e.target.src =
                          //     '/images/logo/company/avatar_0001.png';
                          // }}
                        />
                      </CustomBadge>
                      <Stack>
                        <Typography fontWeight={500}>{item?.tname}</Typography>
                        <Typography fontWeight={400} fontSize={'0.75rem'}>
                          {captain ? `Captain :  ${captain?.user?.name}` : ''}
                        </Typography>
                      </Stack>
                    </Stack>
                  </Grid>
                  <Grid
                    size={{ xs: 12, sm: 6 }}
                    display='flex'
                    justifyContent={{ sm: 'flex-end' }}
                  >
                    <Stack>
                      <Typography fontWeight={500}>
                        {`${t(
                          'Total Steps'
                        )} : ${item?.completedSteps.toLocaleString()}`}
                      </Typography>
                      <Typography fontWeight={500}>
                        {`${t(
                          'Avg Steps'
                        )} : ${item?.avarageSteps.toLocaleString()}`}
                      </Typography>
                    </Stack>
                  </Grid>
                </Grid>
              </CardStyled>
            </Grid>
          );
        })}
      </Grid>
    </Fragment>
  );
};

export default TeamRankingCards;
