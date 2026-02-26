// Common Components
import Modal from '@/components/Modal';
import DocumentLinks from './documentLinks';

// Utils
import { NULL } from '@common/constants/defaults';

const DocumentLinksModal = ({
  openModal,
  toggle,
  recordId,
  setRecordId,
  addLink,
}: any) => {
  const closeModel = () => {
    setRecordId(NULL);
    toggle();
  };

  return (
    <Modal
      open={openModal}
      width={800}
      onClose={closeModel}
      title='Document links'
      hideButtons
      showCloseIcon
      content={
        <DocumentLinks
          recordId={recordId}
          addLink={(data: any) => {
            addLink(data);
            closeModel();
          }}
        />
      }
    />
  );
};

export default DocumentLinksModal;
