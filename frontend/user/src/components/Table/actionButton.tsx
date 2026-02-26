// Libraries
import styled from '@emotion/styled';
import Tooltip from '@mui/material/Tooltip';
import { ReactNode } from 'react';
import { useTranslation } from '@/contexts/LangContext';
import { Span } from '@/styles/common';
import CircularProgress from '@mui/material/CircularProgress';
import Stack from '@mui/material/Stack';
import { StackProps } from '@mui/material/Stack';
import Link from 'next/link';

interface ActionButtonProps {
  hoverBackgroundColor?: string | undefined;
  color?: string | undefined;
  mr?: string | undefined;
  placement?: string | undefined;
  disabled?: boolean | undefined;
  cursor?: string | undefined;
  type?: string | undefined;
}

const ActionButton = styled(Stack, {
  shouldForwardProp: (prop) => !['hoverBackgroundColor'].includes(prop),
})<ActionButtonProps & StackProps>`
  display: inline-flex;
  color: ${({ color, disabled }) =>
    disabled ? 'var(--border-color-light)' : color || 'var(--icon-color)'};
  position: relative;
  border: none;
  border-radius: 6px;
  justify-content: center;
  align-items: center !important;
  width: 32px;
  height: 32px;
  cursor: ${({ disabled, cursor }) => (disabled ? 'not-allowed' : cursor)};
  background-color: ${({ disabled }) =>
    disabled ? 'var(--back-button-color)' : 'var(--action-background-color)'};
  margin-right: ${({ mr }) => mr || '8px'};

  ::after {
    content: '';
    pointer-events: none;
    position: absolute;
    width: 100%;
    height: 100%;
    border-radius: 6px;
    -webkit-box-sizing: content-box;
    -moz-box-sizing: content-box;
    box-sizing: content-box;
    top: -2px;
    left: -2px;
    padding: 2px;
    background: ${({ hoverBackgroundColor, disabled }) =>
      disabled
        ? 'var(--back-button-color)'
        : hoverBackgroundColor || 'var(--icon-color)'};
    -webkit-transition: -webkit-transform 0.2s, opacity 0.3s;
    -moz-transition: -moz-transform 0.2s, opacity 0.3s;
    transition: transform 0.2s, opacity 0.3s;
    -webkit-transform: scale(1.3);
    -moz-transform: scale(1.3);
    -ms-transform: scale(1.3);
    transform: scale(1.3);
    opacity: 0;
  }

  &:hover,
  :focus {
    background-color: ${({ hoverBackgroundColor, disabled }) =>
      disabled
        ? 'var(--back-button-color)'
        : hoverBackgroundColor || 'var(--icon-color)'};
    p {
      color: ${({ color, disabled }) =>
        disabled
          ? 'var(--disabled-color) !important'
          : `${color || 'var(--card-background-color)'} !important`};
      z-index: 1;
    }

    .MuiCircularProgress-root {
      z-index: 1;
    }

    svg {
      color: ${({ color, disabled }) =>
        disabled
          ? 'var(--disabled-color)'
          : color || 'var(--card-background-color)'};
      z-index: 1;
    }

    ::after {
      -webkit-transform: scale(1);
      -moz-transform: scale(1);
      -ms-transform: scale(1);
      transform: scale(1);
      opacity: 1;
    }
  }
`;

type Placement =
  | 'top'
  | 'right'
  | 'bottom'
  | 'left'
  | 'bottom-end'
  | 'bottom-start'
  | 'left-end'
  | 'left-start'
  | 'right-end'
  | 'right-start'
  | 'top-end'
  | 'top-start';

const Action = ({
  icon,
  title,
  onClick,
  hoverBackgroundColor,
  color,
  mr,
  placement,
  loading,
  disabled,
  cursor = 'pointer',
  link,
}: {
  icon: ReactNode;
  title: string;
  onClick?: () => void;
  hoverBackgroundColor?: string;
  color?: string;
  mr?: string;
  placement?: Placement;
  loading?: boolean;
  disabled?: boolean;
  cursor?: string;
  link?: string;
}) => {
  const { t } = useTranslation();
  const renderActionButton = () => (
    <Tooltip
      id='table-actions-tooltip'
      title={<Span color={color || 'var(--icon-color)'}>{t(title)}</Span>}
      placement={placement || 'top'}
      sx={{ color: color }}
    >
      <ActionButton
        className='actions-icon'
        component={'button'}
        type='button'
        onClick={onClick}
        color={color}
        hoverBackgroundColor={hoverBackgroundColor}
        mr={mr}
        disabled={disabled}
        cursor={cursor}
      >
        {loading ? <CircularProgress size={16} color='inherit' /> : icon}
      </ActionButton>
    </Tooltip>
  );
  return link ? (
    <Link href={link} passHref>
      {renderActionButton()}
    </Link>
  ) : (
    renderActionButton()
  );
};

export default Action;
