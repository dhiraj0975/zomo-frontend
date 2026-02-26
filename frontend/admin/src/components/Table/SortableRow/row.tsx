// Libraries
import { useSortable } from '@dnd-kit/sortable';
import { CSS } from '@dnd-kit/utilities';
import styled from '@emotion/styled';
import TableRow from '@mui/material/TableRow';

const StyledRow = styled(TableRow)`
  user-select: none;
  touch-action: none;
`;

const Row = ({ row, children }: any) => {
  const { attributes, listeners, setNodeRef, transform, transition } =
    useSortable({
      id: row.id,
    });

  const style = {
    transform: CSS.Transform.toString(transform),
    transition,
    // cursor: 'grab',
  };

  return (
    <StyledRow ref={setNodeRef} {...attributes} sx={style}>
      {typeof children === 'function' ? children({ listeners }) : children}
    </StyledRow>
  );
};

export default Row;
