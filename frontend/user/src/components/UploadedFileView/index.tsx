// Libraries
import { useState, useEffect } from 'react';
import styled from '@emotion/styled';
import Image from 'next/image';
import Box from '@mui/material/Box';
import IconButton from '@mui/material/IconButton';

// Utils
import { EMPTY_STRING } from '@common/constants/defaults';

// Icons
import DeleteIcon from '@mui/icons-material/Delete';

const ImageBox: any = styled(Box)`
  width: fit-content;
  height: fit-content;
  position: relative;
  margin-top: ${({ marginTop }: any) => marginTop || 0}px;
  margin-bottom: ${({ marginBottom }: any) => marginBottom || 0}px;

  img {
    vertical-align: top;
    width: ${({ width }) => width || '100%'};
    height: ${({ height }) => height || '100%'};
    border-radius: 8px;
    border: 1px solid var(--border-color);
    box-shadow: 0px 2px 4px 0px #00000040;
  }

  @media (min-width: 320px) and (max-width: 499px) {
    img {
      height: auto;
    }
  }

  .actions-icon {
    position: absolute;
    top: 8px;
    right: 8px;

    svg {
      fill: var(--error-text-color);
      width: 16px;
      height: 16px;
    }

    &:hover {
      background-color: var(--white-color);
    }
  }
`;

const UploadedFileView = ({
  loading,
  setLoading,
  src,
  width,
  height,
  alt,
  onClick,
  marginTop,
  marginBottom,
}: any) => {
  const [imageSrc, setImageSrc] = useState(EMPTY_STRING);

  const handleLoad = () => {
    setLoading(false);
  };

  const handleError = () => {
    setImageSrc('/images/no-image.png');
  };

  useEffect(() => {
    setImageSrc(EMPTY_STRING);
  }, [src]);

  return (
    <ImageBox
      marginTop={marginTop}
      marginBottom={marginBottom}
      width={width}
      height={height}
    >
      <Image
        src={imageSrc || src}
        alt={alt}
        width={0}
        height={0}
        sizes='(min-width: 808px) 100vw, 100vw'
        className='image-width-auto-max-width image-block'
        onLoad={handleLoad}
        onError={handleError}
      />
      {!loading && !imageSrc && (
        <IconButton
          aria-label='delete'
          className='actions-icon'
          onClick={onClick}
        >
          <DeleteIcon />
        </IconButton>
      )}
    </ImageBox>
  );
};

export default UploadedFileView;
