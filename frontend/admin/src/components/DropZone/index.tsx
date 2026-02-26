// Libraries
import { useDropzone } from 'react-dropzone';
import styled from '@emotion/styled';
import Typography from '@mui/material/Typography';
import clsx from 'clsx';
import _map from 'lodash/map';
import _size from 'lodash/size';

// Common Components
import FileView from '@/components/FileView';
import Label from '@/components/Input/label';

// Utils
import { NULL } from '@common/constants/defaults';
import { useErrorToast } from '@/utils/serverError';

// Icons
import { UploadIcon } from '@/images/icons';

const Container: any = styled.div`
  margin-bottom: ${({ marginBottom }: any) => marginBottom || 0}px;

  section {
    border-radius: 4px;
    border: 1px dashed
      ${({ error }: any) => (error ? 'var(--color-text-error)' : '#e0e0e0')};
    cursor: pointer;

    &:hover {
      border-color: #a6d5fa7d;

      .section-content {
        background-color: #a6d5fa61;
      }
    }
  }

  &&.isDragActive {
    section {
      border-color: #a6d5fa7d;
    }

    .section-content {
      background-color: #a6d5fa61;
    }
  }

  .section-content {
    text-align: center;
    outline: none;
    border: none;
    width: 100%;
    height: ${({ height }: any) => height || 150}px;
    display: flex;
    flex-direction: column;
    justify-content: center;
    align-items: center;
  }
`;

const StyledDropZone = ({
  className,
  label,
  required,
  acceptFile,
  uploadedFile,
  uploadFile,
  error,
  height,
  message,
  fileSize,
  multiple,
  marginBottom,
}: any) => {
  const errorToast = useErrorToast('error');

  const maxSize = (fileSize || 5) * 1024 * 1024; // 5 MB
  const accept = acceptFile || {
    'image/jpeg': [],
    'image/jpg': [],
    'image/png': [],
  };

  const onDropRejected = (fileRejections: any) => {
    fileRejections.forEach((rejection: any) => {
      const { errors } = rejection;
      errors.forEach((error: any) => {
        if (error.code === 'file-invalid-type') {
          errorToast('Please select a valid type image.');
        } else if (error.code === 'file-too-large') {
          errorToast(
            `File size is more than ${
              fileSize || 5
            } MB please select file upto ${fileSize || 5} MB`
          );
        }
      });
    });
  };

  const onDropAccepted = (acceptedFiles: File[]) => {
    onDrop(acceptedFiles);
  };

  const { getRootProps, getInputProps, isDragActive, acceptedFiles } =
    useDropzone({
      accept,
      maxSize,
      onDropAccepted,
      onDropRejected,
    });

  const onDrop = (files: any) => {
    const picture = files[0];
    if (multiple) {
      if (_size(files) > 0) uploadFile(files);
      return;
    }
    if (picture) {
      uploadFile({ file: picture, fileView: URL.createObjectURL(picture) });
    }
  };

  return (
    <Container
      className={clsx(className, isDragActive && 'isDragActive')}
      error={error}
      height={height}
      marginBottom={marginBottom}
    >
      {label && <Label labelName={label} required={required} />}
      {uploadedFile?.file ? (
        <FileView
          file={uploadedFile?.file}
          removeFile={() => uploadFile(NULL)}
        />
      ) : (
        <section>
          <div className='section-content' {...getRootProps()}>
            <input {...getInputProps()} />
            <UploadIcon />
            <Typography
              fontSize={16}
              fontWeight={400}
              marginBottom={1.25}
              marginTop={2.5}
            >
              <Typography
                className='text-decoration'
                variant='caption'
                fontSize={16}
                marginRight={1.25}
                fontWeight={400}
                color='var(--color-button-background-alt)'
              >
                Click to upload
              </Typography>
              or drag and drop
            </Typography>
            <Typography
              fontSize={16}
              color='var(--color-text-drop-zone)'
              fontWeight={400}
            >
              {message || `JPG, PNG, or JPEG (Max. ${fileSize || 5}MB)`}
            </Typography>
          </div>
        </section>
      )}
      {error && (
        <Typography marginBottom={2} color='var(--color-text-error)'>
          {error}
        </Typography>
      )}
    </Container>
  );
};

export default StyledDropZone;
