'use client';
import { useRouter } from 'next/navigation';
import { useEffect } from 'react';

const FitnessVideoPage = () => {
  const router = useRouter();

  useEffect(() => {
    router.replace('/fitness-videos/fitness-journey-videos');
  }, []);

  return <div></div>;
};

export default FitnessVideoPage;
