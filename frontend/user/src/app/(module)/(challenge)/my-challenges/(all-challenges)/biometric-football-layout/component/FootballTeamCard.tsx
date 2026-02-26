'use client';

// Libraries
import { useState, Fragment } from 'react';
import Image from 'next/image';
import styled from '@emotion/styled';
import _map from 'lodash/map';
import _size from 'lodash/size';
import _find from 'lodash/find';
import _round from 'lodash/round';

// Material-UI Components
import Badge from '@mui/material/Badge';
import Box from '@mui/material/Box';
import Grid from '@mui/material/Grid';
import Stack from '@mui/material/Stack';
import TableCell from '@mui/material/TableCell';
import TableRow from '@mui/material/TableRow';

// Common Components
import TeamDesign from '../../../components/TeamDesign';
import { EMPTY_STRING } from '@common/constants/defaults';
import { ShowMoreIcon } from '@/images/icons/input';
import Typography from '@mui/material/Typography';
import { AddMemberForm } from '../../../components/AddMember';
import { useTranslation } from '@/contexts/LangContext';
import CustomTable from '@/components/Table';
import ModalStyled from '@/components/Modal';
import FallBackImg from '@/components/FallBackImage/FallBackImg';
import useAuth from '@/contexts/useAuth';
import { getSingularPluralLabel } from '@common/helpers/defaults';

const StyledBox = styled(Box)`
  padding: 16px;
  overflow-y: auto;
  border-radius: 12px;
  text-align: center;
  position: relative;
  height: 100%;
  background-color: var(--module-card-back-color);
  cursor: pointer;
  &:hover {
    box-shadow: '0px 0px 4px 1px var(--primary-button-background-color)';
  }
`;

const StatBlock = ({ label, value }: { label: string; value: any }) => (
  <Stack direction='row' alignItems='center' mt={0.5} gap={0.3}>
    <Typography
      fontSize='1rem'
      fontWeight={400}
      color='var(--module-card-light-text-color)'
      whiteSpace='nowrap'
    >
      {label}
    </Typography>
    <Typography
      fontSize='1rem'
      fontWeight={500}
      color='var(--module-card-light-text-color)'
      whiteSpace='nowrap'
    >
      {value}
    </Typography>
  </Stack>
);

const FootballTeamCard = ({ data, type, refreshChallenge, Team }: any) => {
  const { t } = useTranslation();
  const { user } = useAuth();
  const [open, setOpen] = useState(false);
  const [selectedGroupName, setSelectedGroupName] = useState(EMPTY_STRING);
  const [selectedGroupTeam, setSelectedGroupTeam] = useState<any[]>([]);
  const myTeamMember = data?.data?.myTeamDetails?.teamMember;
  const captainId = _find(myTeamMember, { is_captain: 0 })?.userdetail?.id;

  const handleModelOpen = (groupName: any, teams: any) => {
    setOpen(true);
    setSelectedGroupName(groupName);
    setSelectedGroupTeam(teams);
  };

  return (
    <Fragment>
      <Box mt={2}>
        {data?.sc?.team_created_from === 1 &&
          data?.sc?.team == 1 &&
          _size(myTeamMember) < data?.sc?.teamsize &&
          captainId !== user?.id && (
            <AddMemberForm
              data={data}
              refreshList={refreshChallenge}
              isBioFootball={true}
            />
          )}
      </Box>

      <Grid container spacing={3} mt={2}>
        {_map(data?.data?.allteams, (item: any, index: number) => (
          <Grid
            size={{
              xs: 12,
              sm: 6,
              md: 4,
              lg: 3,
              xl: 2,
            }}
            key={index}
          >
            <StyledBox>
              <Box
                position={'absolute'}
                top='16px'
                right='16px'
                onClick={() => handleModelOpen(item?.tname, item?.teamMember)}
              >
                <ShowMoreIcon />
              </Box>

              <FallBackImg
                src={item?.logo}
                alt='Team Logo'
                width={90}
                height={90}
                className='image-border-radius-50'
                fallbackSrc={'/images/logo/company/avatar_0001.png'}
              />

              <Typography
                fontSize='1.125rem'
                fontWeight={500}
                textAlign='center'
                mt={1}
              >
                {item?.tname}
              </Typography>
              <Stack
                direction='row'
                alignItems='center'
                justifyContent='center'
                flexWrap={'wrap'}
                columnGap={{ xs: 1, sm: 1, md: 2, lg: 3 }}
                rowGap={0}
              >
                <StatBlock
                  label={`${getSingularPluralLabel(
                    item?.touchdown,
                    t('Touchdowns'),
                    t('Touchdown')
                  )}:`}
                  value={item?.touchdown || 0}
                />
                <StatBlock
                  label={`${t('Score')}:`}
                  value={_round(item?.weightloss, 2)}
                />
              </Stack>
            </StyledBox>
          </Grid>
        ))}
      </Grid>

      <ModalStyled
        open={open}
        onClose={() => setOpen(false)}
        title={selectedGroupName}
        closeButton={true}
        width='50vw'
        minWidth='50vw'
      >
        <CustomTable
          col={['Logo', 'Name', 'Progress']}
          rowCount={5}
          pagination={false}
          headerbackColor='transparent'
          headerBorder='1px solid var(--table-background-color)'
        >
          {_map(selectedGroupTeam, (team, index) => (
            <TableRow key={index}>
              <TableCell>
                <FallBackImg
                  src={team.userdetail?.profile_image}
                  alt='Member Image'
                  width={50}
                  height={50}
                  fallbackSrc='/images/logo/company/avatar_0001.png'
                  className='image-border-radius-50'
                />
              </TableCell>
              <TableCell>{team?.userdetail?.name}</TableCell>
              <TableCell>
                <Stack
                  direction='row'
                  alignItems='flex-start'
                  gap={{
                    sm: 1,
                    md: 2,
                    lg: 3,
                  }}
                >
                  <StatBlock
                    label={`${getSingularPluralLabel(
                      team?.touchdown,
                      t('Touchdowns'),
                      t('Touchdown')
                    )}:`}
                    value={team?.touchdown || 0}
                  />
                  <StatBlock
                    label={`${t('Score')}:`}
                    value={_round(team?.uweightloss, 2) || 0}
                  />
                </Stack>
              </TableCell>
            </TableRow>
          ))}
        </CustomTable>
      </ModalStyled>
    </Fragment>
  );
};

export default FootballTeamCard;
