// Common Components
import Modal from '@/components/Modal';
import Typography from '@mui/material/Typography';
import Divider from '@mui/material/Divider';
import Box from '@mui/material/Box';
import Stack from '@mui/material/Stack';
import Button from '../Button';
import { BUTTON_TYPE } from '@common/constants/defaults';
import { useTranslation } from '@/contexts/LangContext';

interface Props {
  openModal: boolean;
  title?: any;
  loading?: boolean;
  toggle?: () => void;
  iconCloseAction?: () => void;
  description: any;
  action?: () => void;
  saveButton?: boolean;
  buttonName?: string;
  closeBtnName?: string;
  closeBtnAction?: () => void;
  titleStyle?: any;
  width?: number;
  closeIcon?: boolean;
  showDevider?: boolean;
}

const ConfirmationModal = ({
  openModal,
  title,
  loading,
  toggle,
  description,
  buttonName,
  action,
  saveButton = true,
  closeBtnName,
  closeBtnAction,
  titleStyle,
  width,
  closeIcon,
  showDevider = true,
  iconCloseAction,
}: Props) => {
  const { t } = useTranslation();
  return (
    <Modal
      open={openModal}
      width={width || 500}
      onClose={toggle}
      title={t(title)}
      titleName={titleStyle}
      closeButton={closeIcon}
      iconCloseAction={iconCloseAction}
    >
      <Box>
        {title && showDevider && (
          <Divider sx={{ mb: '10px', color: '#E1E5EC' }} />
        )}
        <Typography variant='body2' fontWeight={500}>
          {t(description)}
        </Typography>
        <Stack sx={{ mt: '24px', flexDirection: 'row', gap: '14px' }}>
          {saveButton && (
            <Button
              type={BUTTON_TYPE.BUTTON}
              loading={loading}
              text={buttonName ? buttonName : 'Confirm'}
              width={119}
              mr={10}
              onClick={action}
            />
          )}
          <Button
            className='outline-primary'
            text={closeBtnName ? closeBtnName : 'Close'}
            onClick={closeBtnAction || toggle}
          />
        </Stack>
      </Box>
    </Modal>
  );
};

export default ConfirmationModal;
