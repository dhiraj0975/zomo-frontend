// Libraries
import Box from '@mui/material/Box';
import Typography from '@mui/material/Typography';

// Common Components
import Modal from '@/components/Modal';
import { NULL } from '@common/constants/defaults';

const ResetPasswordModal = ({
  openModal,
  toggle,
  clearChat,
  setRecordId,
}: any) => {
  const closeModel = () => {
    setRecordId(NULL);
    toggle();
  };

  return (
    <Modal
      open={openModal}
      width={405}
      onClose={closeModel}
      onSave={clearChat}
      title='Clean Chat'
      yesButtonText='Confirm'
      content={
        <Box>
          <Typography fontSize={18} lineHeight={'26px'}>
            Are you sure you want to clean chat?
          </Typography>
        </Box>
      }
    />
  );
};

export default ResetPasswordModal;
