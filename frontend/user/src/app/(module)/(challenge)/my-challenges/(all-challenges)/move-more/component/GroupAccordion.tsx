// Libraries
import { Fragment } from 'react';
import React, { useState } from 'react';
import Image from 'next/image';
import _map from 'lodash/map';
import _filter from 'lodash/filter';
import _isEmpty from 'lodash/isEmpty';
import styled from '@emotion/styled';

// Material-UI Components
import Badge from '@mui/material/Badge';
import Box from '@mui/material/Box';
import Grid from '@mui/material/Grid';
import Stack from '@mui/material/Stack';
import TableCell from '@mui/material/TableCell';
import TableRow from '@mui/material/TableRow';

// Common Components
import Button from '@/components/Button';
import CustomTable from '@/components/Table';
import ModalStyled from '@/components/Modal';

// Images
import { ShowMoreIcon } from '@/images/icons/input';

// Styles
import Typography from '@mui/material/Typography';

// Utils
import { BUTTON_VARIANT_TYPE, EMPTY_STRING } from '@common/constants/defaults';

// Contexts
import { useTranslation } from '@/contexts/LangContext';

const StyledBox = styled(Box)`
  height: 100%;
  padding: 1.125rem;
  overflow-y: auto;
  border-radius: 12px;
  background-color: var(--dropdown-bg-color);
  .steps-text {
    color: #757575;
  }

  &:hover {
    background-color: var(--primary-button-back-opacity);
    color: var(--primary-button-background-color) !important;
    .steps-text {
      color: var(--card-text-color) !important;
    }
  }
`;
const CustomBadge = styled(Badge)`
  .MuiBadge-badge {
    width: 24px;
    height: 24px;
    border-radius: 50%;
    background-color: #fff;
    box-shadow: 0px 4px 4px 0px #00000040;
    left: 15%;
    top: 15%;
    font-size: 0.8rem;
    white-space: nowrap;
    color: var(--primary-button-background-color);
  }
`;

