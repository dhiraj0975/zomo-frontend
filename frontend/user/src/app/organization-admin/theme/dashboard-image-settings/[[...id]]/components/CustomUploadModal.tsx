import ModalStyled from '@/components/Modal';
import Box from '@mui/material/Box';
import Stack from '@mui/material/Stack';
import useMediaQuery from '@mui/material/useMediaQuery';
import React, { useState } from 'react';
import { BUTTON_TYPE, NULL, SCREEN_SOLUTION } from '@common/constants/defaults';
import Button from '@/components/Button';
import DropZone from '@/components/DropZone';

const CustomUploadModal = ({
  openModal,
  toggle,
  setNewCustomImage,
  type,
}: any) => {
  const isMobile = useMediaQuery(SCREEN_SOLUTION.MOBILE);
  const [file, setFile] = useState(NULL);

  const closeModal = () => {
    toggle();
    if (file) {
      setFile(NULL);
    }
  };

  const upload = () => {
    if (!file) return;
    setNewCustomImage(file);
    setFile(NULL);
  };

  return (
    <ModalStyled open={openModal} width={800} onClose={closeModal}>
      <Box
        display={'flex'}
        justifyContent={'center'}
        alignItems={'center'}
        flexDirection={'column'}
        gap={'24px'}
      >
        <DropZone
          width={isMobile ? 250 : 550}
          accept={{
            'image/*': ['.png', '.jpeg', '.jpg'],
          }}
          errorMsg={
            'Your selected file type is not valid, Please select a .jpeg, .jpg, .png file type.'
          }
          errorToastMsg={
            'Please try to upload a file smaller than 10 MB and in the following file formats: .jpg, .jpeg, .png. The selected file is rejected'
          }
          helperText={`(Min file size: ${
            type === 'largeMobileImage'
              ? '354x250 px'
              : type === 'largeDesktopImage'
              ? '1920x644 px'
              : '500x204 px'
          } & JPG, JPEG, PNG only)`}
          maxSize={10}
          uploadedFile={file}
          uploadFile={(file: any) => setFile(file)}
        />
        <Stack direction={'row'} gap={'14px'} flexWrap={'wrap'}>
          <Button
            type={BUTTON_TYPE.BUTTON}
            text='Upload'
            width={119}
            mr={10}
            onClick={upload}
          />
          <Button
            className='outline-primary'
            text='Cancel'
            onClick={closeModal}
          />
        </Stack>
      </Box>
    </ModalStyled>
  );
};

export default CustomUploadModal;
