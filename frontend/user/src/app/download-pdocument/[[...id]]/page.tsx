'use client';

// Libraries
import { useState, useEffect, Fragment } from 'react';
import { useParams } from 'next/navigation';
import Box from '@mui/material/Box';

// Common Components
import Button from '@/components/Button';
import LoadingScreen from '@/components/LoadingScreen';

// Utils
import {
  BUTTON_TYPE,
  BUTTON_VARIANT_TYPE,
  NULL,
} from '@common/constants/defaults';
import Meta from '@/utils/meta';
import { useErrorToast, useServerToast } from '@/utils/serverError';
import { downloadFileFromBase64 } from '@common/helpers/document';
import { decrypt } from '@/utils/crypto';

// API
import { useApiQueries } from '@/api';

// Hook
import Stack from '@mui/material/Stack';
import { NoDataFoundSvg } from '@/images/common/comminSvgFile';
import { getTranslationStorage } from '@/utils/localStorage';

const DownloadDocument = () => {
  const params = useParams<{
    id: string[];
  }>();
  const type = params?.id?.[0] ? parseInt(params?.id[0]) : NULL;
  const itemId = params?.id?.[1] ? parseInt(params?.id[1]) : NULL;
  const translationData: any = getTranslationStorage();
  const sorryText = translationData?.[`We're sorry`] || ` We're sorry`;
  const noDocumentText = translationData?.['No Document'] || 'No Document';
  const foundText = translationData?.['Found'] || 'Found';
  const closeButtonText = translationData?.['Close Window'] || 'Close Window';
  const { addUpdateQuery } = useApiQueries();
  const errorToast = useErrorToast('error');
  const serverErrorToast = useServerToast();

  const [loading, setLoading] = useState(true);
  const [file, setFile] = useState<any>(NULL);

  const getDownloadFile = async () => {
    if (!itemId) {
      setLoading(false);
      return errorToast('Item ID is required to download the document.');
    }
    try {
      const response: any = await addUpdateQuery('/user/get-public-file', {
        type: `${type}`,
        item_id: itemId,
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
