// Libraries
import { useEffect } from 'react';
import styled from '@emotion/styled';
import Box from '@mui/material/Box';
import Tooltip from '@mui/material/Tooltip';
import IconButton from '@mui/material/IconButton';
import Stack from '@mui/material/Stack';
import Typography from '@mui/material/Typography';
import clsx from 'clsx';
import _map from 'lodash/map';

// Common Components
import HTMLText from '@/components/HTMLText';

// Utils
import { scrollByArrows, scrollToBox } from '@/utils/horizontalScroll';

// Icons
import ArrowCircleLeftIcon from '@mui/icons-material/ArrowCircleLeft';
import ArrowCircleRightIcon from '@mui/icons-material/ArrowCircleRight';
import CheckCircleIcon from '@mui/icons-material/CheckCircle';

const CheckCircleIconStyled = styled(CheckCircleIcon)`
  fill: var(--color-white);
  position: absolute;
  top: 15px;
  right: 15px;
`;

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

  .left-arrow,
  .right-arrow {
    svg {
      width: 1.5em;
      height: 1.5em;
    }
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

const SectionBox = styled(Box)`
  position: relative;
  border: 1px solid var(--color-title);
  padding: 16px;
  padding-top: 8px;
  min-width: 225px;
  width: 225px;
  height: 112px;
  border-radius: 10px;
  display: flex;
  flex-direction: column;
  justify-content: center;
  align-items: center;
  color: var(--color-title);
  position: relative;

  &&.done {
    background-color: var(--color-button-background-alt);
    border-color: var(--color-button-background-alt);
    color: var(--color-white);
  }

  &&.active {
    border-color: var(--color-button-background-alt);
    color: var(--color-button-background-alt);
  }

  .text-ellipsis {
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
    text-align: center;
    cursor: pointer;
    width: 190px;
  }
`;

const Filters = ({
  healthAssessmentInfo,
  tabsList,
  activeQuestion,
  getCurrentTabIndex,
}: any) => {
  useEffect(() => {
    if (activeQuestion) {
      scrollToBox(`question-${activeQuestion}`);
    }
  }, [activeQuestion]);

  const currentTabIndex = getCurrentTabIndex();

  return (
    <Box>
      <Typography fontSize={22} marginBottom={2.75}>
        {healthAssessmentInfo?.banner_title}
      </Typography>
      <HTMLText text={healthAssessmentInfo?.banner_description} />
      <ScrollSection marginTop={3.75} marginBottom={3.75}>
        <IconButton
          className='left-arrow'
          onClick={() => scrollByArrows('questions-tab', 'left')}
        >
          <ArrowCircleLeftIcon />
        </IconButton>
        <Stack id='questions-tab' gap={3.1}>
          {_map(tabsList, (list: any, index: number) => (
            <SectionBox
              id={`question-${list?.id}`}
              key={index}
              className={clsx(
                activeQuestion === list?.id && 'active',
                index < currentTabIndex && 'done'
              )}
            >
              <Typography
                fontSize={40}
                fontWeight={500}
                color='unset'
                marginBottom={0.625}
              >
                {index < 9 ? `0${index + 1}` : index + 1}
              </Typography>
              <Tooltip id='common-tooltip' title={list?.title}>
                <Typography
                  fontSize={16}
                  fontWeight={500}
                  color='unset'
                  className='text-ellipsis'
                >
                  {list?.title}
                </Typography>
              </Tooltip>
              {index < currentTabIndex && <CheckCircleIconStyled />}
            </SectionBox>
          ))}
        </Stack>
        <IconButton
          className='right-arrow'
          onClick={() => scrollByArrows('questions-tab', 'right')}
        >
          <ArrowCircleRightIcon />
        </IconButton>
      </ScrollSection>
    </Box>
  );
};

export default Filters;
