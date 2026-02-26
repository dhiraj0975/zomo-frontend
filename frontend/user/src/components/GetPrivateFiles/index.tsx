'use client';
import { useApiQueries } from '@/api';
import useAuth from '@/contexts/useAuth';
import { decrypt } from '@/utils/crypto';
import Image from 'next/image';
import React, { useState } from 'react';

const GetPrivateFile = ({ type, link, src }: any) => {
  const { addUpdateQuery } = useApiQueries();
  const [loading, setLoading] = useState(false);
  const [imageSrc, setImageSrc] = useState(src);
  const { user } = useAuth();
  const handleError = () => {
    setImageSrc('/images/no-image.png');
  };

  const getDownloadFile = async () => {
    setLoading(true);
    try {
      const response = await addUpdateQuery('/user/get-file', {
        type,
        file: link,
        user_id: user?.id,
        org_id: user?.org_id,
      });

      if (response?.data?.success === 1) {
        const data = response?.data.data;
        // Decrypt the data
        const base64 = decrypt(data?.encrypted);
        setImageSrc(base64);
      } else {
        handleError();
      }
    } catch (error) {
      handleError();
    } finally {
      setLoading(false);
    }
  };

  return (
    <Image
      src={imageSrc}
      alt='logo'
      width={499}
      height={205}
      className='border-radius-12 image-width-100-height-auto'
    />
  );
};

export default GetPrivateFile;
