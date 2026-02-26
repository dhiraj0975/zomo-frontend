'use client';

import { Fragment, memo, useEffect, useState } from 'react';
import Image from 'next/image';
import styled from '@emotion/styled';
import { useApiQueries } from '@/api';
import _slice from 'lodash/slice';
import { decrypt } from '@/utils/crypto';
import {
  FileNewSvg,
  PdfNewSvg,
  DocFileSvg,
  ZipFileSvg,
} from '@/images/common/comminSvgFile';
import CircularProgress from '@mui/material/CircularProgress';
import { directDownloadFile } from '@common/helpers/document';
import { useErrorToast } from '@/utils/serverError';
import _include from 'lodash/includes';
import _map from 'lodash/map';
import { RootState, useSelector } from '@/redux/store';
import useAuth from '@/contexts/useAuth';
import Box from '@mui/material/Box';

const StyledImage = styled(Image, {
  shouldForwardProp: (prop) => !['sx'].includes(prop),
})((props: any) => ({
  ...props.sx,
}));

// '1' is for Covid record and certificate…
// '2' is for Activity Form…
// '3' is for Health Form…
// 'A' is for Reimbursement Form…
// '5' is for Covid Passport…
// '6' is for Company Welcome User Attachment…
// '7' is for My Plan in On Screen Shot Upload Image…
// '8' is for Import User Files…
// '9' is for Schedule Challenge in Import User Rejected Files…
// '10' is for Schedule Challenge in Import Mile Files…
// '11' is for Health Data Import Files…
// '12' is for Health Data Import Rejected, Created, and Updated Files…
// '13' is for Challenge Weight, Export, Rejected, Created, and Updated Files…
// '14' is for Challenge Recipe Image…
// '15' is for Document Download…

const FallbackImage = ({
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
  schedule_id,
  userId,
  displayPdf = false,
  downloadBtnLoad = () => {},
  item_id,
  ...rest
}: any) => {
  const { addUpdateQuery } = useApiQueries();
  const [imageSrc, setImageSrc] = useState(src || fallbackSrc);
  const [sizeXY, setSizeXY] = useState({ width, height });
  const { theme } = useSelector((state: RootState) => state.commonSlice);
  const [fileTExt, setFileExt] = useState('');
  const errorTost = useErrorToast('error');
  const [pirvateImageLoading, setPirvateImageLoading] = useState(false);

  const isSupportedFileType = (ext: any) =>
    [
      'doc',
      'docx',
      'pdf',
      'xls',
      'xlsx',
      'ppt',
      'pptx',
      'txt',
      'csv',
      'zip',
      'heic',
    ].includes(ext);

  const handleLoad = () => {
    setLoading && setLoading(false);
  };
  const { user } = useAuth();

  const handleError = () => {
    if (fileTExt === 'heic') {
      errorTost(
        'HEIC files are only supported in the IOS/Apple devices. For other devices please download the file to view it on your device.'
      );
    }
    setImageSrc(fallbackSrc);
    setSizeXY(fallbackSrcSize); // Set fallback size
  };

  const getDownloadFile = async () => {
    try {
      setLoading && setLoading(true);
      setPirvateImageLoading(true);
      downloadBtnLoad(true);
      const response = await addUpdateQuery('/user/get-file', {
        type,
        file: bucketImaga,
        user_id: userId || user?.id,
        org_id: user?.org_id,
        schedule_id,
        item_id,
      });

      if (response?.data?.success === 1) {
        const data = response?.data?.data;
        setFileExt(data?.extention);
        const decrypted = decrypt(data?.encrypted);
        const dataUrl = `data:${data?.ContentType};base64,${decrypted}`;
        setImageSrc(dataUrl);

        if (downloadFile) {
          const fileName = data?.file || 'downloaded-file';
          directDownloadFile(dataUrl, fileName);
          putDownlaod(false);
        }
      } else {
        handleError();
        putDownlaod(false);
      }
    } catch (error) {
      handleError();
    } finally {
      setPirvateImageLoading(false);
      downloadBtnLoad(false);
      setLoading && setLoading(false);
    }
  };

  // useEffect(() => {
  //   if (bucketImaga) {
  //     getDownloadFile();
  //   } else {
  //     setImageSrc(src);
  //   }
  // }, [
  //   bucketImaga,
  //   src,
  //   // isTablet,
  //   // isMobile,
  //   downloadFile,
  //   theme,
  // ]);

  useEffect(() => {
    if (bucketImaga) {
      getDownloadFile();
    } else {
      setImageSrc(src);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [bucketImaga, src, theme]);

  useEffect(() => {
    if (downloadFile && bucketImaga) {
      getDownloadFile();
    }
  }, [downloadFile]);

  return (
    <Fragment>
      {!downloadFile && pirvateImageLoading ? (
        <CircularProgress
          size={20}
          sx={{ color: 'var(--primary-button-background-color)' }}
        />
      ) : fileTExt === 'pdf' && displayPdf ? (
        <Box
          sx={{
            height: svgHeight || { xs: 'auto', sm: '110px', md: '150px' },
            width: svgWidth || { xs: '100%', sm: '110px', md: '150px' },
          }}
        >
          <PdfNewSvg
            height={svgHeight}
            width={svgWidth}
            onClick={rest?.onClick}
          />
        </Box>
      ) : fileTExt === 'docx' && displayPdf ? (
        <Box
          sx={{
            height: svgHeight || { xs: 'auto', sm: '110px', md: '150px' },
            width: svgWidth || { xs: '100%', sm: '110px', md: '150px' },
          }}
        >
          <DocFileSvg
            height={svgHeight}
            width={svgWidth}
            onClick={rest?.onClick}
          />
        </Box>
      ) : fileTExt === 'zip' && displayPdf ? (
        <Box
          sx={{
            height: svgHeight || { xs: 'auto', sm: '110px', md: '150px' },
            width: svgWidth || { xs: '100%', sm: '110px', md: '150px' },
          }}
        >
          <ZipFileSvg
            height={svgHeight}
            width={svgWidth}
            onClick={rest?.onClick}
          />
        </Box>
      ) : isSupportedFileType(fileTExt) ? (
        <Box
          sx={{
            height: svgHeight || { xs: 'auto', sm: '110px', md: '150px' },
            width: svgWidth || { xs: '100%', sm: '110px', md: '150px' },
          }}
        >
          <DocFileSvg
            height={svgHeight}
            width={svgWidth}
            onClick={rest?.onClick}
          />
        </Box>
      ) : (
        <StyledImage
          {...rest}
          className={className}
          src={imageSrc}
          alt={alt}
          width={sizeXY.width}
          height={sizeXY.height}
          sx={{
            ...sx,
          }}
          onLoad={handleLoad}
          onError={handleError}
          unoptimized
          priority
        />
      )}
    </Fragment>
  );
};

export default // memo(
FallbackImage;
//,  (prevProps, nextProps) => prevProps.src === nextProps.src
//);
