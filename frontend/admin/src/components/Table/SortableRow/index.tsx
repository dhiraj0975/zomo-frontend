// Libraries
import { useMemo } from 'react';
import useMediaQuery from '@mui/material/useMediaQuery';
import styled from '@emotion/styled';
import Box from '@mui/material/Box';
import TableContainer from '@mui/material/TableContainer';
import Table from '@mui/material/Table';
import TableHead from '@mui/material/TableHead';
import TableBody from '@mui/material/TableBody';
import _map from 'lodash/map';
import _findIndex from 'lodash/findIndex';

// Common Components
import Pagination from '@/components/Table/pagination';
import { TableContainerStyled } from '@/styles/common';
import { SCREEN_SOLUTION } from '@common/constants/defaults';

import {
  MouseSensor,
  TouchSensor,
  KeyboardSensor,
  DndContext,
  closestCenter,
  useSensor,
  useSensors,
  DragOverlay,
} from '@dnd-kit/core';
import {
  arrayMove,
  SortableContext,
  sortableKeyboardCoordinates,
  verticalListSortingStrategy,
} from '@dnd-kit/sortable';

const TableContainerWrapper: any = styled(TableContainer, {
  shouldForwardProp: (prop) =>
    !['fontSize', 'marginTop', 'marginBottom', 'maxHeight'].includes(prop),
})`
  ${(props: any) => TableContainerStyled(props)};
`;

const SortableRow = ({
  list,
  page,
  paginate,
  headChildren,
  bodyChildren,
  setReordering,
  handlePageChange,
}: any) => {
  const isLargeDesktop: boolean = useMediaQuery(SCREEN_SOLUTION.LARGE_DESKTOP);

  const fontSize = useMemo(() => (!isLargeDesktop ? 14 : 16), [isLargeDesktop]);

  const sensors = useSensors(
    useSensor(MouseSensor),
    useSensor(TouchSensor, {
      activationConstraint: {
        delay: 250,
        tolerance: 5,
      },
    }),
    useSensor(KeyboardSensor, {
      coordinateGetter: sortableKeyboardCoordinates,
    })
  );

  const handleDragEnd = (event: any) => {
    const { active, over } = event;
    if (active.id !== over?.id) {
      const oldIndex = _findIndex(list, (item: any) => item.id === active.id);
      const newIndex = _findIndex(list, (item: any) => item.id === over.id);
      setReordering(arrayMove(list, oldIndex, newIndex));
    }
  };

  return (
    <Box>
      <DndContext
        sensors={sensors}
        collisionDetection={closestCenter}
        onDragEnd={handleDragEnd}
      >
        <SortableContext
          items={_map(list, (row: any) => row.id)}
          strategy={verticalListSortingStrategy}
        >
          <TableContainerWrapper
            fontSize={fontSize}
            marginBottom={paginate?.total >= 1 ? 30 : 0}
          >
            <Table aria-label='customized table'>
              <TableHead>{headChildren}</TableHead>
              <TableBody>{bodyChildren}</TableBody>
            </Table>
          </TableContainerWrapper>
        </SortableContext>
        <DragOverlay style={{ cursor: 'grab' }} />
      </DndContext>
      <Pagination
        page={page}
        pages={paginate?.pages}
        total={paginate?.total}
        limit={paginate?.limit}
        handlePageChange={handlePageChange}
      />
    </Box>
  );
};

export default SortableRow;
