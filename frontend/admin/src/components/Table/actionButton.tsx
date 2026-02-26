import styled from '@emotion/styled';
import Box from '@mui/material/Box';
import Tooltip from '@mui/material/Tooltip';
import Link from 'next/link';

export const ActionButton = styled(Box)`
  background-color: var(--color-table-action-button-background);
  border-radius: 6px;
  display: flex;
  justify-content: center;
  align-items: center;
  width: 32px;
  height: 32px;
  cursor: pointer;

  &:hover {
    background-color: var(--color-table-action-button-hover-background);

    svg {
      fill: var(--color-white);
    }
  }
`;

const Action = ({ path, icon, title, onClick }: any) => {
  const button = (
    <Tooltip id='table-actions-tooltip' title={title} placement='top'>
      <ActionButton className='actions-icon' onClick={onClick}>
        {icon}
      </ActionButton>
    </Tooltip>
  );

  return path ? (
    <Link href={path} aria-label={title}>
      {button}
    </Link>
  ) : (
    button
  );
};

export default Action;
