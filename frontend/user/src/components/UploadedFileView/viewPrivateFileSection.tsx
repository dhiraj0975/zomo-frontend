// Libraries
import React, { useState } from 'react';
import styled from '@emotion/styled';
import Box from '@mui/material/Box';
import _trim from 'lodash/trim';

// Common Components
import FallbackImage from '@/components/FallBackImage';
import ActionButton from '@/components/Table/actionButton';

// Utils
import { EMPTY_FIELD, EMPTY_STRING } from '@common/constants/defaults';

// Icons
import { Download } from '@mui/icons-material';

const ViewPrivateFileSection = ({
  type,
  fileUrl,
  schedule_id,
  width = 299,
  height = 115,
  svgHeight,
  svgWidth,
  dowenloadIcon = true,
  className = '',
  displayPdf = false,
  borderColor = 'var(--border-color)',
}: {
  type: string;
  fileUrl: string;
  schedule_id?: string | number;
  width?: number | string;
  height?: number | string;
  svgHeight?: any;
  svgWidth?: any;
  dowenloadIcon?: boolean;
  className?: string;
  displayPdf?: boolean;
  borderColor?: string;
}) => {
  const [fileDownload, setFileDownload] = useState<boolean>(false);
  const [downloadButtonLoading, setDownloadButtonLoading] =
    useState<boolean>(false);

  const imageStyled = {
    cursor: 'pointer',
    width: '100%',
    height: 'auto',
    maxWidth: width,
    maxHeight: height,
    objectFit: 'contain',
  };

  const BoxStyled = {
    cursor: 'pointer',
    width: 'fit-content',
    position: 'relative',
    borderRadius: '12px',
    border: '1px solid var(--border-color)',
    borderColor: borderColor,
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
  };

  return fileUrl && _trim(fileUrl) !== EMPTY_STRING ? (
    <Box minWidth={{ xs: '100%', md: width }} minHeight={height} sx={BoxStyled}>
      {dowenloadIcon && (
        <Box
          sx={{
            position: 'absolute',
            top: '8px',
            right: '8px',
            zIndex: 1,
            borderRadius: '12px',
          }}
          onClick={() => setFileDownload(true)}
        >
          <ActionButton
            icon={
              <Download
                sx={{
                  fontSize: '20px',
                }}
              />
            }
            title='Download'
            placement='bottom'
            mr='0'
            loading={downloadButtonLoading}
          />
        </Box>
      )}
      <FallbackImage
        displayPdf={displayPdf}
        className={className}
        bucketImaga={fileUrl}
        type={type}
        schedule_id={schedule_id}
        alt='attachments'
        downloadFile={fileDownload}
        width={width}
        height={height}
        sx={imageStyled}
        svgHeight={svgHeight}
        svgWidth={svgWidth}
        unoptimized
        fallbackSrcSize={{
          width: width,
          height: height,
        }}
        putDownlaod={() => setFileDownload(false)}
        downloadBtnLoad={(value: boolean) => setDownloadButtonLoading(value)}
      />
    </Box>
  ) : (
    EMPTY_FIELD
  );
};

export default ViewPrivateFileSection;
