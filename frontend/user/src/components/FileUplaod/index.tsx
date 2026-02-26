// Libraries
import { Fragment, useRef } from 'react';
import IconButton from '@mui/material/IconButton';
import styled from '@emotion/styled';
import Box from '@mui/material/Box';
import _size from 'lodash/map';
import _isEmpty from 'lodash/isEmpty';
import _map from 'lodash/map';
import Chip from '@mui/material/Chip';
import _join from 'lodash/join';
import _includes from 'lodash/includes';
import _filter from 'lodash/filter';
import CancelIcon from '@mui/icons-material/Cancel';

// Utils
import Typography from '@mui/material/Typography';
import { EMPTY_STRING, NULL } from '@common/constants/defaults';
import { useErrorToast } from '@/utils/serverError';
import { formatFileSize, getFileNameFromUrl } from '@common/helpers/defaults';
import { getBase64 } from '@common/helpers/document';

// Icons
import DeleteIcon from '@mui/icons-material/Delete';
import DownloadForOfflineIcon from '@mui/icons-material/DownloadForOffline';
import { useTranslation } from '@/contexts/LangContext';
import Button from '@mui/material/Button';
import Stack from '@mui/material/Stack';

const StyledButton = styled(Button)`
  && {
    padding: 6px 15px;
    background-color: #e4e4e4;
    color: #111827;
    border: 1px solid #e4e4e4;
    border-radius: 4px;
    font-size: 0.875rem;
    font-weight: 400;
    min-width: 103px;
    height: 34px;
    box-shadow: none;
  }
  &&:hover {
    background-color: var(--primary-button-back-opacity);
    // color: var(--primary-button-text-color);
    border: 1px solid var(--primary-button-back-opacity);
    box-shadow: none;
  }
`;

