// Libraries
import { useEffect } from 'react';
import { useDropzone } from 'react-dropzone';
import IconButton from '@mui/material/IconButton';
import styled from '@emotion/styled';
import Box from '@mui/material/Box';
import _includes from 'lodash/includes';
import clsx from 'clsx';

// Utils
import { NULL, SCREEN_SOLUTION, UNDEFINED } from '@common/constants/defaults';
import { useErrorToast } from '@/utils/serverError';
import {
  formatFileSize,
  checkImageURL,
  getFileNameFromUrl,
} from '@common/helpers/defaults';
import { getBase64 } from '@common/helpers/document';

// Icons
import { UploadIcon } from '@/images/icons/input';
import DeleteIcon from '@mui/icons-material/Delete';
import CheckCircleIcon from '@mui/icons-material/CheckCircle';
import CircleIcon from '@mui/icons-material/Circle';
import { useTranslation } from '@/contexts/LangContext';
import useMediaQuery from '@mui/material/useMediaQuery';
import Stack from '@mui/material/Stack';
import Typography from '@mui/material/Typography';

import _size from 'lodash/size';
import _isEmpty from 'lodash/isEmpty';
import _map from 'lodash/map';
import {
  FileNewSvg,
  PdfNewSvg,
  XlsxCsvSvg,
} from '@/images/common/comminSvgFile';
import FallBackImage from '../FallBackImage';
import Skeleton from '@mui/material/Skeleton';

const Container: any = styled.div`
  width: ${({ width }: any) => width || 300}px;
  max-width: ${({ maxWidth }: any) => maxWidth};
  min-width: ${({ minWidth }: any) => minWidth};
  border-radius: ${({ borderRadius }: any) => borderRadius || 4}px;
  opacity: ${({ disabled }: any) => (disabled ? 0.5 : 1)};
  pointer-events: ${({ disabled }: any) => (disabled ? 'none' : 'auto')};

  &&.isDragActive {
    section {
      border-color: #a6d5fa7d;
    }

    .section-content {
      background-color: #a6d5fa61;
    }
  }

  .section-content {
    border-radius: 8px;
    border: 1px solid
      ${({ error }: any) =>
        error ? 'var(--error-text-color)' : 'var(--input-border-color)'};
    cursor: pointer;

    &:hover {
      border-color: var(--primary-button-background-color);
      background-color: var(--primary-button-back-opacity);
    }

    padding: 20px;
    text-align: center;
    width: 100%;
    display: flex;
    flex-direction: column;
    justify-content: center;
    align-items: center;
  }
`;

const ViewImage: any = styled(Stack)`
  padding: 20px;
  width: 100%;
  justify-content: space-between;
  align-items: center;
  grid-gap: 10px;

  .icon {
    display: flex;
    align-items: center;
  }
  .name {
    overflow: hidden;
    word-break: break-all;
    display: -webkit-box;
    -webkit-line-clamp: 1;
    -webkit-box-orient: vertical;
  }
`;

