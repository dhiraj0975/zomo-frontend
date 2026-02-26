'use client';

import React, { useState, ReactNode } from 'react';
import Grid from '@mui/material/Grid';
import ArrowBackIcon from '@mui/icons-material/ArrowBack';
import ArrowForwardIcon from '@mui/icons-material/ArrowForward';
import _map from 'lodash/map';
import IconButtonStyled from '../IconButton';
import styled from '@emotion/styled';
import useMediaQuery from '@mui/material/useMediaQuery';
import { SCREEN_SOLUTION } from '@common/constants/defaults';

interface ItemsPerSlide {
  lg?: number;
  md?: number;
  sm?: number;
  xs?: number;
}

interface CarouselProps {
  spacing?: number;
  children: ReactNode[];
  itemsPerSlide?: ItemsPerSlide;
  left?: string;
  mt?: any;
}

const Carousel: React.FC<CarouselProps> = ({
  spacing,
  children,
  itemsPerSlide = { lg: 4, md: 3, sm: 2, xs: 1 },
  left = '-20px',
  mt,
}) => {
  const isXl = useMediaQuery(SCREEN_SOLUTION.LARGE_DESKTOP);
  const isLg = useMediaQuery(SCREEN_SOLUTION.DESKTOP);
  const isMd = useMediaQuery(SCREEN_SOLUTION.LAPTOP);
  const isSm = useMediaQuery(SCREEN_SOLUTION.TABLET);

  const activeItemsPerSlide =
    isXl || isLg
      ? itemsPerSlide?.lg || 4
      : isMd
      ? itemsPerSlide?.md || 3
      : isSm
      ? itemsPerSlide?.sm || 2
      : itemsPerSlide?.xs || 1;

  const [currentIndex, setCurrentIndex] = useState(0);
  const hideNextButton =
    currentIndex >= Math.ceil(children.length / activeItemsPerSlide) - 1;
  const hidePrevButton = currentIndex === 0;

  const handleNext = () => {
    setCurrentIndex((prevIndex) =>
      Math.min(
        prevIndex + 1,
        Math.ceil(children.length / activeItemsPerSlide) - 1
      )
    );
  };

  const handlePrev = () => {
    setCurrentIndex((prevIndex) => Math.max(prevIndex - 1, 0));
  };

  const getVisibleItems = () => {
    const start = currentIndex * activeItemsPerSlide;
    const end = start + activeItemsPerSlide;
    return children.slice(start, end);
  };

  const StyledDiv = styled.div<{ left: string }>`
    position: absolute;
    left: ${({ left }) => left};
    top: 50%;
    transform: translateY(-50%);
    width: 38px;
    background-color: var(--card-background-color);
    box-shadow: var(--shadow-popover);
    height: 38px;
    border-radius: 50%;
    display: flex;
    align-items: center;
    justify-content: center;
    z-index: 2;
  `;

  const StyledRightDiv = styled.div`
    position: absolute;
    right: -12px;
    top: 50%;
    transform: translateY(-50%);
    width: 38px;
    background-color: var(--module-card-back-color);
    height: 38px;
    border-radius: 50%;
    display: flex;
    align-items: center;
    justify-content: center;
    z-index: 2;
  `;

  return (
    <Grid
      container
      mt={mt || 3}
      {...(spacing ? { spacing } : {})}
      position='relative'
    >
      {!hidePrevButton && (
        <StyledDiv left={left} onClick={handlePrev}>
          <IconButtonStyled disabled={hidePrevButton}>
            <ArrowBackIcon />
          </IconButtonStyled>
        </StyledDiv>
      )}

      {_map(getVisibleItems(), (item, index) => (
        <Grid size={{ xs: 12 / activeItemsPerSlide }} key={index}>
          {item}
        </Grid>
      ))}

      {!hideNextButton && (
        <StyledRightDiv onClick={handleNext}>
          <IconButtonStyled disabled={hideNextButton}>
            <ArrowForwardIcon />
          </IconButtonStyled>
        </StyledRightDiv>
      )}
    </Grid>
  );
};

export default Carousel;
