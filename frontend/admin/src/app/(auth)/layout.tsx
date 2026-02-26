'use client';

// Libraries
import { useEffect } from 'react';

// Common Components
import { GuestGuard } from '@/guards/GuestGuard';

// Utils
import {
  ACCESS_TOKEN_KEY,
  REFRESH_TOKEN_KEY,
  USER_META_KEY,
} from '@common/constants/defaults';
import {
  setAccessToken,
  setRefreshToken,
  setUserMeta,
} from '@/utils/localStorage';

// Hook
import useAuth from '@/contexts/useAuth';

export default function AuthLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const { initialize, updateProfile } = useAuth();

  const handleStorage = (key: string, value: any) => {
    const handlers: Record<string, () => void> = {
      [ACCESS_TOKEN_KEY]: () => setAccessToken(value),
      [REFRESH_TOKEN_KEY]: () => setRefreshToken(value),
      [USER_META_KEY]: () => {
        const parsedValue = JSON.parse(value);
        setUserMeta(parsedValue);
        updateProfile(parsedValue);
        initialize();
      },
    };

    (handlers[key] || initialize)();
  };

  const handleStorageEvent = (event: any) => {
    if (event.key && !event.oldValue && event.newValue) {
      handleStorage(event.key, event.newValue);
    }
  };

  useEffect(() => {
    window.addEventListener('storage', handleStorageEvent);

    return () => {
      window.removeEventListener('storage', handleStorageEvent);
    };
  }, []);

  return <GuestGuard>{children}</GuestGuard>;
}
