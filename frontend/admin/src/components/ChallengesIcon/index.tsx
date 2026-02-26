// Libraries
import Stack from '@mui/material/Stack';
import Box from '@mui/material/Box';
import styled from '@emotion/styled';
import Image from 'next/image';
import clsx from 'clsx';
import _map from 'lodash/map';

// Utils
import { challengeIcons } from '@common/mocks/challenges';

// Icons
import CheckIcon from '@mui/icons-material/Check';

const CheckIconStyled = styled(CheckIcon)`
  position: absolute;
  top: 50%;
  left: 50%;
  transform: translate(-50%, -50%);
  color: var(--color-white);
  pointer-events: none;
  width: 1.5em;
  height: 1.5em;
`;

const ChallengesIcon = ({ iconId, onClick }: any) => {
  return (
    <Box display='flex' flexWrap='wrap' gap={1.5}>
      {_map(challengeIcons, (list: any, index) => (
        <Stack
          direction='row'
          alignItems='center'
          onClick={() => onClick(list)}
          className='cursor-pointer'
          key={index}
        >
          <Box position='relative' height='50px'>
            <Image
              src={list?.icon}
              alt='Challenge Icon'
              width={50}
              height={50}
              className={clsx(
                'challenges-icon',
                iconId === list?.id && 'active'
              )}
              priority
            />
            {iconId === list?.id && <CheckIconStyled />}
          </Box>
        </Stack>
      ))}
    </Box>
  );
};

export default ChallengesIcon;
