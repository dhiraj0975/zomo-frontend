// Libraries
import Box from '@mui/material/Box';
import Typography from '@mui/material/Typography';

// Common Components
import Modal from '@/components/Modal';
import { NULL } from '@common/constants/defaults';

const DeleteConfirmationModal = ({
  openModal,
  loading,
  modalTitle,
  customTitle,
  title,
  toggle,
  deleteRecord,
  setRecordId,
}: any) => {
  const closeModel = () => {
    setRecordId(NULL);
    toggle();
  };

  return (
    <Modal
      open={openModal}
      width={480}
      onClose={closeModel}
      onSave={deleteRecord}
      title={modalTitle || 'Delete Confirmation'}
      yesButtonLoading={loading}
      yesButtonText='Confirm'
      content={
        <Box>
          <Typography fontSize={18} lineHeight={'26px'}>
            {customTitle ||
              `Are you sure that you want to delete this ${title}?`}
          </Typography>
        </Box>
      }
    />
  );
};

export default DeleteConfirmationModal;
