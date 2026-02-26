import { useState } from 'react';
import Box from '@mui/material/Box';
import Typography from '@mui/material/Typography';
import styled from '@emotion/styled';
import { useServerToast } from '@/utils/serverError';
import useAuth from '@/contexts/useAuth';
import { useApiQueries } from '@/api';

const BoxStyled = styled(Box)`
  align-items: center;
  justify-content: center;
  gap: 20px;
  width: 100%;
  height: 56px;
  display: flex;
  background-repeat: repeat-x;
  background-color: #1b343a;
  background-position: center;
  z-index: 10000;
  isolation: isolate;
  position: relative;

  :before {
    content: '';
    position: absolute;
    inset: 0;
    background: transparent !important;
    z-index: 0;
  }

  .back-button {
    font-weight: 500;
    display: flex;
    justify-content: center;
    align-items: center;
    color: #28d1a2;
    width: 125px;
    height: 40px;
    position: relative;
    background: #111;
    border-radius: 100px;
    cursor: pointer;
  }

  .back-button:hover {
    background: #28d1a2;
    color: #083a3a;
  }

  .back-button:after {
    content: '';
    position: absolute;
    inset: -2px;
    z-index: -1;
    border-radius: inherit;
    background: linear-gradient(
      var(--angle),
      #9ba674,
      #9b8590,
      #7bffb2,
      #0e2227,
      #0e2227,
      #0e2227
    );
    animation: rotate 3s linear infinite;
  }

  @property --angle {
    syntax: '<angle>';
    initial-value: 0deg;
    inherits: false;
  }

  @keyframes rotate {
    0% {
      --angle: 0deg;
    }
    100% {
      --angle: 360deg;
    }
  }
`;

const RevertButton = () => {
  const { logout, user } = useAuth();
  const { getOneQuery } = useApiQueries();
  const serverErrorToast = useServerToast();

  const [verifySSOModalLoading, setVerifySSOModalLoading] = useState(false);

  const getToken = async () => {
    setVerifySSOModalLoading(true);
    try {
      const response = await getOneQuery('/auth/redirect-token', {});
      // logout(user?.email);
      const tokenValue = response?.data?.data?.token;
      const ssoLoginUrl = `${process.env.NEXT_PUBLIC_OLD_FRONT_END_URL}/users/users/verifyToken?token=${tokenValue}`;
      window.location.href = ssoLoginUrl;
    } catch (error) {
      serverErrorToast(error);
    }
    setVerifySSOModalLoading(false);
  };

  return (
    <BoxStyled>
      <Typography variant='body1' fontWeight={500} color='white'>
        Go back to Prevention Cloud
      </Typography>
      <Typography
        variant='body1'
        fontWeight={500}
        onClick={getToken}
        className='back-button'
      >
        {verifySSOModalLoading ? 'Loading...' : 'Revert'}
      </Typography>
    </BoxStyled>
  );
};

export default RevertButton;
