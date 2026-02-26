// Libraries
import Box from '@mui/material/Box';
import Typography from '@mui/material/Typography';

// Common Components
import Modal from '@/components/Modal';
import { NULL } from '@common/constants/defaults';

const ChangeStatusConfirmationModal = ({
  openModal,
  modalTitle,
  customTitle,
  title,
  toggle,
  changeStatus,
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
      onSave={changeStatus}
      title={modalTitle || 'Change Status Confirmation'}
      yesButtonText='Confirm'
      content={
        <Box>
          <Typography fontSize={18} lineHeight={'26px'}>
            {customTitle ||
              `Are you sure that you want to change status for this ${title}?`}
          </Typography>
        </Box>
      }
    />
  );
};

export default ChangeStatusConfirmationModal;
