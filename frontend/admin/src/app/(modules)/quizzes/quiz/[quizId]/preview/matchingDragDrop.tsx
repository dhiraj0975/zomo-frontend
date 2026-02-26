// Libraries
import { useState, useEffect, Fragment } from 'react';
import Box from '@mui/material/Box';
import Grid from '@mui/material/Grid';
import Typography from '@mui/material/Typography';
import _map from 'lodash/map';
import _size from 'lodash/size';
import _filter from 'lodash/filter';
import _includes from 'lodash/includes';
import _every from 'lodash/every';

// Utils
import { NULL } from '@common/constants/defaults';
import { useErrorToast } from '@/utils/serverError';

const DragAndDropExample = ({ list, defaultList, onChange }: any) => {
  const errorToast = useErrorToast('error');

  // List of empty target boxes (null means empty)
  const [targetBoxes, setTargetBoxes] = useState(
    new Array(list.length).fill(NULL)
  );

  // List of draggable boxes
  const [sourceBoxes, setSourceBoxes] = useState(list);

  // Track the index of the box being dragged
  const [draggedBoxIndex, setDraggedBoxIndex] = useState<any>(NULL);
  const [isDraggingFromTarget, setIsDraggingFromTarget] = useState(false);

  useEffect(() => {
    onChange(targetBoxes);
  }, [targetBoxes]);

  useEffect(() => {
    if (defaultList) {
      setTargetBoxes(defaultList);
      const optionsIds = _map(defaultList, 'id');
      setSourceBoxes(
        _filter(list, (item: any) => !_includes(optionsIds, item?.id))
      );
    }
  }, [list]);

  // Handle drag start event
  const handleDragStart = (event: any, index: any, fromTarget = false) => {
    setDraggedBoxIndex(index); // Store the dragged box index
    setIsDraggingFromTarget(fromTarget); // Track if dragging from target
  };

  // Handle drop event for target boxes (either adding from source or reordering)
  const handleDrop = (event: any, targetIndex: any, currentList: any) => {
    event.preventDefault();
    if (isDraggingFromTarget) {
      const draggedBox = targetBoxes[draggedBoxIndex];
      // Allow reordering within the target boxes
      if (draggedBoxIndex !== targetIndex) {
        setTargetBoxes((prevTargetBoxes) => {
          const updatedTargets = [...prevTargetBoxes];
          // Move the dragged box to the new position
          updatedTargets[targetIndex] = draggedBox; // Place it in the new position
          updatedTargets[draggedBoxIndex] = currentList; // Replace the original position with the current item
          return updatedTargets;
        });
      }
    } else {
      const draggedBox = sourceBoxes[draggedBoxIndex];
      setTargetBoxes((prevTargetBoxes) => {
        const updatedTargets = [...prevTargetBoxes];
        // Prevent dropping into an already filled spot
        if (updatedTargets[targetIndex] !== NULL) {
          errorToast('This drop zone is already filled.');
          return prevTargetBoxes; // No changes
        }
        // Add the box from source to target
        updatedTargets[targetIndex] = draggedBox;
        return updatedTargets;
      });
      setSourceBoxes((prevSourceBoxes: any) => {
        if (targetBoxes[targetIndex] === NULL) {
          // Remove the item from source only if the drop was successful
          return _filter(
            prevSourceBoxes,
            (list: any, index: any) => index !== draggedBoxIndex
          );
        }
        return prevSourceBoxes; // No changes
      });
    }
    // Reset drag state
    setDraggedBoxIndex(NULL);
    setIsDraggingFromTarget(false);
  };

  // Allow dragging over target boxes
  const handleDragOver = (event: any) => {
    event.preventDefault(); // Allow drop
  };

  const styled = {
    display: 'flex',
    justifyContent: 'center',
    alignItems: 'center',
    minHeight: '45px',
    borderRadius: '6px',
    marginBottom: 2,
    padding: '10px',
    backgroundColor: 'var(--color-button-background-primary)',
    '&:focus-visible': {
      outline: 'none',
    },
    '&:last-child': {
      marginBottom: '0',
    },
  };

  return (
    <Fragment>
      <Grid container spacing={2}>
        <Grid size={{ xs: 12, sm: 6, md: 4 }}>
          {_map(list, (list, index) => (
            <Box key={index} sx={styled}>
              <Typography
                fontSize={16}
                textAlign='center'
                color='var(--color-white)'
              >
                {list?.question}
              </Typography>
            </Box>
          ))}
        </Grid>
        <Grid size={{ xs: 12, sm: 6, md: 4 }}>
          {_map(targetBoxes, (item: any, index: number) => {
            let boxStyle = {
              ...styled,
              cursor: 'grab',
              backgroundColor: !item?.answer
                ? 'var(--color-transparent)'
                : draggedBoxIndex === index
                ? 'var(--color-text-pending)'
                : 'var(--color-button-background-primary)',
              border: !item?.answer
                ? '1px solid var(--color-button-background-primary)'
                : 'none',
            };
            return (
              <Box
                key={index}
                onDrop={(e) => handleDrop(e, index, item)} // Handle both reorder and new drop
                onDragOver={handleDragOver}
                draggable={item !== NULL} // Only allow dragging if not empty
                onDragStart={(e) => handleDragStart(e, index, true)} // true indicates from target
                onDragEnd={() => setDraggedBoxIndex(NULL)} // Reset dragged box index
                sx={boxStyle}
              >
                <Typography
                  fontSize={16}
                  textAlign='center'
                  color={
                    !item?.answer
                      ? 'var(--color-button-background-primary)'
                      : 'var(--color-white)'
                  }
                >
                  {item?.answer || 'Drop here'}
                </Typography>
              </Box>
            );
          })}
        </Grid>
        <Grid size={{ xs: 12, sm: 6, md: 4 }}>
          {_map(sourceBoxes, (item: any, index: number) => {
            let boxStyled = {
              ...styled,
              cursor: 'grab',
              backgroundColor:
                draggedBoxIndex === index
                  ? 'var(--color-text-pending)'
                  : 'var(--color-button-background-primary)',
            };
            return (
              <Box
                key={index}
                draggable
                onDragStart={(e) => handleDragStart(e, index, false)} // false indicates from source
                onDragEnd={() => setDraggedBoxIndex(NULL)} // Reset dragged box index
                sx={boxStyled}
              >
                <Typography
                  fontSize={16}
                  textAlign='center'
                  color='var(--color-white)'
                >
                  {item?.answer}
                </Typography>
              </Box>
            );
          })}
        </Grid>
      </Grid>
    </Fragment>
  );
};

export default DragAndDropExample;
