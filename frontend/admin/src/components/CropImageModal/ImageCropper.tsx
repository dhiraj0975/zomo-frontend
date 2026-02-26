// Libraries
import { useState, useRef } from 'react';
import styled from '@emotion/styled';
import Box from '@mui/material/Box';
import Slider from '@mui/material/Slider';
import Image from 'next/image';
import ReactCrop, { Crop, centerCrop, makeAspectCrop } from 'react-image-crop';
import 'react-image-crop/dist/ReactCrop.css';

import { NULL } from '@common/constants/defaults';

const ASPECT_RATIO = 1;
const MIN_DIMENSION = 300;

const StyledImage: any = styled(Image)`
  transform: ${({ transform }: any) => transform};
  width: auto;
  height: auto;
`;

const StyledSlider: any = styled(Slider)`
  margin-top: 16px;
`;

const centerAspectCrop = (
  mediaWidth: number,
  mediaHeight: number,
  aspect: number
) => {
  return centerCrop(
    makeAspectCrop(
      {
        unit: '%',
        width: 90,
      },
      aspect,
      mediaWidth,
      mediaHeight
    ),
    mediaWidth,
    mediaHeight
  );
};

const ImagesCropper = ({
  imageToCrop,
  onImageCropped,
  circularCrop,
  customAspect,
}: any) => {
  const imageRef = useRef<HTMLImageElement>(NULL);
  const [crop, setCrop] = useState<Crop>();
  const [scale, setScale] = useState(1);
  const [rotate, setRotate] = useState(0);
  const [aspect, setAspect] = useState<number | undefined>(
    customAspect || 1500 / 503
  );

  const onImageLoad = (e: React.SyntheticEvent<HTMLImageElement>) => {
    const { width, height } = e.currentTarget;
    if (circularCrop) {
      const cropWidthInPercent = (MIN_DIMENSION / width) * 100;
      const crop = makeAspectCrop(
        {
          unit: '%',
          width: cropWidthInPercent,
        },
        ASPECT_RATIO,
        width,
        height
      );
      const centeredCrop = centerCrop(crop, width, height);
      setCrop(centeredCrop);
      return;
    }
    if (aspect) {
      setCrop(centerAspectCrop(width, height, aspect));
    }
  };

  const makeClientCrop = async (crop: any) => {
    if (imageRef.current && crop.width && crop.height) {
      const croppedImageUrl = await getCroppedImg(imageRef.current, crop);
      onImageCropped(croppedImageUrl);
    }
  };

  const getCroppedImg = (image: any, crop: any) => {
    return new Promise((resolve, reject) => {
      const canvas = document.createElement('canvas');
      const pixelRatio = window.devicePixelRatio;
      const scaleX = image.naturalWidth / image.width;
      const scaleY = image.naturalHeight / image.height;
      const ctx: any = canvas.getContext('2d');

      canvas.width = crop.width * pixelRatio * scaleX;
      canvas.height = crop.height * pixelRatio * scaleY;

      ctx.setTransform(pixelRatio, 0, 0, pixelRatio, 0, 0);
      ctx.imageSmoothingQuality = 'high';

      ctx.fillStyle = '#FFFFFF';
      ctx.fillRect(0, 0, canvas.width, canvas.height);

      ctx.drawImage(
        image,
        crop.x * scaleX,
        crop.y * scaleY,
        crop.width * scaleX,
        crop.height * scaleY,
        0,
        0,
        crop.width * scaleX,
        crop.height * scaleY
      );

      const compressImage = (quality: number) => {
        canvas.toBlob(
          (blob: any) => {
            if (blob.size > 5 * 1024 * 1024) {
              compressImage(quality - 0.1);
            } else {
              resolve(URL.createObjectURL(blob));
            }
          },
          'image/jpeg',
          quality
        );
      };

      compressImage(1);
    });
  };

  const handleChange = (event: Event, newValue: any) => {
    setScale(newValue as number);
  };

  return (
    <Box>
      <ReactCrop
        crop={crop as Crop}
        onChange={(_, percentCrop) => setCrop(percentCrop)}
        onComplete={(crop) => makeClientCrop(crop)}
        aspect={circularCrop ? ASPECT_RATIO : aspect ?? ASPECT_RATIO}
        circularCrop={circularCrop}
        locked={circularCrop}
        minWidth={circularCrop ? MIN_DIMENSION : 100}
        minHeight={circularCrop ? MIN_DIMENSION : 100}
        maxWidth={circularCrop && MIN_DIMENSION}
        maxHeight={circularCrop && MIN_DIMENSION}
      >
        <StyledImage
          ref={imageRef}
          src={imageToCrop}
          alt='Crop me'
          width={0}
          height={0}
          onLoad={onImageLoad}
          transform={`scale(${scale}) rotate(${rotate}deg)`}
        />
      </ReactCrop>
      <StyledSlider
        shiftStep={1}
        step={1}
        marks
        min={1}
        max={5}
        valueLabelDisplay='auto'
        value={scale}
        onChange={handleChange}
        aria-label='Default'
      />
    </Box>
  );
};

export default ImagesCropper;
