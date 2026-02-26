// Libraries
import { useLayoutEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import Box from '@mui/material/Box';
import styled from '@emotion/styled';
import Typography from '@mui/material/Typography';
import Image from 'next/image';
import _includes from 'lodash/includes';

// Common Components
import Button from '@/components/Button';

// Utils
import ROLE from '@common/constants/roles';
import { redirectToModule } from '@common/helpers/defaults';
import { BUTTON_VARIANT_TYPE, NULL } from '@common/constants/defaults';

// Hook
import useAuth from '@/contexts/useAuth';

const Wrapper = styled(Box)`
  height: 100%;

  .section {
    justify-content: center;
    align-items: center;
    text-align: center;
    height: 100%;
    width: 100%;
  }

  img {
    width: 100%;
    max-width: 500px;
    height: auto;
  }
`;

const WithRole = (
  WrappedComponent: any,
  allowedRoles: number[],
  physicianTypeId?: number[]
) => {
  const WithRoleComponent = (props: any) => {
    const router = useRouter();
    const { isAuthenticated, user, userRole }: number | null | any = useAuth();
    const [role, setRole] = useState<number | null>(NULL);

    useLayoutEffect(() => {
      const checkRole = async () => {
        const checkPhysicianTypeId = _includes(
          physicianTypeId,
          user?.physiciantype_id
        );
        if (
          _includes(allowedRoles, userRole) ||
          (userRole === ROLE.PHYSICIAN && checkPhysicianTypeId)
        )
          setRole(userRole);
      };

      checkRole();
    }, []);

    if (role === NULL) {
      return (
        <Wrapper className='flex-column-flex-1'>
          <Box className='flex-column-flex-1'>
            <Box className='flex-column-flex-1 section'>
              <Image
                src='/images/dashboard/unauthorized.svg'
                width={0}
                height={0}
                sizes='(min-width: 808px) 100vw, 100vw'
                alt='image'
                priority
              />
              <Typography variant='h2' fontSize={30} marginBottom={1.25}>
                Unauthorized
              </Typography>
              <Typography
                fontSize={18}
                lineHeight={'26px'}
                textAlign='center'
                marginBottom={2.5}
              >
                You are not authorized for this page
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
        </Wrapper>
      );
    }

    return <WrappedComponent {...props} />;
  };

  return WithRoleComponent;
};

export default WithRole;
