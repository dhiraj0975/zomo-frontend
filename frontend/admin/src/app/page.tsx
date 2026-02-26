'use client';

// Libraries
import { useEffect, useMemo } from 'react';
import { usePathname, useRouter } from 'next/navigation';

// Common Components
import LoadingScreen from '@/components/LoadingScreen';

// Utils
import { getAccessToken, getUserMeta } from '@/utils/localStorage';
import { redirectToModule } from '@common/helpers/defaults';

const LandingPage = () => {
  const router = useRouter();
  const pathname = usePathname();

  const accessToken = useMemo(() => getAccessToken(), []);
  const userDetails = useMemo(() => getUserMeta(), []);

  useEffect(() => {
    if (pathname?.startsWith('/_')) return;
    if (!accessToken) {
      router.replace('/login');
      return;
    }
    redirectToModule(userDetails?.role_id, router);
  }, [accessToken, userDetails, pathname, router]);

  return <LoadingScreen />;
};

export default LandingPage;
