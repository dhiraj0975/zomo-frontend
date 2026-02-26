'use client';

import { useEffect, useLayoutEffect } from 'react';
import useAuth from '@/contexts/useAuth';
import Container from '@/components/Container';
import Header from '@/components/Header/header';
import UserRoleGuard from '@/guards/UserRoleGuard';
import { useRouter } from 'next/navigation';
import { AuthGuard } from '@/guards/AuthGuard';
import { LanguageProvider } from '@/contexts/LangContext';
import { getLoginPopupStatus } from '@/utils/localStorage';
import { SCREEN_SOLUTION } from '@common/constants/defaults';
import ROLE from '@common/constants/roles';
import Footer from '@/components/Footer/Footer';
import { checkRole } from '@common/helpers/defaults';
import useMediaQuery from '@mui/material/useMediaQuery';
import PopupModels from '@/app/PopupModels';
import RevertButton from '@/components/revertButton';

export default function CommonLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const { logout, user, userRole, companySettings } = useAuth();
  const isMobile = useMediaQuery(SCREEN_SOLUTION.MOBILE);

  const router = useRouter();
  const loginPopupCheck = getLoginPopupStatus();

  const handleStorageEvent = (event: StorageEvent) => {
    if (!event.key && !event.oldValue && !event.newValue) {
      logout(user?.email);
    }
  };

  useLayoutEffect(() => {
    if (
      checkRole([ROLE.REGISTERED, ROLE.SPOUSE], userRole) &&
      loginPopupCheck
    ) {
      router.push('/dashboard');
    }
  }, []);

  useEffect(() => {
    window.addEventListener('storage', handleStorageEvent);
    return () => {
      window.removeEventListener('storage', handleStorageEvent);
    };
  }, []);

  return (
    <AuthGuard>
      <LanguageProvider>
        <PopupModels>
          <UserRoleGuard>
            {companySettings?.is_zomo_on === 1 && <RevertButton />}
            <Header />
            <Container
              component={'main'}
              sx={{
                transition: 'all 0.5s ease 0s',
                minHeight: isMobile
                  ? 'calc(100svh - 300px)'
                  : 'calc(100vh - 200px)',
              }}
            >
              {children}
            </Container>
            <Footer />
          </UserRoleGuard>
        </PopupModels>
      </LanguageProvider>
    </AuthGuard>
  );
}
