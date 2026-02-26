import * as React from 'react';
import Accordion from '@mui/material/Accordion';
import AccordionDetails from '@mui/material/AccordionDetails';
import AccordionSummary from '@mui/material/AccordionSummary';
import AddIcon from '@mui/icons-material/Add';
import RemoveIcon from '@mui/icons-material/Remove';
import Typography from '@mui/material/Typography';
import styled from '@emotion/styled';
import { useTranslation } from '@/contexts/LangContext';

interface ControlledAccordionsProps {
  id?: any;
  title: string | any;
  content?: string;
  children?: React.ReactNode;
  defaultExpanded?: any;
  expandedPanel?: any;
  fontSize?: string;
  minHeight?: any;
  maxHeight?: any;
  chminHeight?: any;
  sx?: any;
  onChange?: any;
  minHeightExtend?: any;
}

const StyledAccordion = styled(Accordion)`
  padding: 12px 20px;
  background-color: var(--module-card-back-color);
  color: var(--card-text-color);
  box-shadow: none;
  border-radius: 8px;

  .css-yw020d-MuiAccordionSummary-expandIconWrapper {
    color: var(--card-text-color);
  }

  &:before {
    display: none;
  }

  &&.MuiAccordionSummary-content.Mui-expanded {
    margin: 0;
  }

  .Mui-expanded {
    margin: 0;
  }
`;

const ControlledAccordions: React.FC<ControlledAccordionsProps> = ({
  id,
  title,
  content,
  fontSize,
  children,
  defaultExpanded,
  minHeight,
  expandedPanel,
  chminHeight,
  onChange,
  maxHeight,
  sx,
  minHeightExtend,
}) => {
  const { t } = useTranslation();

  return (
    <StyledAccordion
      expanded={expandedPanel && expandedPanel === id}
      onChange={onChange ? onChange(id) : undefined}
      sx={sx}
    >
      <AccordionSummary
        sx={{ padding: '0px', minHeight: minHeightExtend }}
        expandIcon={
          expandedPanel && expandedPanel === id ? <RemoveIcon /> : <AddIcon />
        }
        aria-controls={`${id}bh-content`}
        id={`${id}bh-header`}
        style={{
          minHeight: minHeight,
        }}
      >
        <Typography
          sx={{
            width: '100%',
            flexShrink: 0,
            fontSize: { fontSize },
            fontWeight: 500,
          }}
        >
          {t(title)}
        </Typography>
      </AccordionSummary>
      <AccordionDetails
        sx={{
          padding: '0px',
          maxHeight: maxHeight,
          minHeight: chminHeight,
          overflow: maxHeight && 'auto',
        }}
      >
        {content && <Typography>{content}</Typography>}
        {children}
      </AccordionDetails>
    </StyledAccordion>
  );
};

export default ControlledAccordions;
