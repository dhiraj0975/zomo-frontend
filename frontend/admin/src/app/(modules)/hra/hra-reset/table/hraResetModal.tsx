// Libraries
import Box from '@mui/material/Box';
import Typography from '@mui/material/Typography';

// Common Components
import Modal from '@/components/Modal';

const HraResetModal = ({ openModal, toggle, confirm }: any) => {
  return (
    <Modal
      open={openModal}
      width={480}
      onClose={toggle}
      onSave={confirm}
      title='Are you sure?'
      yesButtonText='OK'
      content={
        <Box>
          <Typography fontSize={18} lineHeight={'26px'}>
            You are about to Reset HRA for the selected Organization /
            Department / Location. Click OK to continue or Click Cancel.
          </Typography>
        </Box>
      }
    />
  );
};

export default HraResetModal;
