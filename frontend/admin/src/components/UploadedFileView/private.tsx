// Libraries
import { useState, useEffect } from 'react';
import styled from '@emotion/styled';
import Image from 'next/image';
import Box from '@mui/material/Box';

// Utils
import { EMPTY_STRING, DEFAULT_IMAGE } from '@common/constants/defaults';
import { decrypt } from '@/utils/crypto';
import { useServerToast } from '@/utils/serverError';

// API
import { useApiQueries } from '@/api';

const ImageBox: any = styled(Box)`
  position: relative;
  width: fit-content;
  height: fit-content;
  border-radius: 6px;
  background-color: var(--color-transparent);
  margin-top: ${({ marginTop }: any) => marginTop || 0}px;
  margin-bottom: ${({ marginBottom }: any) => marginBottom || 0}px;

  &:hover {
    .actions-icon {
      visibility: visible;
    }
  }

  img {
    width: auto;
    height: auto;
    border-radius: 6px;
  }

  .actions-icon {
    visibility: hidden;
    position: absolute;
    top: 8px;
    right: 8px;

    svg {
      fill: var(--color-text-error);
    }
  }
`;

const UploadedFileView = ({
  loading,
  setLoading,
  url,
  type,
  alt,
  marginTop,
  marginBottom,
}: any) => {
  const { getOneQuery } = useApiQueries();

  const serverErrorToast = useServerToast();

  const [imageSrc, setImageSrc] = useState(EMPTY_STRING);

  const handleLoad = () => {
    setLoading(false);
  };

  const handleError = () => {
    setImageSrc(DEFAULT_IMAGE);
  };

  const getFileViewer = async () => {
    if (!url) return;
    setLoading(true);
    try {
      const response: any = await getOneQuery('/user/get-file', {
        type: `${type}`,
        file: url,
      });
      if (response?.data?.data?.encrypted) {
        const { encrypted, contentType } = response.data.data;
        const base64 = decrypt(encrypted);
        setImageSrc(`data:${contentType};base64,${base64}`);
        return setLoading(false);
      }
      setLoading(false);
    } catch (error) {
      setLoading(false);
      return serverErrorToast(error);
    }
  };

  useEffect(() => {
    getFileViewer();
  }, []);

  return (
    url &&
    !loading && (
      <ImageBox marginTop={marginTop} marginBottom={marginBottom}>
        <Image
          src={imageSrc || DEFAULT_IMAGE}
          alt={alt}
          width={0}
          height={0}
          sizes='(min-width: 808px) 100vw, 100vw'
          className='image-width-338-height-220 image-block'
          onLoad={handleLoad}
          onError={handleError}
          priority
        />
      </ImageBox>
    )
  );
};

export default UploadedFileView;
