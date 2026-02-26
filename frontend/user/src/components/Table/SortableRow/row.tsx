// Libraries
import { useSortable } from '@dnd-kit/sortable';
import { CSS } from '@dnd-kit/utilities';
import TableRow from '@mui/material/TableRow';

const SortableRow = ({ row, children }: any) => {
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
    <TableRow
      ref={setNodeRef}
      {...attributes}
      sx={{
        ...style,
        userSelect: 'none',
        touchAction: 'none',
      }}
    >
      {typeof children === 'function' ? children({ listeners }) : children}
    </TableRow>
  );
};

export default SortableRow;
