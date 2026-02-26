// Libraries
import Box from '@mui/material/Box';
import Typography from '@mui/material/Typography';

// Common Components
import Modal from '@/components/Modal';
// Utils
import { NULL } from '@common/constants/defaults';

const Comment = ({ openModal, toggle, recordId, setRecordId }: any) => {
  const closeModel = () => {
    setRecordId(NULL);
    toggle();
  };

  return (
    <Modal
      open={openModal}
      width={600}
      onClose={closeModel}
      title='Reason For Declined'
      hideButtons
      showCloseIcon
      content={
        <Box>
          <Typography
            fontSize={16}
            lineHeight={'22px'}
            color='var(--color-title)'
          >
            {recordId?.declineReason}
          </Typography>
        </Box>
      }
    />
  );
};

export default Comment;
