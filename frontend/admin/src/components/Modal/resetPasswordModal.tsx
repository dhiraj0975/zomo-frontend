// Libraries
import Box from '@mui/material/Box';
import Typography from '@mui/material/Typography';

// Common Components
import Modal from '@/components/Modal';
import { NULL } from '@common/constants/defaults';

const ResetPasswordModal = ({
  title,
  openModal,
  toggle,
  resetPassword,
  setRecordId,
  messages,
}: any) => {
  const closeModel = () => {
    setRecordId(NULL);
    toggle();
  };

  return (
    <Modal
      open={openModal}
      width={488}
      onClose={closeModel}
      onSave={resetPassword}
      title={title || 'Reset Password'}
      yesButtonText='Confirm'
      content={
        <Box>
          <Typography fontSize={18} lineHeight={'26px'}>
            {messages || 'Are you sure you want to reset all users passwords?'}
          </Typography>
        </Box>
      }
    />
  );
};

export default ResetPasswordModal;
