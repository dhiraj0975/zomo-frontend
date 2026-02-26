// Libraries
import Box from '@mui/material/Box';
import Skeleton from '@mui/material/Skeleton';
import styled from '@emotion/styled';
import _map from 'lodash/map';

const BoxStyled = styled(Box)`
  background-color: var(--color-white);
`;

const ActivePluginsSkeleton = () => {
  return (
    <Box display='flex' flexDirection='column' rowGap={2.75}>
      {_map(Array(3), (item: any, index: number) => (
        <BoxStyled
          key={index}
          className='flex-justify-space-between-align'
          borderRadius='12px'
          padding='20px 30px'
        >
          <Box className='flex-align-center' gap={1.3}>
            <Skeleton
              animation='wave'
              variant='circular'
              width={18}
              height={18}
            />
            <Skeleton animation='wave' variant='text' width={200} />
          </Box>
          <Skeleton
            animation='wave'
            variant='circular'
            width={20}
            height={20}
          />
        </BoxStyled>
      ))}
    </Box>
  );
};

export default ActivePluginsSkeleton;
