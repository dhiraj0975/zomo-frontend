// Libraries
import _map from 'lodash/map';
import _findIndex from 'lodash/findIndex';
import { useSortable } from '@dnd-kit/sortable';
import { CSS } from '@dnd-kit/utilities';
import _find from 'lodash/find';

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
  horizontalListSortingStrategy,
  rectSortingStrategy,
} from '@dnd-kit/sortable';
import { Fragment, useEffect, useState } from 'react';
import { NULL, UNDEFINED } from '@common/constants/defaults';

const SortableCard = ({
  list,
  bodyChildren,
  setReordering,
  sortingType,
  draggable = true,
}: any) => {
  const [internalList, setInternalList] = useState(list);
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

  useEffect(() => {
    setInternalList(list); // Sync with external updates
  }, [list]);

  const handleDragEnd = (event: any) => {
    const { active, over } = event;
    const { id: activeId } = over;
    const findBaton = _find(internalList, (item: any) => item?.id === activeId);

    if (
      over?.id == '0' ||
      over?.id === 0 ||
      over?.id === UNDEFINED ||
      over?.id === NULL ||
      findBaton?.baton_status === 3
    ) {
      return;
    } // Ignore if dropped on a non-sortable area
    if (active?.id !== over?.id) {
      const oldIndex = _findIndex(list, (item: any) => item?.id === active?.id);
      const newIndex = _findIndex(list, (item: any) => item?.id === over?.id);

      const newList = arrayMove(internalList, oldIndex, newIndex);
      // 1. Update internalList immediately
      setInternalList(newList);
      // 2. Tell parent AFTER reordering locally
      setReordering(newList);
    }
  };

  if (!draggable) {
    return bodyChildren;
  }

  return (
    <DndContext
      sensors={sensors}
      collisionDetection={closestCenter}
      onDragEnd={handleDragEnd}
    >
      <SortableContext
        items={_map(internalList, (row: any) => row?.id)}
        strategy={
          sortingType === 'horizontal'
            ? horizontalListSortingStrategy
            : sortingType === 'grid'
            ? rectSortingStrategy
            : verticalListSortingStrategy
        }
      >
        {bodyChildren}
      </SortableContext>
      <DragOverlay style={{ cursor: 'grab' }} />
    </DndContext>
  );
};

export default SortableCard;

export const SortableItem = ({ row, children, isDragEnabled }: any) => {
  const canNotMove =
    row?.id === '0' ||
    row?.id === 0 ||
    row?.id === UNDEFINED ||
    row?.id === NULL ||
    row?.duplicate == 'yes' ||
    row?.baton_status === 3;

  const { attributes, listeners, setNodeRef, transform, transition } =
    useSortable({
      id: row?.id,
    });

  const style = {
    transform: CSS.Transform.toString(transform),
    transition,
    userSelect: 'none',
    touchAction: 'none',
    cursor:
      isDragEnabled && !canNotMove
        ? 'grab'
        : canNotMove
        ? 'not-allowed'
        : 'default',
    opacity: isDragEnabled && canNotMove ? 0.5 : 1,
  };

  return (
    <Fragment>
      {typeof children === 'function'
        ? children({ listeners, setNodeRef, attributes, style })
        : children}
    </Fragment>
  );
};
