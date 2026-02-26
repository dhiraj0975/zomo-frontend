// Libraries
import { useState, useEffect } from 'react';
import styled from '@emotion/styled';
import Image from 'next/image';
import Box from '@mui/material/Box';
import IconButton from '@mui/material/IconButton';
import clsx from 'clsx';

// Utils
import { EMPTY_STRING, DEFAULT_IMAGE } from '@common/constants/defaults';

// Icons
import DeleteIcon from '@mui/icons-material/Delete';

const IconButtonStyled = styled(IconButton)`
  &:hover {
    background-color: var(--IconButton-hoverBg) !important;
  }
`;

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
  className,
  imageClassName,
  loading,
  setLoading,
  show,
  src,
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
    setImageSrc(DEFAULT_IMAGE);
  };

  useEffect(() => {
    setImageSrc(EMPTY_STRING);
  }, [src]);

  return (
    show && (
      <ImageBox
        marginTop={marginTop}
        marginBottom={marginBottom}
        className={className}
      >
        <Image
          src={imageSrc || src}
          alt={alt}
          width={0}
          height={0}
          sizes='(min-width: 808px) 100vw, 100vw'
          className={clsx(
            imageClassName || 'image-width-338-height-220',
            'image-block'
          )}
          onLoad={handleLoad}
          onError={handleError}
          priority
        />
        {!loading && !imageSrc && (
          <IconButtonStyled
            aria-label='delete'
            className='actions-icon'
            onClick={onClick}
          >
            <DeleteIcon />
          </IconButtonStyled>
        )}
      </ImageBox>
    )
  );
};

export default UploadedFileView;
