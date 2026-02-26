'use client';
// Libraries
import { useState, Fragment } from 'react';
import Image from 'next/image';
import styled from '@emotion/styled';
import _map from 'lodash/map';
import _size from 'lodash/size';
import _isEmpty from 'lodash/isEmpty';

// Material-UI Components
import Badge from '@mui/material/Badge';
import Box from '@mui/material/Box';
import Grid from '@mui/material/Grid';
import Stack from '@mui/material/Stack';
import TableCell from '@mui/material/TableCell';
import TableRow from '@mui/material/TableRow';

// Common Components
import { AddMemberForm } from '../../../components/AddMember';
import Carousel from '@/components/Carousal';
import CustomTable from '@/components/Table';
import ModalStyled from '@/components/Modal';

// Images
import { ShowMoreIcon } from '@/images/icons/input';

// Styles
import Typography from '@mui/material/Typography';

// Utils
import { EMPTY_STRING } from '@common/constants/defaults';

// Contexts
import { useTranslation } from '@/contexts/LangContext';
import LocationCard from './LocationCard';

const StyledBox = styled(Box)`
  height: 100%;
  position: relative;
  padding: 1.125rem;
  overflow-y: auto;
  border-radius: 12px;
  background-color: var(--card-background-color);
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
    left: 8%;
    top: 8%;
    font-size: 0.8rem;
    white-space: nowrap;
    color: var(--primary-button-background-color);
  }
`;

const TeamAccordion = ({ data, refreshList }: any) => {
  const { t } = useTranslation();
  const [open, setOpen] = useState(false);
  const [selectedGroupName, setSelectedGroupName] = useState(EMPTY_STRING);
  const [selectedGroupTeam, setSelectedGroupTeam] = useState<any[]>([]);

  const myTeam = data?.data?.myTeamDetails;
  const showAddMember =
    data?.data?.team_exist === 'yes' &&
    _size(myTeam?.teamMember) < data?.sc?.teamsize &&
    data?.sc?.team_created_from === 1;
  const isAverageSteps = data?.sc?.rank_type === 'average_steps';

  const handleModelOpen = (name: any, teams: any) => {
    setOpen(true);
    setSelectedGroupName(name);
    setSelectedGroupTeam(teams);
  };

  const ProgressCard = ({
    image,
    name,
    value,
    label,
    rank,
    onShowMore,
    showMoreIcon,
  }: any) => {
    return (
      <Grid size={{ xs: 12, sm: 6, md: 2.4 }}>
        <StyledBox>
          {onShowMore && (
            <Box
              sx={{
                position: 'absolute',
                top: '1.125rem',
                right: '1.125rem',
                cursor: 'pointer',
                zIndex: 1,
              }}
              onClick={onShowMore}
            >
              {showMoreIcon}
            </Box>
          )}
          <Box textAlign='center'>
            <CustomBadge
              anchorOrigin={{ vertical: 'top', horizontal: 'left' }}
              badgeContent={
                rank === 0 ? (
                  '🏆'
                ) : (
                  <Typography
                    fontWeight={600}
                    color='var(--primary-button-background-color)'
                  >
                    {rank + 1}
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
              mt='12px'
            >
              {name}
            </Typography>
            <Typography
              fontSize='0.875rem'
              textAlign='center'
              mt='2px'
              className='steps-text'
            >
              {value} {label}
            </Typography>
          </Box>
        </StyledBox>
      </Grid>
    );
  };

  return (
    <Fragment>
      <Typography variant='h3' fontWeight={500} mb={showAddMember ? 1.75 : 0}>
        {t(`My Team's Progress`)} - {myTeam?.tname}
      </Typography>

      {showAddMember && <AddMemberForm data={data} refreshList={refreshList} />}

      <Grid container spacing={{ xs: 2, md: 3 }} mt={3}>
        {_map(myTeam?.teamMember, (item: any, index: number) => (
          <ProgressCard
            key={index}
            image={item?.user?.profile_image}
            name={item?.user?.name}
            value={
              isAverageSteps
                ? item?.averagestep?.toLocaleString()
                : item?.steps?.toLocaleString()
            }
            label={
              isAverageSteps ? t('Average Steps/Movement') : t('Steps/Movement')
            }
            rank={index}
          />
        ))}
      </Grid>

      {
        (data?.sc?.move_more_display === 1 ||
          data?.sc?.move_more_display === 2) && (
          // <Carousel itemsPerSlide={{ lg: 4, md: 3, sm: 2, xs: 1 }} spacing={2}>
          <Grid
            container
            spacing={{ xs: 2, md: 3 }}
            marginTop={{ xs: 2, md: 3 }}
          >
            {_map(data?.data?.myTeamParkDetails, (item: any, index: number) => (
              <Grid size={{ xs: 12, sm: 6, md: 3 }} key={index}>
                <LocationCard data={data} item={item} from='team' />
              </Grid>
            ))}
          </Grid>
        )
        // </Carousel>
      }

      {data?.sc?.leaderboard_setting === 1 && data?.in_ranking !== 1 && (
        <Fragment>
          <Typography
            variant='h3'
            fontWeight={500}
            mt={{ xs: 2, md: 3 }}
            mb={1.75}
          >
            {t(`Team's Leaderboard`)}
          </Typography>
          <Grid container spacing={{ xs: 2, md: 3 }} mt={0}>
            {_map(data?.data?.allteams, (item: any, index: number) => (
              <ProgressCard
                key={index}
                image={item?.logo}
                name={item?.tname}
                value={
                  isAverageSteps
                    ? item?.teamaveragestep?.toLocaleString() || 0
                    : item?.teamsteps?.toLocaleString() || 0
                }
                label={
                  isAverageSteps
                    ? t('Average Steps/Movement')
                    : t('Steps/Movement')
                }
                rank={index}
                onShowMore={() =>
                  handleModelOpen(item?.tname, item?.teamMember)
                }
                showMoreIcon={<ShowMoreIcon />}
              />
            ))}
          </Grid>
        </Fragment>
      )}

      <ModalStyled
        open={open}
        onClose={() => setOpen(false)}
        title={selectedGroupName}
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
          {_isEmpty(selectedGroupTeam) ? (
            <TableRow>
              <TableCell component='th' scope='row' colSpan={6} align='center'>
                {t('No Member')}
              </TableCell>
            </TableRow>
          ) : (
            _map(selectedGroupTeam, (team, index) => (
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
                <TableCell>
                  {isAverageSteps
                    ? `${team?.averagestep?.toLocaleString()} ${t(
                        'Average Steps/Movement'
                      )}`
                    : `${team?.steps?.toLocaleString()} ${t('Steps/Movement')}`}
                </TableCell>
                <TableCell>{team?.department?.dept_name || '-'}</TableCell>
                <TableCell>{team?.locations?.lname || '-'}</TableCell>
              </TableRow>
            ))
          )}
        </CustomTable>
      </ModalStyled>
    </Fragment>
  );
};

export default TeamAccordion;