const StyledDropZone = ({
  className,
  uploadedFile,
  uploadFile,
  width,
  error,
  errorToastMsg,
  borderRadius,
  height,
  helperText,
  previewWidth,
  previewHeight,
  label,
  required,
  maxWidth,
  minWidth,
  multiple,
  maxFile,
  fileTypeError,
  maxSize = 2,
  accept = {
    'image/*': [
      '.png',
      '.jpeg',
      '.jpg',
      '.gif',
      '.heic',
      '.svg',
      '.jfif',
      '.bmp',
    ],
    'application/pdf': ['.pdf'],
    'application/msword': ['.doc'],
    'application/vnd.openxmlformats-officedocument.wordprocessingml.document': [
      '.docx',
    ],
    'application/vnd.ms-excel': ['.xls'],
    'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet': [
      '.xlsx',
    ],
    'text/csv': ['.csv'],
    'text/plain': ['.txt'],
  },
  errorMsg,
  loading,
  disabled = false,
}: any) => {
  const isMobile = useMediaQuery(SCREEN_SOLUTION.MOBILE);

  const { t } = useTranslation();
  const errorToast = useErrorToast('error');
  const {
    getRootProps,
    getInputProps,
    isDragActive,
    acceptedFiles,
    fileRejections,
  } = useDropzone({
    accept: accept,
    multiple: multiple,
  });
  // Check for file rejections
  useEffect(() => {
    if (fileRejections.length) {
      fileRejections.forEach((rejection) => {
        rejection.errors.forEach((error) => {
          if (error.code === 'file-invalid-type') {
            errorToast(
              fileTypeError
                ? t(fileTypeError)
                : t(errorMsg) ||
                    `${t('File type not allowed')}: ${rejection.file.name}`
            );
          }
        });
      });
    }
  }, [fileRejections]);

  const onDrop = (files: any) => {
    const fileSizeLimit = maxSize * 1024 * 1024; // Convert MB to bytes

    // Extract accepted MIME types from the accept object
    const acceptedFileTypes = accept
      ? Object.values(accept)
          .flat()
          .map((extension) => {
            switch (extension) {
              case '.pdf':
                return 'application/pdf';
              case '.jpg':
              case '.jpeg':
              case '.jfif':
                return 'image/jpeg';
              case '.bmp':
                return 'image/bmp';
              case '.png':
                return 'image/png';
              case '.gif':
                return 'image/gif';
              case '.svg':
                return 'image/svg+xml';
              case '.doc':
                return 'application/msword';
              case '.docx':
                return 'application/vnd.openxmlformats-officedocument.wordprocessingml.document';
              case '.xls':
                return 'application/vnd.ms-excel';
              case '.xlsx':
                return 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet';
              case '.csv':
                return 'text/csv';
              case '.txt':
                return 'text/plain';
              case '.heic':
                return 'image/heic'; // Add HEIC MIME type
              case '.xml':
                return 'text/xml'; // Add XML MIME type
              case '.json':
                return 'application/json'; // Add JSON MIME type
              case '.zip':
                return 'application/zip'; // Add ZIP MIME type
              default:
                return null;
            }
          })
          .filter((type) => type)
      : []; // Filter out null values
    if (multiple) {
      // Validate each file
      const validFiles = files.filter((file: any) => {
        let isValid = true;
        // Check if file type is accepted
        if (!acceptedFileTypes.includes(file.type)) {
          errorToast(
            fileTypeError
              ? t(fileTypeError)
              : t(errorMsg) || `${t('File type not allowed')}: ${file.name}`
          );
          isValid = false;
        }

        // Check file size
        if (file.size > fileSizeLimit) {
          errorToast(
            t(errorToastMsg) ||
              t(
                `${t(
                  'Please try to upload a file smaller than'
                )} ${maxSize} ${t(
                  'MB and in the following formats: .jpg, .jpeg, .png, .pdf, .docx, .doc. The selected file is rejected'
                )}.`
              )
          );
          isValid = false;
        }

        return isValid;
      });

      if (_size(validFiles) > 0) {
        if (_size(validFiles) > maxFile) {
          return errorToast(
            `${t('You can select only')} ${maxFile} ${t('attachment files')}`
          );
        }
        uploadFile(validFiles);
      }
    } else {
      const picture = files[0];
      if (picture) {
        if (!acceptedFileTypes.includes(picture?.type)) {
          return errorToast(
            fileTypeError
              ? t(fileTypeError)
              : t(errorMsg) || `${t('File type not allowed')}: ${picture.name}`
          );
        }

        if (picture.size > fileSizeLimit) {
          return errorToast(
            t(errorToastMsg) ||
              t(
                `${t(
                  'Please try to upload a file smaller than'
                )} ${maxSize} ${t(
                  'MB and in the following formats: .jpg, .jpeg, .png, .pdf, .docx, .doc. The selected file is rejected'
                )}.`
              )
          );
        }

        getBase64(picture, (imageUrl: any) =>
          uploadFile({ file: picture, fileView: imageUrl })
        );
      }
    }
  };

  useEffect(() => {
    if (acceptedFiles.length) {
      onDrop(acceptedFiles);
    }
  }, [acceptedFiles]);

  const setSvgOnFileType =
    uploadedFile?.file?.type ===
      'application/vnd.openxmlformats-officedocument.wordprocessingml.document' ||
    uploadedFile?.file?.type === 'application/msword' ||
    uploadedFile?.file?.type === 'application/vnd.ms-excel' ||
    uploadedFile?.file?.type ===
      'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet' ||
    uploadedFile?.file?.type === 'text/csv' ||
    uploadedFile?.file?.type === 'text/plain';

  const isPdfType = uploadedFile?.file?.type === 'application/pdf';
  const isXlsxCsv = _includes(
    ['.xlsx', '.csv', '.xls'],
    uploadedFile?.file?.name
      ? uploadedFile?.file?.name?.substring(
          uploadedFile?.file?.name?.lastIndexOf('.')
        )
      : ''
  );

  if (loading) {
    return <Skeleton variant='rounded' width={'100%'} height={'132px'} />;
  }

  return (
    <Container
      className={clsx(className, isDragActive && 'isDragActive')}
      error={error}
      height={height}
      borderRadius={borderRadius}
      width={isMobile ? '100%' : width}
      maxWidth={maxWidth}
      minWidth={minWidth}
      disabled={disabled}
    >
      {label && (
        <Box sx={{ display: 'inline-flex' }}>
          <Typography color={'var(--placeholder-text-color)'}>
            {t(label)}
          </Typography>
          <Typography ml={'2px'} color='var(--error-text-color)'>
            {required && '*'}
          </Typography>
        </Box>
      )}
      {(!multiple && uploadedFile?.file) || uploadedFile?.fileView ? (
        <Box
          display='grid'
          justifyItems='center'
          sx={{
            borderRadius: '8px',
            border: '1px solid var(--input-border-color)',
          }}
        >
          <ViewImage
            direction={{ xs: 'column', sm: 'row' }}
            sx={{
              '.preview-image': {
                width: previewWidth || 'auto',
                height: previewHeight || 'auto',
                maxHeight: '6.25rem',
                maxWidth: '9.375rem',
                objectFit: 'contain',
              },
            }}
            {...getRootProps()}
          >
            <input {...getInputProps()} />
            <Box className='icon'>
              {isXlsxCsv ? (
                <Box
                  sx={{
                    height: { xs: '100px', sm: '110px', md: '150px' },
                    width: { xs: '80px', sm: '80px', md: '80px' },
                  }}
                >
                  <XlsxCsvSvg width={'inherit'} height={'inherit'} />
                </Box>
              ) : setSvgOnFileType ? (
                <Box
                  sx={{
                    height: { xs: '100px', sm: '110px', md: '150px' },
                    width: { xs: '80px', sm: '80px', md: '80px' },
                  }}
                >
                  <FileNewSvg width={'inherit'} height={'inherit'} />
                </Box>
              ) : isPdfType ? (
                <Box
                  sx={{
                    height: { xs: '100px', sm: '110px', md: '150px' },
                    width: { xs: '80px', sm: '80px', md: '80px' },
                  }}
                >
                  <PdfNewSvg height={'inherit'} width={'inherit'} />
                </Box>
              ) : (
                uploadedFile?.fileView && (
                  <FallBackImage
                    key={uploadedFile?.fileView}
                    src={
                      uploadedFile?.bucketImage ? '' : uploadedFile?.fileView
                    }
                    className={'preview-image'}
                    alt='attachments'
                    width='150'
                    height='100'
                    svgHeight={40}
                    svgWidth={40}
                    bucketImaga={uploadedFile?.bucketImage || UNDEFINED}
                    type={uploadedFile?.bucketImageType || UNDEFINED}
                    userId={uploadFile?.userId || UNDEFINED}
                  />
                )
              )}
            </Box>
            <Box width='100%'>
              <Typography className='name'>
                {uploadedFile?.file?.name ||
                  getFileNameFromUrl(uploadedFile?.fileView)}
              </Typography>
              {uploadedFile?.file && (
                <Box display='flex' alignItems='center' marginTop={0.5}>
                  <Typography
                    className='name'
                    variant='caption'
                    fontWeight={400}
                  >
                    {uploadedFile?.file
                      ? formatFileSize(uploadedFile?.file?.size)
                      : '--'}
                  </Typography>
                  <CircleIcon
                    sx={{
                      width: 5,
                      height: 5,
                      margin: '0 10px',
                      color: 'var(--body-text-color)',
                      opacity: 0.8,
                    }}
                  />
                  <Typography className='name' variant='caption'>
                    {t('Complete')}
                  </Typography>
                </Box>
              )}
            </Box>
            <Box display='flex' alignItems='center' flexWrap='nowrap' gap={1.5}>
              <IconButton
                aria-label='delete'
                onClick={(event) => {
                  event.stopPropagation();
                  uploadFile(NULL);
                }}
              >
                <DeleteIcon />
              </IconButton>
              <CheckCircleIcon sx={{ fill: '#4CAF50' }} />
            </Box>
          </ViewImage>
        </Box>
      ) : (
        <div
          className='section-content'
          {...getRootProps()}
          style={{
            opacity: disabled ? 0.5 : 1,
            pointerEvents: disabled ? 'none' : 'auto',
          }}
        >
          <input {...getInputProps({ disabled })} disabled={disabled} />
          <UploadIcon />
          <Typography>
            <Typography
              component={'span'}
              mr={'5px'}
              fontWeight={600}
              color='var(--primary-button-background-color)'
            >
              {t('Click to upload')}
            </Typography>{' '}
            {t('or drag and drop')}{' '}
            <Typography component={'span'} color='var(--error-text-color)'>
              {required && '*'}
            </Typography>
          </Typography>
          <Typography
            color='var(--drop-zone-text-color)'
            fontWeight={400}
            variant='caption1'
          >
            {t(helperText) || t('PNG, JPG, JPEG (max. 2MB)')}
          </Typography>
        </div>
      )}
      {error && (
        <Typography variant='caption' color='var(--error-text-color)'>
          {t(error)}
        </Typography>
      )}
    </Container>
  );
};

export default StyledDropZone;
