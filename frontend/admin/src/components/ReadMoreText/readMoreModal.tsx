// Libraries
import Box from '@mui/material/Box';
import Typography from '@mui/material/Typography';

// Common Components
import HTMLText from '@/components/HTMLText';
import Modal from '@/components/Modal';

const ResetPasswordModal = ({
  openModal,
  toggle,
  title,
  fullContent,
  htmlContent,
}: any) => {
  return (
    <Modal
      open={openModal}
      width={800}
      onClose={toggle}
      title={title}
      hideButtons
      showCloseIcon
      content={
        <Box>
          {htmlContent ? (
            <HTMLText text={fullContent} />
          ) : (
            <Typography>{fullContent}</Typography>
          )}
        </Box>
      }
    />
  );
};

export default ResetPasswordModal;
