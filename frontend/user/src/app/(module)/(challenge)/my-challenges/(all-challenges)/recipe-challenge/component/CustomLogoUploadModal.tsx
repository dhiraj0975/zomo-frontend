// Libraries
import { SetStateAction } from 'react';

// Third-party Libraries
import { FormikProps } from 'formik';

// Material-UI Components
import Box from '@mui/material/Box';
import FormControl from '@mui/material/FormControl';

// Common Components
import Button from '@/components/Button';
import DropZone from '@/components/DropZone';
import ModalStyled from '@/components/Modal';

// Utils
import { BUTTON_TYPE, NULL } from '@common/constants/defaults';

interface Props {
  formik: FormikProps<any>;
  openUploader: boolean;
  setOpenUploader: SetStateAction<any>;
  file: any;
  setFile: SetStateAction<any>;
}

const CustomLogoUploadModal = ({
  formik,
  openUploader,
  setOpenUploader,
  file,
  setFile,
}: Props) => {
  return (
    <ModalStyled
      open={openUploader}
      width={800}
      onClose={() => {
        setOpenUploader(!openUploader);
        setFile(NULL);
      }}
    >
      <Box
        display={'flex'}
        justifyContent={'center'}
        alignItems={'center'}
        flexDirection={'column'}
        gap={'24px'}
      >
        <DropZone
          width={550}
          helperText={'PNG/JPEG Only (size: 200x50px)'}
          uploadedFile={file}
          uploadFile={(file: any) => setFile(file)}
        />
        <FormControl sx={{ mt: '16px', flexDirection: 'row', gap: '14px' }}>
          <Button
            type={BUTTON_TYPE.BUTTON}
            text='Upload'
            width={119}
            mr={10}
            onClick={() => {
              if (file !== NULL) {
                formik.setFieldValue('company_logo', file);
                setOpenUploader(!openUploader);
              }
            }}
          />
          <Button
            className='outline-primary'
            text='Cancel'
            onClick={() => {
              setOpenUploader(!openUploader);
            }}
          />
        </FormControl>
      </Box>
    </ModalStyled>
  );
};

export default CustomLogoUploadModal;
