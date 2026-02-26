import { Fragment, useEffect, useState } from 'react';
import Link from 'next/link';
import _map from 'lodash/map';
import _filter from 'lodash/filter';
import FallBackImg from '@/components/FallBackImage/FallBackImg';
import _size from 'lodash/size';
import _find from 'lodash/find';
import useMediaQuery from '@mui/material/useMediaQuery';
import { SCREEN_SOLUTION } from '@common/constants/defaults';
import Box from '@mui/material/Box';
import Stack, { StackProps } from '@mui/material/Stack';
import styled from '@emotion/styled';
import { BackIcon } from '@/images/module';

const IMAGE_HEIGHT = 535;
const IMAGE_MOBILE_HEIGHT = 250;

const StyledButton = styled(Stack)<StackProps>({
  cursor: 'pointer',
  justifyContent: 'center',
  alignItems: 'center',
  position: 'absolute',
  border: 'none',
  height: '100%',
  width: '10%',
  zIndex: 1,
  backgroundColor: 'transparent',

  svg: {
    width: '50px',
    height: '50px',
    path: {
      stroke: '#ffffffbf',
      strokeWidth: '3px',
    },
  },

  [SCREEN_SOLUTION.MOBILE]: {
    width: '15%',
    svg: {
      width: '25px',
      height: '25px',
    },
  },

  '&:hover': {
    svg: {
      path: {
        fill: 'var(--card-background-color)',
        stroke: 'var(--card-background-color)',
      },
    },
  },

  '&&.previous': {
    backgroundImage:
      'linear-gradient(to right, rgb(0 0 0 / 0.20) 0, rgba(0, 0, 0, .0001) 100%)',
    '&:hover': {
      backgroundImage:
        'linear-gradient(to right, rgb(0 0 0 / 0.40) 0, rgba(0, 0, 0, .0001) 100%)',
    },
  },
  '&&.next': {
    backgroundImage:
      'linear-gradient(to left, rgb(0 0 0 / 0.20) 0, rgba(0, 0, 0, .0001) 100%)',
    svg: {
      transform: 'rotate(180deg)',
    },
    '&:hover': {
      backgroundImage:
        'linear-gradient(to left, rgb(0 0 0 / 0.40) 0, rgba(0, 0, 0, .0001) 100%)',
    },
  },
});

const DashboardImages = ({
  data,
  seconddata,
  showAssessmentLink,
  handleBillboardClick,
}: {
  data: any;
  seconddata: any;
  showAssessmentLink: boolean;
  handleBillboardClick: (
    card: any,
    index: number,
    isBillboardClick: boolean
  ) => void;
}) => {
  const [activeIndex, setActiveIndex] = useState(0);
  const isMobile = useMediaQuery(SCREEN_SOLUTION.MOBILE);
  const [direction, setDirection] = useState<'left' | 'right'>('right');

  useEffect(() => {
    const intervalDuration = 90000;
    const slidesCount = seconddata?.slider_limit || intervalDuration;
    const interval = setInterval(() => {
      setActiveIndex((prevIndex) =>
        prevIndex === _size(data) - 1 ? 0 : prevIndex + 1
      );
    }, slidesCount);
    return () => clearInterval(interval);
  }, [data]);

  const selectSlide = (index: number) => {
    setDirection(index > activeIndex ? 'right' : 'left');
    setActiveIndex(index);
  };

  const handlePrevious = () => {
    setDirection('left');
    setActiveIndex((prevIndex) =>
      prevIndex === 0 ? _size(data) - 1 : prevIndex - 1
    );
  };

  const handleNext = () => {
    setDirection('right');
    setActiveIndex((prevIndex) =>
      prevIndex === _size(data) - 1 ? 0 : prevIndex + 1
    );
  };

  return (
    <Box
      sx={{
        display: 'flex',
        position: 'relative',
        marginBottom: { xs: '16px', md: '24px' },
        overflow: 'hidden',
        borderRadius: '18px',
      }}
      className='slider-container'
    >
      {_size(data) > 1 && (
        <Fragment>
          <StyledButton
            component={'button'}
            className='previous'
            left={0}
            onClick={handlePrevious}
          >
            <BackIcon fillColor='#ffffffbf' fillShirt='transparent' />
          </StyledButton>
          <StyledButton
            component={'button'}
            className='next'
            right={0}
            onClick={handleNext}
          >
            <BackIcon fillColor='#ffffffbf' fillShirt='transparent' />
          </StyledButton>
        </Fragment>
      )}

      {_size(data) === 0 ? (
        <Link
          href={'/my-health/assessment'}
          target='_blank'
          className='slides activeImg'
        >
          <FallBackImg
            height={535}
            width={1600}
            fallbackSrcSize={{ width: 1600, height: 535 }}
            src='/images/stockimages/Bilboard_default.png'
            alt={`Slide image`}
            sx={{
              width: '100%',
              minHeight: isMobile ? IMAGE_MOBILE_HEIGHT : IMAGE_HEIGHT,
              maxHeight: isMobile ? IMAGE_MOBILE_HEIGHT : IMAGE_HEIGHT,
              objectFit: 'cover',
            }}
          />
        </Link>
      ) : (
        _map(data, (slide, index) => {
          const imgSrc = isMobile ? slide?.mob_square_img : slide?.square_img;
          return (
            <Link
              key={index}
              href={slide?.square_img_link}
              className={`slides ${
                index === activeIndex
                  ? `activeImg slide-${direction}`
                  : 'inactive'
              }`}
              target='_blank'
              onClick={() => handleBillboardClick(slide, index, true)}
            >
              <FallBackImg
                height={535}
                width={1600}
                fallbackSrcSize={{ width: 1600, height: 535 }}
                src={imgSrc}
                alt={`Slide ${slide.id || slide.index}`}
                sx={{
                  position: 'relative',
                  width: '100%',
                  minHeight: isMobile ? IMAGE_MOBILE_HEIGHT : IMAGE_HEIGHT,
                  maxHeight: isMobile ? IMAGE_MOBILE_HEIGHT : IMAGE_HEIGHT,
                  objectFit: 'cover',
                }}
              />
            </Link>
          );
        })
      )}
      {_size(data) > 1 && (
        <Stack
          direction={'row'}
          sx={{
            position: 'absolute',
            bottom: { xs: '15px', md: '20px' },
            width: '100%',
            alignItems: 'center',
            justifyContent: 'center',
            zIndex: 11,
          }}
        >
          {_map(data, (slide, index) => (
            <span
              key={index}
              className={`dotImg ${activeIndex === index ? 'active-dot' : ''}`}
              onClick={() => selectSlide(index)}
            ></span>
          ))}
        </Stack>
      )}
    </Box>
  );
};
export default DashboardImages;
