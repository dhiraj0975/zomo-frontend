import { useState } from 'react';
import ModalStyled from '@/components/Modal';
import FallbackImage from '@/components/FallBackImage';
import Box from '@mui/material/Box';

interface ViewModalProps {
  open: boolean;
  close: () => void;
  data: any;
}

const ViewModal = ({ open, close, data }: ViewModalProps) => {
  const [downloadButton, setDownloadButton] = useState(false);

  return (
    <ModalStyled
      open={open}
      width={800}
      onClose={close}
      title={data?.title}
      closeButton
      stickyHeader
    >
      <Box
        sx={{
          display: 'flex',
          justifyContent: 'center',
          minHeight: 500,
          alignItems: 'center',
        }}
      >
        <FallbackImage
          type='2'
          bucketImaga={data?.testpositivecertificate}
          alt={'Certificate'}
          width={100}
          height={100}
          sx={{ height: 'auto', width: 'auto', maxWidth: '100%' }}
          downloadFile={downloadButton}
          putDownlaod={() => setDownloadButton(false)}
        />
      </Box>
    </ModalStyled>
  );
};

export default ViewModal;
