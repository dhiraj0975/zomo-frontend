// Libraries
import { useRef } from 'react';
import styled from '@emotion/styled';
import Box from '@mui/material/Box';
import Stack from '@mui/material/Stack';
import Tooltip from '@mui/material/Tooltip';
import Typography from '@mui/material/Typography';
import _join from 'lodash/join';
import _lowerCase from 'lodash/lowerCase';
import _includes from 'lodash/includes';
import _size from 'lodash/size';

// Common Components
import Label from '@/components/Input/label';
import { Placeholder } from '@/styles/common';
import {
  EMPTY_STRING,
  INPUT_SIZE,
  UNDEFINED,
  NULL,
} from '@common/constants/defaults';

// Utils
import { getFileNameFromUrl } from '@common/helpers/defaults';
import { useErrorToast } from '@/utils/serverError';

const TextFieldWrapper: any = styled(Box, {
  shouldForwardProp: (prop) =>
    !['borderColor', 'marginBottom', 'error'].includes(prop),
})`
  margin-bottom: ${({ marginBottom }: any) => marginBottom || 0}px;
  position: relative;
  cursor: pointer;
  height: ${({ height }: any) => height || INPUT_SIZE}px;
  font-size: 14px;
  font-weight: 500;
  color: ${({ error }: any) =>
    error ? 'var(--color-text-error)' : 'var(--color-input-text-border)'};
  width: 100%;
  padding: 16px;
  padding-left: 9.5rem;
  display: flex;
  align-items: center;
  border: 1px solid;
  border-radius: ${({ radius }: any) => radius || 6}px;
  border-color: ${({ borderColor, error }: any) =>
    borderColor || error
      ? 'var(--color-text-error)'
      : 'var(--color-input-text-border)'};
  ${Placeholder()};

  &:hover {
    border-color: ${({ borderColor, error }: any) =>
      borderColor || error
        ? 'var(--color-text-error)'
        : 'var(--color-common-border-focused)'};
  }
`;

const ChooseFile: any = styled.div`
  height: ${({ height }: any) => height || INPUT_SIZE - 3}px;
  background-color: var(--color-button-background-secondary);
  border-right: 1px solid var(--color-input-text-border);
  position: absolute;
  top: 0;
  left: 0;
  z-index: 1;
  border-radius: 6px;
  display: flex;
  justify-content: center;
  align-items: center;
  padding: 0 30px;
  pointer-events: none;
`;

