'use client';

// Libraries
import Box from '@mui/material/Box';
import styled from '@emotion/styled';
import { useRouter } from 'next/navigation';
import useAuth from '@/contexts/useAuth';

// Utils
import ROLE from '@common/constants/roles';
import Button from '@/components/Button';
import {
  BUTTON_TYPE,
  BUTTON_VARIANT_TYPE,
  SCREEN_SOLUTION,
} from '@common/constants/defaults';
import { NAVBAR_ROUTE, ORG_ROUTE } from '@/utils/routeConstant';
import { checkRole } from '@common/helpers/defaults';
import Typography from '@mui/material/Typography';
import Link from 'next/link';
import FallBackImg from '@/components/FallBackImage/FallBackImg';
import useMediaQuery from '@mui/material/useMediaQuery';
import { getTranslationStorage } from '@/utils/localStorage';

const not_found = `/images/not-found.gif`;

const Wrapper = styled(Box)`
  padding: 20px;
  display: flex;
  gap: 24px;
  overflow: hidden;
  flex-direction: column;
  justify-content: center;
  align-items: center;
  text-align: center;
  height: 100vh;
  width: 100%;
  background-color: #ffffff;
  color: #000;
`;

const NotFound = () => {
  const router = useRouter();
  const isMobile = useMediaQuery(SCREEN_SOLUTION.MOBILE);
  const { isAuthenticated, userRole } = useAuth();
  const translationData: any = getTranslationStorage();
  // find No Document Found text from translation data
  const goBackToLoginText =
    translationData?.['Go Back To Login'] || 'Go Back To Login';
  const goBackToDashboardText =
    translationData?.['Go Back To Dashboard'] || 'Go Back To Dashboard';
  const contactSupportText =
    translationData?.['Return to the dashboard or contact'] ||
    'Return to the dashboard or contact';

  return (
    <Wrapper className='page_404'>
      <FallBackImg
        src={not_found}
        sx={{
          width: isMobile ? '600px' : '750px',
          height: 'auto',
          objectFit: 'contain',
        }}
        height={400}
        width={750}
        alt='404 Not Found'
      />
      <Button
        type={BUTTON_TYPE.SUBMIT}
        variant={BUTTON_VARIANT_TYPE.CONTAINED}
        text={!isAuthenticated ? goBackToLoginText : goBackToDashboardText}
        onClick={() =>
          !isAuthenticated
            ? router.push('/login')
            : checkRole([ROLE.ORGANIZATION_ADMIN, ROLE.CHAMPION], userRole)
            ? router.replace(ORG_ROUTE.DASHBOARD)
            : router.replace(NAVBAR_ROUTE.DASHBOARD)
        }
        width={196}
      />
      <Typography
        variant='body2'
        fontWeight={500}
        textAlign='center'
        color='var(--card-text-color)'
      >
        {contactSupportText}
        <br />
        <Link href={`mailto:support@zomohealth.com`} className='link'>
          support@zomohealth.com.
        </Link>
      </Typography>
    </Wrapper>
  );
};

export default NotFound;
