import Box from '@mui/material/Box';
import React from 'react';
import { Under_Dev_Svg } from './Under_dev_Svg';
import Link from 'next/link';
import { css } from '@emotion/react';

const styles = {
  container: {
    textAlign: 'center',
    margin: '10px auto',
  },
  heading: {
    fontSize: 24,
    fontWeight: 'bold',
    marginTop: 0,
  },
  module: {
    fontSize: 20,
    fontWeight: 'bold',
    marginTop: 0,
    color: 'var(--primary-button-background-color)',
  },
};

interface Under_devProps {
  modulename?: any;
}

const linkStyle = css`
  color: 'var(--primary-button-background-color)';
`;

const Under_dev: React.FC<Under_devProps> = ({ modulename }) => {
  return (
    <Box sx={styles.container}>
      <Box
        sx={{
          width: '500px',
          height: '500px',
          position: 'relative',
          margin: '0 auto',
        }}
      >
        <Under_Dev_Svg
          fillColor={'var(--primary-button-background-color)'}
          fillShirt={''}
        />
      </Box>
      <Box component={'h2'} sx={styles.module}>
        {modulename}
      </Box>
      <Box component={'h1'} sx={styles.heading}>
        Is Under Development
      </Box>
      <Link href='/' className={`${linkStyle}`}>
        Go to Home
      </Link>
    </Box>
  );
};

export default Under_dev;
