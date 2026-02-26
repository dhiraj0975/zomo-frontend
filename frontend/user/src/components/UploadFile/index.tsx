// Libraries
import { Fragment } from 'react';
import Box from '@mui/material/Box';
import Button from '@mui/material/Button';
import CloudUploadIcon from '@mui/icons-material/CloudUpload';

interface FileUploadButtonProps {
  name: string;
  formik: any;
  width?: number;
}

const FileUploadButton: React.FC<FileUploadButtonProps> = ({
  name,
  formik,
  width,
  ...props
}) => {
  const showError = formik.touched[name] && formik.errors[name];

  return (
    <Fragment>
      <Button
        component='label'
        role={undefined}
        variant='contained'
        tabIndex={-1}
        startIcon={<CloudUploadIcon />}
        {...props}
      >
        Upload file
        <input
          type='file'
          id={name}
          name={name}
          className='display-none'
          width={width}
          onChange={(event) =>
            formik.setFieldValue(name, event.currentTarget.files![0])
          }
        />
      </Button>
      {showError && <Box sx={{ color: 'red' }}>{showError}</Box>}
    </Fragment>
  );
};

export default FileUploadButton;
