'use client';
// Libraries
import React, { Fragment, useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import _map from 'lodash/map';
import _trim from 'lodash/trim';
import _find from 'lodash/find';
import styled from '@emotion/styled';

// Material-UI Components
import Box from '@mui/material/Box';
import Grid from '@mui/material/Grid';
import CheckCircleRoundedIcon from '@mui/icons-material/CheckCircleRounded';

// Common Components
import CardStyled from '@/components/Card';
import ChallengesHeader from '../../components/ChallengesHeader';
import OlympicForm from './OlympicForm';
import OlympicGraph from './OlympicGraph';
import OlympicHistoryLogs from './OlympicHistoryLogs';

// Images
import { CheckedSvg } from '@/images/module/challenges';

// Styles
import Typography from '@mui/material/Typography';
import { useTranslation } from '@/contexts/LangContext';
import Stack from '@mui/material/Stack';

import { fetchHraList } from '@/redux/slices/healthDataSlice';
import _isEmpty from 'lodash/isEmpty';
import _size from 'lodash/size';
import { scrollByArrows, scrollToBox } from '@/utils/horizontalScroll';

// Icons
import ArrowCircleLeftIcon from '@mui/icons-material/ArrowCircleLeft';
import ArrowCircleRightIcon from '@mui/icons-material/ArrowCircleRight';
import IconButton from '@mui/material/IconButton';

const ScrollSection = styled(Box)`
  position: relative;

  &:hover {
    .left-arrow {
      visibility: visible;
    }

    .right-arrow {
      visibility: visible;
    }
  }

  #questions-tab {
    flex-direction: row;
    overflow: auto;
    scroll-behavior: smooth;
    align-items: center;
  }

  #questions-tab::-webkit-scrollbar {
    display: none;
  }

  svg {
    width: 1.5em;
    height: 1.5em;
  }

  .left-arrow {
    visibility: hidden;
    position: absolute;
    top: 50%;
    left: 3%;
    transform: translate(-50%, -50%);
    z-index: 1;
    cursor: pointer;
  }

  .right-arrow {
    visibility: hidden;
    position: absolute;
    top: 50%;
    right: 0;
    transform: translate(-50%, -50%);
    z-index: 1;
    cursor: pointer;
  }
`;

const StyledBox = styled(Box)`
  border: 1px solid var(--module-card-light-text-color);
  border-radius: 8px;
  padding: 11px;
  display: flex;
  flex-direction: column;
  justify-content: center;
  align-items: center;
  text-align: center;
  min-height: 160px;
  min-width: 152px;
  max-height: 160px;
  max-width: 152px;
  position: relative;
  cursor: pointer;

  &:hover {
    box-shadow: 0px 4px 4px var(--skeletan-color);
  }
`;

const StyledMainBox = styled(Box)`
  overflow-y: auto;
  margin-top: 20px;
  background-color: var(--module-card-back-color);
  min-height: 460px;
  max-height: 460px;
`;

const A_OlympicsChallenge = ({ data, refreshList }: any) => {
  const { t } = useTranslation();
  const router = useRouter();
  const [loading, setLoading] = useState(false);
  const [Changed, setChanged] = useState(false);
  const remainStatus: any = _map(data?.data?.acactivity);
  const remainStatusData = _find(remainStatus, { remain: 0 });
  const [showLeftArrow, setShowLeftArrow] = useState(false);
  const [showRightArrow, setShowRightArrow] = useState(false);

  const checkScrollArrows = () => {
    const element = document.getElementById('questions-tab');
    if (!element) return;

    const { scrollLeft, scrollWidth, clientWidth } = element;

    setShowLeftArrow(scrollLeft > 0);
    setShowRightArrow(scrollLeft + clientWidth < scrollWidth - 1); // small buffer for rounding issues
  };

  useEffect(() => {
    const element = document.getElementById('questions-tab');
    if (!element) return;

    checkScrollArrows(); // Initial check

    element.addEventListener('scroll', checkScrollArrows);
    window.addEventListener('resize', checkScrollArrows);

    return () => {
      element.removeEventListener('scroll', checkScrollArrows);
      window.removeEventListener('resize', checkScrollArrows);
    };
  }, []);

  const handleChange = () => {
    setChanged(!Changed);
  };

  return (
    <Fragment>
      <ChallengesHeader data={data} />
      <CardStyled usedFor={'challenge'} responseData={data}>
        <ScrollSection marginBottom={3}>
          {showLeftArrow && (
            <IconButton
              className='left-arrow'
              onClick={() => {
                scrollByArrows('questions-tab', 'left');
              }}
            >
              <ArrowCircleLeftIcon />
            </IconButton>
          )}
          <Box id='questions-tab' display='flex' gap='14px'>
            {_map(data?.data?.acweeks, (item: any, index: any) => {
              return (
                <StyledBox
                  key={index}
                  sx={
                    item?.totalminutes >= item?.m_numeric &&
                    remainStatusData?.remain == 0
                      ? {
                          background: `linear-gradient(180deg, color-mix(in srgb, #${item?.challengeactivity?.colorcode}, #fff 10%), color-mix(in srgb,#${item?.challengeactivity?.colorcode}, #000 50%))`,
                          border: `1px solid #${item?.challengeactivity?.colorcode} !important`,
                        }
                      : {}
                  }
                >
                  {item?.totalminutes >= item?.m_numeric &&
                    remainStatusData?.remain == 0 && (
                      <Box position='absolute' right='5%' top='5%'>
                        <CheckCircleRoundedIcon
                          sx={{
                            fontSize: '1.5rem',
                            color: '#fff',
                          }}
                        />
                      </Box>
                    )}
                  <Typography
                    fontSize={'2rem'}
                    fontWeight={500}
                    mb={'6px'}
                    mt={'1px'}
                    color={
                      item?.totalminutes >= item?.m_numeric &&
                      remainStatusData?.remain == 0
                        ? '#fff'
                        : 'var(--module-card-light-text-color)'
                    }
                  >
                    {index < 9 ? `0${index + 1}` : index + 1}
                  </Typography>
                  <Typography
                    fontSize={'1.125rem'}
                    fontWeight={500}
                    color={
                      item?.totalminutes >= item?.m_numeric &&
                      remainStatusData?.remain == 0
                        ? '#fff'
                        : 'var(--module-card-light-text-color)'
                    }
                    textAlign='center'
                    sx={{
                      overflow: 'hidden',
                      textOverflow: 'ellipsis',
                      display: '-webkit-box',
                      WebkitBoxOrient: 'vertical',
                      WebkitLineClamp: 2,
                    }}
                  >
                    {item?.challengeactivity?.activity_name}
                  </Typography>
                </StyledBox>
              );
            })}
          </Box>
          {showRightArrow && (
            <IconButton
              className='right-arrow'
              onClick={() => {
                scrollByArrows('questions-tab', 'right');
              }}
            >
              <ArrowCircleRightIcon />
            </IconButton>
          )}
        </ScrollSection>
        <Grid
          container
          spacing={3}
          columns={{ xs: 4, sm: 8, md: 12 }}
          marginTop={3}
        >
          <Grid size={{ xs: 12, sm: 12, md: 4 }}>
            <CardStyled
              IncardTitle={'Activity Log'}
              mb='0px'
              p='20px'
              height='100%'
              boxShadow='0px 0px 8px 0px rgba(0, 0, 0, 0.08)'
              backgroundColor='var(--module-card-back-color)'
            >
              <StyledMainBox>
                <OlympicForm
                  data={data}
                  handleChange={handleChange}
                  refreshList={refreshList}
                />
              </StyledMainBox>
            </CardStyled>
          </Grid>
          <Grid size={{ xs: 12, sm: 12, md: 4 }}>
            <CardStyled
              mb='0px'
              p='20px'
              height='100%'
              boxShadow='0px 0px 8px 0px rgba(0, 0, 0, 0.08)'
              backgroundColor='var(--module-card-back-color)'
            >
              <Box minHeight={480} maxHeight={480} mt={0}>
                <OlympicGraph data={data} />
              </Box>
            </CardStyled>
          </Grid>
          <Grid size={{ xs: 12, sm: 12, md: 4 }}>
            <CardStyled
              IncardTitle='Activity History'
              mb='0px'
              p='20px'
              height='100%'
              boxShadow='0px 0px 8px 0px rgba(0, 0, 0, 0.08)'
              backgroundColor='var(--module-card-back-color)'
            >
              <StyledMainBox>
                <OlympicHistoryLogs data={data} refreshList={refreshList} />
              </StyledMainBox>
            </CardStyled>
          </Grid>
        </Grid>
      </CardStyled>
    </Fragment>
  );
};

export default A_OlympicsChallenge;
