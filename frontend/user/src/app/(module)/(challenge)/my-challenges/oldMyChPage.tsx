'use client';

// React and State Management
import { useLayoutEffect } from 'react';

// Next.js
import { useRouter } from 'next/navigation';

// Contexts
import useLangTranslation from '@/contexts/useLangTranslation';

// Utils
import _map from 'lodash/map';
import _isEmpty from 'lodash/isEmpty';

const MyChallengeModule = () => {
  useLangTranslation({
    menu: ['Challenge'],
    sub_menu: {
      Challenge: ['MyChallenges', 'Activity'],
    },
  });
  const router = useRouter();
  useLayoutEffect(() => {
    return router.push('/join-challenges');
  }, []); // Prefetch the page
  return null;
};

export default MyChallengeModule;
