// Libraries
import { useState } from 'react';
import Grid from '@mui/material/Grid';
import Box from '@mui/material/Box';
import Typography from '@mui/material/Typography';

// Common Components
import GlobalModel from '@/components/Modal/GlobalModel';
import FallbackImage from '@/components/FallBackImage';
import ActionButton from '@/components/Table/actionButton';

// Utils
import { NULL } from '@common/constants/defaults';

// Icons
import { DownloadSvg } from '@/images/module';
import Close from '@mui/icons-material/Close';
import { useTranslation } from '@/contexts/LangContext';

const ViewPrivateFile = ({
  openModal,
  toggle,
  fileDetails,
  setFileDetails,
}: {
  openModal: boolean;
  toggle: () => void;
  fileDetails: object | null | any;
  setFileDetails: (details: object | null) => void;
}) => {
  const { t } = useTranslation();
  const [downloadButton, setDownloadButton] = useState(false);
  const [downloadButtonLoading, setDownloadButtonLoading] =
    useState<boolean>(false);

  const closeModal = () => {
    setFileDetails(NULL);
    toggle();
  };

  const imageStyled = { height: 'auto', width: 'auto', maxWidth: '100%' };

  return (
    <GlobalModel openModal={openModal} toggle={closeModal}>
      <Grid container justifyContent='space-between' mb={2}>
        <Grid>
          <Typography variant='h6'>
            {fileDetails?.title || t('Attachment')}
          </Typography>
        </Grid>
        <Grid container>
          <ActionButton
            icon={<DownloadSvg />}
            title='Download'
            mr='24px'
            onClick={() => setDownloadButton(true)}
            loading={downloadButtonLoading}
          />
          <Box>
            <ActionButton
              icon={<Close />}
              title='Close'
              mr='0px'
              onClick={closeModal}
            />
          </Box>
        </Grid>
      </Grid>
      <Box
        display='flex'
        alignItems='center'
        justifyContent='center'
        minHeight={{ xs: '300px', md: '500px' }}
      >
        <FallbackImage
          type={fileDetails?.type}
          bucketImaga={fileDetails?.fileUrl}
          schedule_id={fileDetails?.schedule_id}
          width={100}
          height={100}
          sx={imageStyled}
          downloadFile={downloadButton}
          putDownlaod={() => setDownloadButton(false)}
          downloadBtnLoad={(value: boolean) => setDownloadButtonLoading(value)}
        />
      </Box>
    </GlobalModel>
  );
};

export default ViewPrivateFile;
