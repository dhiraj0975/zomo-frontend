'use client';
import { useEffect } from 'react';
import useAuth from '@/contexts/useAuth';
import { AuthGuard } from '@/guards/AuthGuard';

const DownloadLayout = ({ children }: { children: React.ReactNode }) => {
  const { logout, user } = useAuth();

  const handleStorageEvent = (event: StorageEvent) => {
    if (!event.key && !event.oldValue && !event.newValue) {
      logout(user?.email);
    }
  };

  useEffect(() => {
    const root = document.documentElement;
    root.setAttribute('data-theme', 'light');

    window.addEventListener('storage', handleStorageEvent);

    return () => {
      window.removeEventListener('storage', handleStorageEvent);
    };
  }, []);

  return <AuthGuard>{children}</AuthGuard>;
};

export default DownloadLayout;
