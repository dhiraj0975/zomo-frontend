// Libraries
import { useState, useEffect } from 'react';
import Image from 'next/image';
import clsx from 'clsx';

// Utils
import { EMPTY_STRING } from '@common/constants/defaults';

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
    setImageSrc('/images/dashboard/no-image-table.png');
  };

  useEffect(() => {
    setImageSrc(EMPTY_STRING);
  }, [src]);

  return (
    <Image
      src={imageSrc ? imageSrc : `${src}?${Date.now()}`}
      alt={alt}
      width={width}
      height={height}
      sizes={sizes}
      className={clsx('image-border-radius-6', className)}
      onError={handleError}
    />
  );
};

export default TableColumnImage;