const StyledFileUpload = ({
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
  accept,
  handleDelete,
  errorMsg,
  downloadFile,
}: any) => {
  const { t } = useTranslation();
  const errorToast = useErrorToast('error');
  const fileInput: any = useRef(NULL);

  const onCameraClick = () => {
    fileInput.current.click();
    fileInput.current.value = EMPTY_STRING;
  };

  const onDrop = (event: any) => {
    const file = event.target.files;
    const fileSizeLimit = maxSize * 1024 * 1024; // Convert MB to bytes
    if (multiple) {
      // Validate each file
      const validFiles = _filter(file, (file: any) => {
        let isValid = true;
        // Check if file type is accepted
        let index = file.name.lastIndexOf('.');
        let extension = file.name.slice(index + 1);
        if (!_includes(accept, `.${extension?.toLowerCase()}`)) {
          errorToast(
            fileTypeError
              ? fileTypeError
              : errorMsg || `File type not allowed: ${file.name}`
          );
          isValid = false;
        }
        // Check file size
        if (file.size > fileSizeLimit) {
          errorToast(
            t(errorToastMsg) ||
              `File size is more than ${maxSize} MB. Please select file upto ${maxSize} MB`
          );
          isValid = false;
        }
        return isValid;
      });
      // Proceed with valid files
      if (!_isEmpty(validFiles)) {
        const updatedFiles = [...uploadedFile, ...validFiles];
        if (updatedFiles?.length > maxFile) {
          return errorToast(`You can select only ${maxFile} attachment files`);
        }
        uploadFile(updatedFiles);
      }
    } else {
      const picture = file[0];
      if (picture) {
        let index = picture.name.lastIndexOf('.');
        let extension = picture.name.slice(index + 1);

        if (!_includes(accept, `.${extension?.toLowerCase()}`)) {
          return errorToast(
            fileTypeError
              ? fileTypeError
              : errorMsg || `File type not allowed: ${picture.name}`
          );
        }

        if (picture.size > fileSizeLimit) {
          return errorToast(
            t(errorToastMsg) ||
              `Please try to upload a file smaller than ${maxSize} MB and in the following formats: .jpg, .jpeg, .png, .pdf, .docx, .doc. The selected file is rejected`
          );
        }

        getBase64(picture, (imageUrl: any) =>
          uploadFile({ file: picture, fileView: imageUrl })
        );
      }
    }
  };

  return (
    <Box className={className}>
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
        <Stack
          direction={'row'}
          justifyContent={'space-between'}
          sx={{
            borderRadius: '8px',
            border: error
              ? '1px solid var(--error-text-color)'
              : '1px solid var(--input-border-color)',
            padding: '17px',
          }}
        >
          <Stack justifyContent={'center'} width={'90%'}>
            <Typography className='name' noWrap>
              {uploadedFile?.file?.name ||
                getFileNameFromUrl(uploadedFile?.fileView)}
            </Typography>
            {uploadedFile?.file && uploadedFile?.file?.size && (
              <Stack marginTop={0.5}>
                <Typography
                  className='name'
                  variant='caption'
                  sx={{
                    opacity: 0.8,
                  }}
                >
                  {formatFileSize(uploadedFile?.file?.size)}
                </Typography>
              </Stack>
            )}
          </Stack>
          <Stack flexWrap='nowrap' gap={1.5}>
            <IconButton
              aria-label='delete'
              onClick={(event) => {
                event?.stopPropagation();
                uploadFile(NULL);
              }}
            >
              <DeleteIcon />
            </IconButton>
          </Stack>
        </Stack>
      ) : (
        <Box
          sx={{
            width: '100%',
            padding: '11px 10px',
            border: error
              ? '1px solid var(--error-text-color)'
              : '1px solid var(--input-border-color)',
            display: 'flex',
            justifyContent: { xs: 'center', md: 'space-between' },
            alignItems: 'center',
            borderRadius: 1,
            gap: 2,
            cursor: 'pointer',
            flexWrap: 'wrap',
          }}
          onClick={onCameraClick}
        >
          <input
            type='file'
            ref={fileInput}
            onChange={onDrop}
            accept={_join(accept, ',')}
            className='hide'
            multiple={multiple}
          />

          {multiple && !_isEmpty(uploadedFile) ? (
            <Stack
              display={'inline-flex'}
              flexDirection={'row'}
              flexWrap={'wrap'}
              gap={2}
              width={'90%'}
            >
              {_map(uploadedFile, (file: any, index: number) => (
                <Chip
                  key={index}
                  onClick={(event) => event.stopPropagation()}
                  label={
                    <Fragment>
                      {typeof file === 'string' ? file : file?.name}
                      {typeof file === 'string' && downloadFile && (
                        <DownloadForOfflineIcon
                          sx={{
                            fontSize: '22px',
                            verticalAlign: 'middle',
                            marginLeft: 0.75,
                            color: '#00000042',
                            '&:hover': {
                              color: '#0006',
                            },
                          }}
                          onClick={() => {
                            downloadFile(file);
                          }}
                        />
                      )}
                    </Fragment>
                  }
                  onDelete={(event) => {
                    typeof file === 'string'
                      ? handleDelete(index, file)
                      : handleDelete(index);
                  }}
                  deleteIcon={<CancelIcon />}
                />
              ))}
            </Stack>
          ) : (
            <Stack display={'inline-flex'} flexDirection={'row'}>
              <Typography
                variant='caption'
                color='var(--placeholder-text-color)'
              >
                {t('Upload File')}:-{' '}
              </Typography>
              <Typography variant='caption' ml={'5px'}>
                {t(helperText) ||
                  `(${t('Size : 200x50 px :: Type : PNG only')})`}
              </Typography>
              <Typography ml={'2px'} color='var(--error-text-color)'>
                {required && '*'}
              </Typography>
            </Stack>
          )}
          <StyledButton role={undefined} variant='contained' tabIndex={-1}>
            {t('Choose File')}
          </StyledButton>
        </Box>
      )}
      {error && (
        <Typography
          variant='caption'
          mb={'5px'}
          color='var(--error-text-color)'
        >
          {t(error)}
        </Typography>
      )}
    </Box>
  );
};

export default StyledFileUpload;
