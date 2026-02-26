// Libraries
import { useMemo, useState, Fragment } from 'react';
import Box from '@mui/material/Box';
import Skeleton from '@mui/material/Skeleton';

// Common Components
import Modal from '@/components/Modal';

// Utils
import { EMPTY_STRING, NULL } from '@common/constants/defaults';

interface VideoRecord {
  title?: string;
  embeddedLink?: string;
}

interface Props {
  openModal: boolean;
  toggle: () => void;
  recordId: VideoRecord | null;
  setRecordId: (id: any) => void;
}

const ViewVideoModal = ({
  openModal,
  toggle,
  recordId,
  setRecordId,
}: Props) => {
  const [videoLoading, setVideoLoading] = useState(true);

  const getEmbedUrl = (url: string): string => {
    // YouTube
    const ytMatch = url.match(
      /(?:youtube\.com\/watch\?v=|youtu\.be\/)([^\s&]+)/
    );
    if (ytMatch?.[1]) {
      return `https://www.youtube.com/embed/${ytMatch[1]}`;
    }

    // Vimeo
    const vimeoMatch = url.match(/vimeo\.com\/(\d+)/);
    if (vimeoMatch?.[1]) {
      return `https://player.vimeo.com/video/${vimeoMatch[1]}`;
    }

    return url;
  };

  const embedUrl = useMemo(
    () => getEmbedUrl(recordId?.embeddedLink ?? EMPTY_STRING),
    [recordId]
  );

  const closeModal = () => {
    setRecordId(NULL);
    setVideoLoading(true);
    toggle();
  };

  return (
    <Modal
      open={openModal}
      width={700}
      onClose={closeModal}
      title={recordId?.title}
      hideButtons
      showCloseIcon
      content={
        <Box>
          {embedUrl && (
            <Fragment>
              {videoLoading && (
                <Skeleton
                  variant='rectangular'
                  width='100%'
                  height={360}
                  sx={{
                    borderRadius: '8px',
                  }}
                />
              )}
              <Box display={videoLoading ? 'none' : 'block'}>
                <iframe
                  src={embedUrl}
                  width='100%'
                  height={360}
                  allowFullScreen
                  style={{
                    borderRadius: '8px',
                    border: 'none',
                  }}
                  onLoad={() => setVideoLoading(false)}
                />
              </Box>
            </Fragment>
          )}
        </Box>
      }
    />
  );
};

export default ViewVideoModal;
