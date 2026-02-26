'use client';

// Libraries
import { useEffect } from 'react';
import { AuthGuard } from '@/guards/AuthGuard';
import styled from '@emotion/styled';
import useMediaQuery from '@mui/material/useMediaQuery';
import Box from '@mui/material/Box';
import clsx from 'clsx';

// Common Components
import Container from '@/components/Container';
import Sidebar from '@/components/Sidebar';
import Header from '@/components/Header';
import Footer from '@/components/Footer';

// Utils
import { SCREEN_SOLUTION } from '@common/constants/defaults';

// Hook
import useAuth from '@/contexts/useAuth';

const BoxStyled = styled(Box)`
  padding-top: 74px;
`;

const MainContent: any = styled(Box)`
  margin-left: var(--width-sidebar);
  width: calc(100% - var(--width-sidebar));
  flex: 1 1 0%;
  display: flex;
  flex-direction: column;
  position: relative;
  transition: all 0.5s ease 0s;

  &&.mobile-view {
    margin-left: 0;
    width: 100%;
  }
`;

const AppContent = styled(Box)`
  padding: 40px;
  display: flex;
  flex: 1 1 0%;
  flex-direction: column;
  min-height: calc(100vh - 8.4rem);

  &&.max-desktop-view {
    padding: 20px;
  }
`;

export default function AuthLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const { logout, user } = useAuth();
  const isMobileToLaptop = useMediaQuery(SCREEN_SOLUTION.MOBILE_TO_LAPTOP);
  const isLargeDesktop = useMediaQuery(SCREEN_SOLUTION.LARGE_DESKTOP);

  const handleStorageEvent = (event: any) => {
    if (!event.key && !event.oldValue && !event.newValue) {
      logout(user?.email);
    }
  };

  useEffect(() => {
    window.addEventListener('storage', handleStorageEvent);

    return () => {
      window.removeEventListener('storage', handleStorageEvent);
    };
  }, []);

  return (
    <AuthGuard>
      <BoxStyled>
        <Sidebar className={clsx(isMobileToLaptop && 'display-none')} />
        <MainContent className={clsx(isMobileToLaptop && 'mobile-view')}>
          <Header />
          <Container>
            <AppContent className={clsx(!isLargeDesktop && 'max-desktop-view')}>
              {children}
            </AppContent>
          </Container>
          <Footer />
        </MainContent>
      </BoxStyled>
    </AuthGuard>
  );
}
