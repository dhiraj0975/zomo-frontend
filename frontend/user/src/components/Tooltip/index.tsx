import Tooltip from '@mui/material/Tooltip';
import { TooltipProps } from '@mui/material/Tooltip';
import { tooltipClasses } from '@mui/material/Tooltip';
import styled from '@emotion/styled';

interface CustomTooltipProps extends TooltipProps {
  bgColor?: string;
  textColor?: string;
}

const CustomTooltip = styled(
  ({ className = '', bgColor, textColor, ...props }: CustomTooltipProps) => (
    <Tooltip {...props} classes={{ popper: className }} />
  )
)(({ bgColor, textColor }) => ({
  [`& .${tooltipClasses.tooltip}`]: {
    padding: '10px 12px',
    borderRadius: '6px',
    backgroundColor: bgColor || 'var(--body-backgroud-color)', // Default color if bgColor is not provided
    boxShadow: 'var(--shadow-popover)',
    fontSize: '0.875rem',
    fontWeight: 500,
    color: textColor || 'var(--body-text-color)',
  },
  [`& .${tooltipClasses.arrow}`]: {
    color: bgColor || 'var(--body-backgroud-color)',
  },
}));

export default CustomTooltip;
