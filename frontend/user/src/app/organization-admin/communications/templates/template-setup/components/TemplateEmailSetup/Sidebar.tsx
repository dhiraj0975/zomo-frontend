import Accordion from '@mui/material/Accordion';
import AccordionDetails from '@mui/material/AccordionDetails';
import AccordionSummary from '@mui/material/AccordionSummary';
import Stack from '@mui/material/Stack';
import React, { useState } from 'react';
import ExpandMoreIcon from '@mui/icons-material/ExpandMore';
import _map from 'lodash/map';
import styled from '@emotion/styled';

const AccordionStyle = styled(Accordion)`
  background-color: transparent !important;
  && .MuiAccordionSummary-root {
    min-height: 28px;
  }
  && .MuiAccordionSummary-content {
    color: #fff;
    margin: 0;
    font-size: 18px;
    font-weight: 500;
  }
  && .MuiSvgIcon-root {
    color: #fff;
  }
`;

const Sidebar = () => {
  const [expanded, setExpanded] = useState<string | false>(false);

  const handleChange =
    (panel: string) => (event: React.SyntheticEvent, isExpanded: boolean) => {
      setExpanded(isExpanded ? panel : false);
    };

  const accordionData = [
    {
      title: 'Structures',
      content: 'Structures',
    },
    {
      title: 'Blockers',
      content: 'Blockers',
    },
    {
      title: 'Header',
      content: 'Header',
    },
    {
      title: 'Section',
      content: 'Section',
    },
    {
      title: 'Footer',
      content: 'Footer',
    },
    {
      title: 'Common Email Template',
      content: 'Common Email Template',
    },
    {
      title: 'Challenges',
      content: 'Challenges',
    },
    {
      title: 'Incentive Templates',
      content: 'Incentive Templates',
    },
    {
      title: 'Events',
      content: 'Events',
    },
    {
      title: 'Quiz',
      content: 'Quiz',
    },
  ];
  return (
    <Stack
      minHeight={'650px'}
      bgcolor={'#1C2130'}
      width={{ md: '350px', lg: '400px' }}
      borderRadius={'0 12px 12px 0'}
      padding={'24px'}
      gap={'24px'}
    >
      {_map(accordionData, (data, index) => (
        <AccordionStyle
          expanded={expanded === data.title}
          onChange={handleChange(data.title)}
        >
          <AccordionSummary
            expandIcon={<ExpandMoreIcon />}
            aria-controls={data.title}
            id={data.title}
          >
            {data.title}
          </AccordionSummary>
          <AccordionDetails
            sx={{
              color: '#fff',
            }}
          >
            {data.content}
          </AccordionDetails>
        </AccordionStyle>
      ))}
    </Stack>
  );
};

export default Sidebar;
