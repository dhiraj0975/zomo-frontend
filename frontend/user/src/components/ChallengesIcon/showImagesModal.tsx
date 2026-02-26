'use client';

// Libraries
import Image from 'next/image';
import _map from 'lodash/map';

// Common Components
import Carousel from '@/components/Carousal';
import ModalStyled from '@/components/Modal';

// Contexts
import useMediaQuery from '@mui/material/useMediaQuery';

const ShowImagesModal = ({ open, onClose, title, data }: any) => {
  const isMobile = useMediaQuery(
    '@media (min-width: 320px) and (max-width: 700px)'
  );

  return (
    <ModalStyled
      title={title}
      open={open}
      onClose={onClose}
      closeButton
      width='auto'
      breakPoints={700}
    >
      <Carousel
        itemsPerSlide={{
          lg: 1,
          md: 1,
          sm: 1,
          xs: 1,
        }}
      >
        {_map(data, (item: any, index: any) => (
          <Image
            key={index}
            src={item}
            alt='placeholder'
            width={600}
            height={400}
            style={{
              width: isMobile ? '100%' : '600px',
              height: 'auto',
              aspectRatio: '3/2',
              borderRadius: '8px',
              objectFit: 'cover',
            }}
          />
        ))}
      </Carousel>
    </ModalStyled>
  );
};

export default ShowImagesModal;
