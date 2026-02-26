'use client';

// Libraries
import { useState, useEffect, Fragment } from 'react';
import { useParams } from 'next/navigation';
import Stack from '@mui/material/Stack';

// Common Components
import Button from '@/components/Button';
import { BUTTON_TYPE, BUTTON_VARIANT_TYPE } from '@common/constants/defaults';
import LoadingScreen from '@/components/LoadingScreen';

// Utils
import { NULL } from '@common/constants/defaults';
import Meta from '@/utils/meta';
import { useErrorToast, useServerToast } from '@/utils/serverError';
import { decrypt } from '@/utils/crypto';

// API
import { useApiQueries } from '@/api';
import { downloadFileFromBase64 } from '@common/helpers/document';
import useAuth from '@/contexts/useAuth';
import { NoDataFoundSvg } from '@/images/common/comminSvgFile';
import Box from '@mui/material/Box';
import { getTranslationStorage } from '@/utils/localStorage';

const DownloadDocument = () => {
  const { addUpdateQuery } = useApiQueries();

  const translationData: any = getTranslationStorage();
  const sorryText = translationData?.[`We're sorry`] || ` We're sorry`;
  const noDocumentText = translationData?.['No Document'] || 'No Document';
  const foundText = translationData?.['Found'] || 'Found';
  const closeButtonText = translationData?.['Close Window'] || 'Close Window';
  const params = useParams<{ type: string; itemId: string }>();
  const type = params?.type ? parseInt(params?.type) : null;
  const itemId = params?.itemId ? parseInt(params?.itemId) : null;
  const errorToast = useErrorToast('error');
  const serverErrorToast = useServerToast();
  const { user } = useAuth();

  const [loading, setLoading] = useState(true);
  const [file, setFile] = useState<any>(NULL);

  const getDownloadFile = async () => {
    if (!itemId) {
      setLoading(false);
      return errorToast('Item ID is required to download the document.');
    }
    try {
      const response: any = await addUpdateQuery('/user/get-file', {
        type: `${type}`,
        file: ' ',
        item_id: itemId,
        role_id: user?.role_id,
        user_id: user?.id,
        org_id: user?.org_id,
      });
      if (response?.data?.data?.encrypted) {
        const { encrypted, file, contentType } = response?.data?.data;
        const base64 = decrypt(encrypted);
        return setFile({ base64, fileName: file, mimeType: contentType });
      }
      setLoading(false);
    } catch (error) {
      setLoading(false);
      return serverErrorToast(error);
    }
  };

  useEffect(() => {
    if (!type) {
      return errorToast('Document type is required.');
    } else {
      getDownloadFile();
    }
  }, []);

  if (file) {
    return downloadFileFromBase64(file.base64, file?.fileName, file?.mimeType);
  }

  if (loading) {
    return (
      <Box
        sx={{
          display: 'flex',
          justifyContent: 'center',
          alignItems: 'center',
          flexDirection: 'column',
          height: '70vh',
          width: '50%',
        }}
      >
        <LoadingScreen />
      </Box>
    );
  }

  return (
    <Stack
      justifyContent='center'
      alignItems='center'
      gap={3}
      height={'100vh'}
      padding={2}
      sx={{
        svg: {
          maxWidth: '30rem',
          maxHeight: '30rem',
          width: '100%',
          height: '100%',
        },
      }}
    >
      <Meta title='Download Document' description='' />
      <Fragment>
        <NoDataFoundSvg
          line={sorryText}
          line1={noDocumentText}
          line2={foundText}
        />
        <Button
          type={BUTTON_TYPE.SUBMIT}
          variant={BUTTON_VARIANT_TYPE.CONTAINED}
          text={closeButtonText}
          backgroundColor='var(--error-text-color)'
          borderColor='var(--error-text-color)'
          onClick={() => window.close()}
          width={'fit-content'}
        />
      </Fragment>
    </Stack>
  );
};

export default DownloadDocument;
