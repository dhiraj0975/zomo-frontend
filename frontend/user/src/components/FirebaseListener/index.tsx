'use client';

import { useEffect } from 'react';
import { listenToForegroundMessages } from '@/utils/firebase';

export default function FirebaseListener() {
  useEffect(() => {
    listenToForegroundMessages();
  }, []);

  return null; // no UI
}
