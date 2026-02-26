// Libraries
import useAuth from '@/contexts/useAuth';
import { useRouter, usePathname } from 'next/navigation';
import { useLayoutEffect, useState } from 'react';

// Common Components
import LoadingScreen from '@/components/LoadingScreen';

export const AuthGuard = ({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) => {
  const { isAuthenticated, isInitialized, logoutFlag, callbackPath } =
    useAuth();
  const router = useRouter();
  const pathname = usePathname();
  const [redirecting, setRedirecting] = useState(false);

  useLayoutEffect(() => {
    if (!isInitialized) return;

    if (!isAuthenticated) {
      const redirectPath = callbackPath?.pathname || (!logoutFlag && pathname);
      const redirectUrl = redirectPath
        ? `/login?redirect=${encodeURIComponent(redirectPath)}&role=${
            callbackPath?.role
          }`
        : '/login';

      setRedirecting(true);
      router.push(redirectUrl);
    }
  }, [
    isAuthenticated,
    isInitialized,
    logoutFlag,
    callbackPath,
    pathname,
    router,
  ]);

  if (!isInitialized || redirecting) return <LoadingScreen />;

  return children;
};
