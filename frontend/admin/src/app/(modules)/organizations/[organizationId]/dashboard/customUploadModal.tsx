// Libraries
import { useState } from 'react';

// Common Components
import Modal from '@/components/Modal';
import DropZone from '@/components/DropZone';

// Utils
import { NULL } from '@common/constants/defaults';

const CustomUploadModal = ({
  openModal,
  toggle,
  type,
  setNewCustomImage,
}: any) => {
  const [file, setFile] = useState(NULL);

  const closeModal = () => {
    toggle();
    if (file) {
      setFile(NULL);
    }
  };

  const upload = () => {
    setNewCustomImage(file);
    setFile(NULL);
  };

  return (
    <Modal
      open={openModal}
      width={600}
      onClose={closeModal}
      onSave={upload}
      yesButtonText='Upload'
      yesButtonDisabled={!file}
      content={
        <DropZone
          uploadedFile={file}
          uploadFile={(file: any) => setFile(file)}
          message={`(Min file size: ${
            type === 'largeMobileImage'
              ? '354x250 PX'
              : type === 'largeDesktopImage'
              ? '1920x644 PX'
              : '500x204 PX'
          } & JPG, PNG, or JPEG (Max. 5MB))`}
        />
      }
    />
  );
};

export default CustomUploadModal;
