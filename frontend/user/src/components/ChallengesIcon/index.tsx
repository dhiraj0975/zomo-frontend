// Libraries
import Stack from '@mui/material/Stack';
import Box from '@mui/material/Box';
import Image from 'next/image';
import _map from 'lodash/map';
import clsx from 'clsx';

// Utils
import { challengeIcons } from '@common/mocks/challenges';

// Icon
import CheckIcon from '@mui/icons-material/Check';

const ChallengesIcon = ({ iconId, onClick }: any) => {
  return (
    <Box display='flex' flexWrap='wrap' columnGap={2} rowGap={1.5}>
      {_map(challengeIcons, (list: any, index) => (
        <Stack
          direction='row'
          alignItems='center'
          onClick={() => onClick(list)}
          className='cursor-pointer'
          key={index}
        >
          <Box
            sx={{
              position: 'relative',
            }}
          >
            <Image
              src={list?.icon}
              alt='Challenge Icon'
              width={60}
              height={60}
              className={clsx(
                'challenges-icon',
                iconId === list?.id && 'active'
                // 'active-stock-icon'
              )}
            />
            {iconId === list?.id && (
              <CheckIcon
                sx={{
                  position: 'absolute',
                  top: '50%',
                  left: '50%',
                  transform: 'translate(-50%, -50%)',
                  color: 'var(--white-color)',
                  pointerEvents: 'none',
                }}
              />
            )}
          </Box>
        </Stack>
      ))}
    </Box>
  );
};

export default ChallengesIcon;
