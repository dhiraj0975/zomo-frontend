'use client';

// Libraries
import Box from '@mui/material/Box';
import styled from '@emotion/styled';
import { useRouter } from 'next/navigation';
import useAuth from '@/contexts/useAuth';
import Typography from '@mui/material/Typography';

// Utils
import Button from '@/components/Button';
import { BUTTON_VARIANT_TYPE } from '@common/constants/defaults';
import { redirectToModule } from '@common/helpers/defaults';

const backgroundImage = '/images/dashboard/not_found.gif';

const Wrapper = styled(Box)`
  padding: 20px;
  display: flex;
  justify-content: center;
  align-items: center;
  text-align: center;
  height: 100%;
  width: 100%;

  .container {
    width: 100%;

    .four_zero_four_bg {
      background-image: url(${backgroundImage});
      height: 400px;
      background-position: center;
      background-repeat: no-repeat;
      mix-blend-mode: multiply;
    }
  }
`;

const NotFound = () => {
  const router = useRouter();
  const { isAuthenticated, userRole } = useAuth();

  return (
    <Wrapper className='page_404'>
      <Box className='container'>
        <Box className='row'>
          <Box className='col-sm-12 '>
            <Box className='col-sm-10 col-sm-offset-1  text-center'>
              <Box className='four_zero_four_bg'>
                <Typography variant='h1' fontSize={50} marginBottom={3.75}>
                  404
                </Typography>
              </Box>
              <Box className='contant_box_404'>
                <Typography
                  variant='h2'
                  fontSize={24}
                  marginBottom={1.25}
                  textTransform='none'
                >
                  Oops! You seem to be lost.
                </Typography>
                <Typography
                  fontSize={18}
                  marginBottom={2.5}
                  lineHeight={'26px'}
                  textAlign='center'
                >
                  {`Sorry, the page you're looking for doesn't exist.`}
                </Typography>
                <Button
                  variant={BUTTON_VARIANT_TYPE.CONTAINED}
                  text='Back To Dashboard'
                  backgroundColor='var(--color-button-background-alt)'
                  borderColor='var(--color-button-background-alt)'
                  onClick={() =>
                    isAuthenticated
                      ? redirectToModule(userRole, router)
                      : router.push('/login')
                  }
                  width={170}
                />
              </Box>
            </Box>
          </Box>
        </Box>
      </Box>
    </Wrapper>
  );
};

export default NotFound;
