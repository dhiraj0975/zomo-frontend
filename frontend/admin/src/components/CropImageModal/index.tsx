// Libraries
import { useState } from 'react';
import Box from '@mui/material/Box';

// Common Components
import Modal from '@/components/Modal';
import ImageCropper from '@/components/CropImageModal/ImageCropper';

// Utils
import { dataUrlToFile } from '@common/helpers/document';
import { UNDEFINED } from '@common/constants/defaults';

const CropImageModal = ({
  openModal,
  toggle,
  file,
  setCroppedImage,
  customAspect,
}: any) => {
  const [croppedFile, setCroppedFile] = useState(UNDEFINED);

  const resetCropImage = () => {
    // setCroppedImage(file);
    toggle();
  };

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
    <Modal
      open={openModal}
      width={600}
      onClose={toggle}
      onCancel={resetCropImage}
      onSave={convertToFile}
      title='Crop Image'
      yesButtonText='Upload'
      content={
        <Box display='flex' justifyContent='center'>
          <ImageCropper
            imageToCrop={file?.fileView}
            onImageCropped={(croppedFile: any) => setCroppedFile(croppedFile)}
            customAspect={customAspect}
          />
        </Box>
      }
    />
  );
};

export default CropImageModal;
