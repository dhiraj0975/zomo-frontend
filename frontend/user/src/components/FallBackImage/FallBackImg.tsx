'use client';
import { Fragment, memo, useEffect, useState } from 'react';
import Image from 'next/image';
import styled from '@emotion/styled';
import _slice from 'lodash/slice';
import useMediaQuery from '@mui/material/useMediaQuery';
import { useErrorToast } from '@/utils/serverError';
import { SCREEN_SOLUTION } from '@common/constants/defaults';
import _include from 'lodash/includes';
import _map from 'lodash/map';
import { RootState, useSelector } from '@/redux/store';
import useAuth from '@/contexts/useAuth';

const StyledImage = styled(Image, {
  shouldForwardProp: (prop) => prop !== 'sx',
})((props: any) => ({
  ...props.sx,
}));

const FallBackImg = ({
  loading,
  setLoading,
  src,
  fallbackSrc = '/images/no-image.png',
  fallbackSrcSize = { width: 25, height: 27 },
  alt = 'image',
  width,
  height,
  sx = {},
  href,
  bucketImaga,
  type,
  setNotFound,
  downloadFile = false,
  svgWidth,
  svgHeight,
  putDownlaod,
  className,
  userId,
  ...rest
}: any) => {
  const [imageSrc, setImageSrc] = useState(src || fallbackSrc);
  const [sizeXY, setSizeXY] = useState({ width, height });
  const isTablet = useMediaQuery(SCREEN_SOLUTION.TABLET);
  const isMobile = useMediaQuery(SCREEN_SOLUTION.MOBILE);

  const handleError = () => {
    setImageSrc(fallbackSrc);
    setSizeXY(fallbackSrcSize);
  };

  useEffect(() => {
    if (src) {
      setImageSrc(src);
    } else {
      setImageSrc(fallbackSrc);
    }
  }, [src]);

  return (
    <Fragment>
      <StyledImage
        className={className}
        src={imageSrc}
        alt={alt}
        width={sizeXY.width}
        height={sizeXY.height}
        sx={{
          ...sx,
        }}
        onError={handleError}
        unoptimized
        priority
        {...rest}
      />
    </Fragment>
  );
};

export default memo(
  FallBackImg,
  (prevProps, nextProps) => prevProps.src === nextProps.src
);
