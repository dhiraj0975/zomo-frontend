// Libraries
import { useState } from 'react';

// Common Components
import Modal from '@/components/Modal';
import ImageCropper from '@/components/CropImageModal/ImageCropper';

// Utils
import { dataUrlToFile } from '@common/helpers/document';
import { BUTTON_TYPE, UNDEFINED } from '@common/constants/defaults';
import Box from '@mui/material/Box';
import FormControl from '@mui/material/FormControl';
import Button from '../Button';

const CropImageModal = ({
  openModal,
  toggle,
  file,
  setCroppedImage,
  customAspect,
  circularCrop,
}: any) => {
  const [croppedFile, setCroppedFile] = useState(UNDEFINED);

  const convertToFile = async () => {
    const File = await dataUrlToFile(
      croppedFile,
      'custom-billboard.jpeg',
      'image/jpeg'
    );
    setCroppedImage({ file: File, fileView: croppedFile });
    toggle();
  };

  return (
    <Modal open={openModal} width={600} title='Crop Image'>
      <Box display='flex' justifyContent='center'>
        <ImageCropper
          imageToCrop={file?.fileView}
          onImageCropped={(croppedFile: any) => setCroppedFile(croppedFile)}
          customAspect={customAspect}
          circularCrop={circularCrop}
        />
      </Box>

      <FormControl sx={{ mt: '16px', flexDirection: 'row', gap: '14px' }}>
        <Button
          type={BUTTON_TYPE.BUTTON}
          text='Upload'
          width={119}
          mr={10}
          onClick={convertToFile}
        />
        <Button className='outline-primary' text='Cancel' onClick={toggle} />
      </FormControl>
    </Modal>
  );
};

export default CropImageModal;
