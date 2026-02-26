// Libraries
import Box from '@mui/material/Box';

// Common Components
import Modal from '@/components/Modal';
import { useTranslation } from '@/contexts/LangContext';
import ZomoLoadingScreen from '../Zomo_Loading';

interface Props {
  openModal: boolean;
  title?: any;
  loading?: boolean;
  toggle?: () => void;
  description?: string;
  children: any;
  width?: any;
  backgroundColor?: any;
  boxShadow?: any;
  closeButton?: boolean;
  height?: any;
  stickyHeader?: boolean;
}

const GlobalModel = ({
  openModal,
  title,
  loading,
  toggle,
  children,
  backgroundColor,
  boxShadow,
  width,
  closeButton,
  height,
  stickyHeader,
}: Props) => {
  const { t } = useTranslation();
  return (
    <Modal
      open={openModal}
      width={width || 800}
      onClose={toggle}
      title={title && t(title)}
      backgroundColor={backgroundColor}
      boxShadow={boxShadow}
      backgroundImage='none'
      closeButton={closeButton}
      height={height}
      stickyHeader={stickyHeader}
    >
      <Box>{loading ? <ZomoLoadingScreen /> : children}</Box>
    </Modal>
  );
};

export default GlobalModel;
