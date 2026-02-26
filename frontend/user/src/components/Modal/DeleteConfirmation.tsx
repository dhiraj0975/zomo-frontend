// Libraries
import Box from '@mui/material/Box';

// Common Components
import Modal from '@/components/Modal';
import Typography from '@mui/material/Typography';
import Stack from '@mui/material/Stack';
import Button from '../Button';
import { BUTTON_TYPE } from '@common/constants/defaults';
import { useTranslation } from '@/contexts/LangContext';

const DeleteConfirmationModal = ({
  openModal,
  title,
  loading,
  content,
  toggle,
  deleteRecord,
  buttonName,
}: any) => {
  const { t } = useTranslation();
  return (
    <Modal
      open={openModal}
      width={490}
      onClose={toggle}
      title={title ? title : 'Delete Confirmation'}
    >
      <Box>
        <Typography variant='body2' fontWeight={500}>
          {content
            ? t(content)
            : t('Are you sure that you want to delete this?')}
        </Typography>
        <Stack sx={{ mt: '24px', flexDirection: 'row', gap: '14px' }}>
          <Button
            type={BUTTON_TYPE.DANGER}
            loading={loading}
            text={buttonName ? buttonName : 'Delete'}
            width={119}
            mr={0}
            onClick={deleteRecord}
            backgroundColor={'var(--error-text-color)'}
            borderColor={'var(--error-text-color)'}
          />
          <Button
            className='outline-primary'
            text={'Cancel'}
            onClick={toggle}
          />
        </Stack>
      </Box>
    </Modal>
  );
};

export default DeleteConfirmationModal;
