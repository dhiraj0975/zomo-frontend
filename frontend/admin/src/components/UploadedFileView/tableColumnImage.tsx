// Libraries
import { useState, useEffect, memo } from 'react';
import Image from 'next/image';
import clsx from 'clsx';

// Utils
import { EMPTY_STRING, DEFAULT_TABLE_IMAGE } from '@common/constants/defaults';

const TableColumnImage = ({
  src,
  alt,
  width,
  height,
  className,
  sizes,
}: any) => {
  const [imageSrc, setImageSrc] = useState(EMPTY_STRING);

  const handleError = () => {
    setImageSrc(DEFAULT_TABLE_IMAGE);
  };

  useEffect(() => {
    setImageSrc(EMPTY_STRING);
  }, [src]);

  return (
    <Image
      src={imageSrc || src}
      alt={alt}
      width={width}
      height={height}
      sizes={sizes}
      className={clsx('image-border-radius-6', className)}
      onError={handleError}
      priority
    />
  );
};

export default memo(
  TableColumnImage,
  (prevProps, nextProps) => prevProps.src === nextProps.src
);
