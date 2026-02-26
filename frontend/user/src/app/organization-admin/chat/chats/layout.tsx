'use client';
import useAuth from '@/contexts/useAuth';
import useLangTranslation from '@/contexts/useLangTranslation';
import SocketService from '@/utils/socket';
import React, { useEffect } from 'react';

const ChatLayout = ({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) => {
  useLangTranslation({
    menu: ['OrgAdmin'],
    sub_menu: {
      OrgAdmin: ['Menu', 'Chat'],
    },
  });
  const { user } = useAuth();

  useEffect(() => {
    if (!SocketService.socket) {
      SocketService.connect(user?.id);
    }
  }, []);

  return children;
};

export default ChatLayout;