const TextFieldStyled = ({
  formik,
  name,
  value,
  multiple,
  backgroundColor,
  borderColor,
  height,
  marginBottom,
  radius,
  label,
  required,
  width,
  message,
  acceptFile,
  fileSize = 5,
  fileValidation,
  fileMinWidth,
  fileMinHeight,
  fieldTouched,
  fieldError,
  hideErrorMessage,
  note,
}: any) => {
  const errorToast = useErrorToast('error');

  const fileInput: any = useRef(NULL);
  const showError =
    (fieldTouched && fieldError) ||
    (formik?.touched[name] && formik.errors[name]);

  const onCameraClick = () => {
    fileInput.current.click();
    fileInput.current.value = EMPTY_STRING;
  };

  const onDropMultiple = (event: any) => {
    const files = event.target.files;
    const fileSizeLimit = fileSize * 1024 * 1024; // 5 MB
    const validFiles: any[] = [];

    if (files && files.length > 0) {
      for (let i = 0; i < files.length; i++) {
        const file = files[i];
        const index = file.name.lastIndexOf('.');
        const extension = file.name.slice(index + 1);

        const isExtensionValid = _includes(
          acceptFile,
          `.${_lowerCase(extension)}`
        );
        const isSizeValid = file.size <= fileSizeLimit;

        if (!isExtensionValid) {
          errorToast(`File "${file.name}" has an invalid type.`);
          continue;
        }

        if (!isSizeValid) {
          errorToast(`File "${file.name}" is more than ${fileSize} MB.`);
          continue;
        }

        validFiles.push({ file, fileView: URL.createObjectURL(file) });
      }

      if (_size(validFiles) > 0) {
        formik.setFieldValue(name, [...formik?.values[name], ...validFiles]);
      } else {
        errorToast('No valid files selected.');
      }
    }
  };

  const onDrop = (event: any) => {
    if (multiple) return onDropMultiple(event);

    const file = event.target.files[0];
    const fileSizeLimit = fileSize * 1024 * 1024; // 5 MB

    if (file) {
      // Check image extension
      const index = file.name.lastIndexOf('.');
      const extension = file.name.slice(index + 1);

      const isExtensionValid = _includes(
        acceptFile,
        `.${_lowerCase(extension)}`
      );
      const isSizeValid = file.size <= fileSizeLimit;

      if (!isExtensionValid) {
        return errorToast('Invalid file extension.');
      }

      // Check file size
      if (!isSizeValid) {
        return errorToast(
          `File size is more than ${fileSize} MB. Please select file upto ${fileSize} MB`
        );
      }

      if (fileValidation) {
        const img = new Image();
        img.src = URL.createObjectURL(file);
        img.onload = () => {
          const minWidth = fileMinWidth;
          const minHeight = fileMinHeight;
          if (img.width > minWidth || img.height > minHeight) {
            errorToast(
              `Image dimensions should be at least ${minWidth}x${minHeight} pixels.`
            );
            URL.revokeObjectURL(img.src);
            return;
          }
          // If validation passes, proceed to process the file
          formik.setFieldValue(name, {
            file,
            fileView: URL.createObjectURL(file),
          });
          URL.revokeObjectURL(img.src); // Clean up object URL
        };
        img.onerror = () => {
          errorToast('Invalid image file.');
          URL.revokeObjectURL(img.src);
        };
        return;
      }

      formik.setFieldValue(name, { file, fileView: URL.createObjectURL(file) });
    }
  };

  const getFileName = (customValue: any, formik: any) => {
    return (
      customValue?.file?.name ||
      getFileNameFromUrl(customValue?.uploadedFileView) ||
      formik?.values[name]?.file?.name ||
      getFileNameFromUrl(formik?.values[name]?.uploadedFileView)
    );
  };

  return (
    <Stack width={width || '100%'}>
      {label && <Label labelName={label} required={required} />}
      <TextFieldWrapper
        backgroundColor={backgroundColor}
        borderColor={borderColor}
        radius={radius}
        height={height}
        onClick={onCameraClick}
        error={showError ? true : UNDEFINED}
        marginBottom={
          showError && !hideErrorMessage ? 2 : note ? 5 : marginBottom
        }
      >
        <ChooseFile height={height} radius={radius}>
          <Typography color='var(--color-input-text-border)'>
            Choose File
          </Typography>
        </ChooseFile>
        {!value && !formik?.values[name] ? (
          <Box className='ellipsis' display='flex' alignItems='center'>
            <Typography
              color='var(--color-input-text-border)'
              marginRight={1.25}
            >
              No file chosen
            </Typography>
            <Typography fontWeight={400} color='var(--color-input-text-border)'>
              <Tooltip id='common-tooltip' placement='top' title={message}>
                {message}
              </Tooltip>
            </Typography>
          </Box>
        ) : (
          <Box className='ellipsis'>
            <Typography color='var(--color-input-text-border)'>
              {getFileName(value, formik)}
            </Typography>
          </Box>
        )}
        <input
          type='file'
          id={name}
          name={name}
          ref={fileInput}
          onChange={onDrop}
          accept={_join(acceptFile, ',')}
          multiple={multiple}
          className='hide'
        />
      </TextFieldWrapper>
      {note && (
        <Typography marginBottom={showError ? 0.25 : marginBottom / 8}>
          {note}
        </Typography>
      )}
      {showError && (
        <Typography marginBottom={0.625} color='var(--color-text-error)'>
          {fieldError || formik.errors[name]}
        </Typography>
      )}
    </Stack>
  );
};

export default TextFieldStyled;
