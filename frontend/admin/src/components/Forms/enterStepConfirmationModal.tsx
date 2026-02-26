// Libraries
import Typography from '@mui/material/Typography';

// Common Components
import Modal from '@/components/Modal';

const EnterStepConfirmationModal = ({
  openModal,
  content,
  toggle,
  continues,
}: any) => {
  return (
    <Modal
      open={openModal}
      width={480}
      onClose={toggle}
      onSave={continues}
      title='Are you sure?'
      titlePosition='center'
      yesButtonText='Proceed'
      content={
        <Typography fontSize={14} lineHeight={'20px'} textAlign='center'>
          {content}
        </Typography>
      }
    />
  );
};

export default EnterStepConfirmationModal;