const GroupAccordion = ({ data }: any) => {
  const { t } = useTranslation();
  const [openTeamModal, setOpenTeamModal] = useState(false);
  const [openGroupModal, setOpenGroupModal] = useState(false);
  const [teamTitle, setTeamTitle] = useState(EMPTY_STRING);
  const [teamMembers, setTeamMembers] = useState<any[]>([]);
  const [groupTitle, setGroupTitle] = useState(EMPTY_STRING);
  const [groupTeams, setGroupTeams] = useState<any[]>([]);

  const isAvgStep = data?.sc?.rank_type === 'average_steps';
  const myGroupId = data?.data?.myTeamDetails?.group_id;
  const currentGroup = _filter(
    data?.data?.allgroups,
    (g) => g?.group_id === myGroupId
  );
  const allTeams = data?.data?.allteams;
  const myGroupTeams = _filter(allTeams, (t) => t?.group_id === myGroupId);

  const openTeamView = (name: any, members: any) => {
    setOpenTeamModal(true);
    setTeamTitle(name);
    setTeamMembers(members);
  };

  const openGroupView = (id: any, name: any) => {
    const teams = _filter(data?.data?.allteams, (t) => t?.group_id === id);
    setOpenGroupModal(true);
    setGroupTitle(name);
    setGroupTeams(teams);
  };

  const openMemberModal = (name: any, members: any) => {
    setOpenTeamModal(true);
    setTeamTitle(name);
    setTeamMembers(members);
  };
  const GroupTeamCard = ({ title, steps, image, index, onIconClick }: any) => {
    return (
      <Grid size={{ xs: 12, sm: 6, md: 2.4 }}>
        <StyledBox position='relative'>
          {onIconClick && (
            <Box
              sx={{
                position: 'absolute',
                top: '1.125rem',
                right: '1.125rem',
                cursor: 'pointer',
                zIndex: 1,
              }}
              onClick={onIconClick}
            >
              <ShowMoreIcon />
            </Box>
          )}
          <Box textAlign='center'>
            <CustomBadge
              anchorOrigin={{ vertical: 'top', horizontal: 'left' }}
              badgeContent={
                index === 0 ? (
                  '🏆'
                ) : (
                  <Typography
                    fontWeight={600}
                    color='var(--primary-button-background-color)'
                  >
                    {index + 1}
                  </Typography>
                )
              }
            >
              <Image
                src={image || '/images/logo/company/avatar_0001.png'}
                alt='progress'
                width={90}
                height={90}
                className='image-border-radius-50'
              />
            </CustomBadge>
            <Typography
              fontSize={'1rem'}
              fontWeight={500}
              textAlign='center'
              mt={'12px'}
            >
              {title}
            </Typography>
            <Typography
              fontSize='0.875rem'
              textAlign='center'
              mt={'2px'}
              className='steps-text'
            >
              {t(steps)}
            </Typography>
          </Box>
        </StyledBox>
      </Grid>
    );
  };

  return (
    <Fragment>
      <Typography variant='h1' fontWeight={500}>
        {t('My Group’s Progress')} - {currentGroup?.[0]?.name ?? ''}
      </Typography>

      <Grid container spacing={{ xs: 2, md: 3 }} mt={2}>
        {_map(myGroupTeams, (team: any, index: number) => (
          <GroupTeamCard
            key={index}
            title={team?.tname}
            steps={
              isAvgStep
                ? `${team?.teamaveragestep?.toLocaleString()} ${t(
                    'Average Steps/Movement'
                  )}`
                : `${team?.teamsteps?.toLocaleString() || 0} ${t(
                    'Steps/Movement'
                  )}`
            }
            image={team?.logo}
            index={index}
            onIconClick={() => openTeamView(team?.tname, team?.teamMember)}
          />
        ))}
      </Grid>

      {data?.sc?.leaderboard_setting === 1 && data?.in_ranking !== 1 && (
        <Fragment>
          <Typography variant='h1' fontWeight={500} mt={{ xs: 2, md: 3 }}>
            {t(`Group's Leaderboard`)}
          </Typography>
          <Grid container spacing={{ xs: 2, md: 3 }} mt={2}>
            {_map(data?.data?.allgroups, (group: any, index: number) => (
              <GroupTeamCard
                key={index}
                title={group?.name}
                steps={
                  isAvgStep
                    ? `${group?.groupaveragestep?.toLocaleString()} ${t(
                        'Average Steps/Movement'
                      )}`
                    : `${group?.groupsteps?.toLocaleString() || 0} ${t(
                        'Steps/Movement'
                      )}`
                }
                image={group?.logo}
                index={index}
                onIconClick={() => openGroupView(group?.group_id, group?.name)}
              />
            ))}
          </Grid>
        </Fragment>
      )}

      <ModalStyled
        open={openTeamModal}
        onClose={() => setOpenTeamModal(false)}
        title={teamTitle}
        closeButton={true}
        width='50vw'
        minWidth='50vw'
      >
        <CustomTable
          col={['Logo', 'Name', 'Progress', 'Department', 'Location']}
          rowCount={5}
          pagination={false}
          headerbackColor='transparent'
          headerBorder='1px solid var(--table-background-color)'
        >
          {_map(teamMembers, (member, index) => (
            <TableRow key={index}>
              <TableCell>
                <Image
                  src={
                    member?.user?.profile_image ??
                    '/images/logo/company/avatar_0001.png'
                  }
                  alt='avatar'
                  width={50}
                  height={50}
                  className='image-border-radius-50'
                />
              </TableCell>
              <TableCell>{member?.user?.name}</TableCell>
              <TableCell>
                {isAvgStep
                  ? `${member?.averagestep?.toLocaleString()} ${t(
                      'Average Steps/Movement'
                    )}`
                  : `${member?.steps?.toLocaleString()} ${t('Steps/Movement')}`}
              </TableCell>
              <TableCell>{member?.department?.dept_name || '-'}</TableCell>
              <TableCell>{member?.locations?.lname || '-'}</TableCell>
            </TableRow>
          ))}
        </CustomTable>
      </ModalStyled>

      <ModalStyled
        open={openGroupModal}
        onClose={() => setOpenGroupModal(false)}
        title={groupTitle}
        closeButton={true}
        width='50vw'
        minWidth='50vw'
      >
        <CustomTable
          col={['Logo', 'Name', 'Progress', 'Member']}
          rowCount={5}
          pagination={false}
          headerbackColor='transparent'
          headerBorder='1px solid var(--table-background-color)'
        >
          {_map(groupTeams, (team, index) => (
            <TableRow key={index}>
              <TableCell>
                <Image
                  src={team?.logo ?? '/images/logo/company/avatar_0001.png'}
                  alt='avatar'
                  width={50}
                  height={50}
                />
              </TableCell>
              <TableCell>{team?.tname}</TableCell>
              <TableCell>
                {isAvgStep
                  ? `${team?.teamaveragestep?.toLocaleString() || 0} ${t(
                      'Average Steps/Movement'
                    )}`
                  : `${team?.teamsteps?.toLocaleString() || 0} ${t(
                      'Steps/Movement'
                    )}`}
              </TableCell>
              <TableCell>
                <Button
                  type={BUTTON_VARIANT_TYPE.CONTAINED}
                  text={
                    _isEmpty(team?.teamMember) ? 'No Member' : 'View Member'
                  }
                  minwidth={66}
                  width={154}
                  height={42}
                  onClick={() => openMemberModal(team?.tname, team?.teamMember)}
                  disabled={_isEmpty(team?.teamMember) ? true : false}
                />
              </TableCell>
            </TableRow>
          ))}
        </CustomTable>
      </ModalStyled>
    </Fragment>
  );
};

export default GroupAccordion;
