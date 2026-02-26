// Libraries
import Box from '@mui/material/Box';
import styled from '@emotion/styled';
import Image from 'next/image';

const Loading = styled(Box)`
  position: absolute;
  top: 0;
  left: 0;
  opacity: 1;
  background-color: var(--color-body-background);
  display: flex;
  justify-content: center;
  align-items: center;
  width: 100%;
  height: 100%;
`;

export default function LoadingScreen() {
  return (
    <Loading className='page-loader'>
      <Image
        src='/images/auth/loader.gif'
        alt='Loading...'
        width={200}
        height={200}
        priority
        unoptimized
      />
    </Loading>
  );
}
