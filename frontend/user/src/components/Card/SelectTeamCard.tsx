import React from 'react';
import styled from '@emotion/styled';
import { css } from '@emotion/react';
import Image from 'next/image';
import Box from '@mui/material/Box';
import Typography from '@mui/material/Typography';
import TableRow from '@mui/material/TableRow';
import TableCell from '@mui/material/TableCell';
import ModalStyled from '@/components/Modal';
import CustomTable from '@/components/Table';
import _map from 'lodash/map';
import { TeamsChallengeSvg } from '@/images/module/challenges';
import { NULL } from '@common/constants/defaults';
import { useTranslation } from '@/contexts/LangContext';

const StyledBox = styled(Box, {
  shouldForwardProp: (prop) => prop !== 'isSelected', // Prevent isSelected from being passed to the DOM
})<{ isSelected: boolean }>`
  padding: 24px;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  max-height: 195px;
  height: 100%;
  position: relative;
  border-radius: 8px;
  box-shadow: 0px 0px 4px 1px var(--skeletan-color);
  background-color: var(--dropdown-bg-color);
  transition: background-color 0.3s, box-shadow 0.3s, transform 0.3s;
  ${({ isSelected }) =>
    isSelected &&
    css`
      background: linear-gradient(
        180deg,
        var(--primary-button-back-opacity) -20%,
        var(--primary-button-background-color) 10%
      );
      box-shadow: 11px 11px 10px -2px #00000036;
      transform: translateY(-10px); /* Slide up effect when selected */
      && > p {
        color: #fff !important;
      }
      img {
        background-color: #fff;
        box-shadow: 0px 0px 4px 1px #fff;
      }
      .MuiBox-root {
        svg > path {
          fill: #fff;
        }
        p {
          color: #fff !important;
        }
      }
    `}

  &:hover {
    background: linear-gradient(
      180deg,
      var(--primary-button-back-opacity) -20%,
      var(--primary-button-background-color) 10%
    );
    cursor: pointer;
    box-shadow: 11px 11px 10px -2px #00000036;
    transform: translateY(-10px);
    & > p {
      color: #fff !important;
    }
    img {
      background-color: #fff;
      box-shadow: 0px 0px 4px 1px #fff;
    }
    .MuiBox-root {
      svg > path {
        fill: #fff;
      }
      p {
        color: #fff !important;
      }
    }
  }
`;

const SelectTeamCard = ({
  team,
  selectedBox,
  onClick,
  openModal,
  letopenModal,
  tname,
  selectedBoxData,
  onClose,
}: any) => {
  const { t } = useTranslation();
  const image =
    typeof team?.logo === 'number' ? '/images/auth/logo.svg' : team?.logo;
  return (
    <>
      <StyledBox onClick={onClick} isSelected={selectedBox?.id === team?.id}>
        <Image
          src={image || '/images/placeholder.png'}
          alt={team?.tname}
          width={96}
          height={96}
          style={{ borderRadius: '50%', maxHeight: '6rem', maxWidth: '6rem' }}
        />
        <Typography fontSize={'1.125rem'} fontWeight={500} mt={1}>
          {team?.tname}
        </Typography>
        {team?.captainDetails || team?.captain ? (
          <Typography fontSize={'1rem'} fontWeight={500}>
            {t('Captain')}: {team?.captainDetails?.full_name || team?.captain}
          </Typography>
        ) : (
          NULL
        )}
        <Box position='absolute' right={24} top={24} onClick={openModal}>
          <TeamsChallengeSvg />
          <Typography fontSize={'1.125rem'} fontWeight={500}>
            {team?.teammembers}/{team?.team_size}
          </Typography>
        </Box>
      </StyledBox>
    </>
  );
};

export default SelectTeamCard;

export const TeamMembersModal = ({
  openModal,
  tname,
  selectedBoxData,
  onClose,
}: any) => {
  return (
    <ModalStyled
      closeButton
      width={800}
      open={openModal}
      title={tname}
      onClose={onClose}
    >
      <CustomTable
        col={['Logo', 'Name', 'Department', 'Location']}
        rowCount={5}
        pagination={false}
        headerbackColor='transparent'
        headerBorder='1px solid var(--table-background-color)'
      >
        {_map(selectedBoxData, (team, index) => (
          <TableRow key={index}>
            <TableCell>
              <Image
                src={
                  team?.users?.profile_image ??
                  '/images/logo/company/avatar_0001.png'
                }
                alt='avatar'
                width={50}
                height={50}
                className='image-border-radius-50'
              />
            </TableCell>
            <TableCell>{team?.users?.name || '-'}</TableCell>
            <TableCell>{team?.users?.dept_name || '-'}</TableCell>
            <TableCell>{team?.users?.location_name || '-'}</TableCell>
          </TableRow>
        ))}
      </CustomTable>
    </ModalStyled>
  );
};
