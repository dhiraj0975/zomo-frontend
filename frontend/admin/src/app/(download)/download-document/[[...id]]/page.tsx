'use client';

// Libraries
import { useState, useEffect } from 'react';
import { useSearchParams, useParams } from 'next/navigation';
import Box from '@mui/material/Box';
import Typography from '@mui/material/Typography';

// Common Components
import Button from '@/components/Button';
import LoadingScreen from '@/components/LoadingScreen';

// Utils
import {
  BUTTON_TYPE,
  BUTTON_VARIANT_TYPE,
  UNDEFINED,
  NULL,
} from '@common/constants/defaults';
import Meta from '@/utils/meta';
import { useErrorToast, useServerToast } from '@/utils/serverError';
import { downloadFileFromBase64 } from '@common/helpers/document';
import { decrypt } from '@/utils/crypto';

// API
import { useApiQueries } from '@/api';

// Hook
import useAuth from '@/contexts/useAuth';

const DownloadDocument = () => {
  const params = useParams<{ id: string[] }>();
  const type = params?.id?.[0] ? parseInt(params.id[0]) : NULL;
  const docId = params?.id?.[1] ? parseInt(params.id[1]) : NULL;

  const { logout, user } = useAuth();

  const { getOneQuery } = useApiQueries();
  const searchParams = useSearchParams();
  const errorToast = useErrorToast('error');
  const serverErrorToast = useServerToast();
  const url: any = searchParams.get('url');

  const [loading, setLoading] = useState(true);
  const [file, setFile] = useState<any>(NULL);

  const getDownloadFile = async () => {
    if (!url && !docId) return;
    try {
      const response: any = await getOneQuery('/user/get-file', {
        type: `${type}`,
        role_id: type === 18 ? 1 : UNDEFINED,
        item_id: type === 15 || type === 18 ? docId : UNDEFINED,
        file: type !== 15 ? url : UNDEFINED,
      });
      if (response?.data?.data?.encrypted) {
        const { encrypted, file, contentType } = response.data.data;
        const base64 = decrypt(encrypted);
        return setFile({ base64, fileName: file, mimeType: contentType });
      }
      setLoading(false);
      serverErrorToast(response);
    } catch (error) {
      setLoading(false);
      return serverErrorToast(error);
    }
  };

  useEffect(() => {
    if (!type) return errorToast('Document type is required.');
    if (type === 15 && !docId) errorToast('Document id is required.');
    getDownloadFile();
  }, []);

  const handleStorageEvent = (event: any) => {
    if (!event.key && !event.oldValue && !event.newValue) logout(user?.email);
  };

  useEffect(() => {
    window.addEventListener('storage', handleStorageEvent);

    return () => {
      window.removeEventListener('storage', handleStorageEvent);
    };
  }, []);

  if (file)
    return downloadFileFromBase64(file?.base64, file?.fileName, file?.mimeType);

  if (loading) return <LoadingScreen />;

  return (
    <Box className='flex-justify-align' width='100%' height='100%'>
      <Meta title='Download Document' description='' />
      <Box className='flex-column-align-center'>
        <Typography
          variant='h2'
          fontSize={40}
          color='var(--color-text-error)'
          textTransform='none'
          marginBottom={2.5}
        >
          No File Found
        </Typography>
        <Button
          type={BUTTON_TYPE.SUBMIT}
          variant={BUTTON_VARIANT_TYPE.CONTAINED}
          text='Close Window'
          backgroundColor='var(--color-text-error)'
          borderColor='var(--color-text-error)'
          onClick={() => window.close()}
          width={130}
        />
      </Box>
    </Box>
  );
};

export default DownloadDocument;
